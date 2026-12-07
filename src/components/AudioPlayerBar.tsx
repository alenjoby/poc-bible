import {
  Car,
  Check,
  ChevronRight,
  DownloadCloud,
  Loader2,
  Minimize2,
  Moon,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  Volume2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BookData, BookMeta, EdgeVoice, ReadingMode, ThemeId, Verse } from '../types';
import {
  buildStitchedSegment,
  buildTtsUrl,
  fetchVerseAudioBuffer,
  isChapterAudioCached,
  type StitchedAudioSegment,
} from '../utils/audioStitcher';
import { BlushPrayerCandleSvg, BlushSprigDividerSvg } from './BlushJournalSvgs';
import { MatchaBranchDividerSvg, MatchaSanctuaryLampSvg } from './MatchaSageSvgs';

const FALLBACK_VOICES: EdgeVoice[] = [
  { id: 'ml-IN-SobhanaNeural', name: 'Sobhana (Kerala)', lang: 'ml', gender: 'Female', region: 'Kerala', provider: 'edge' },
  { id: 'ml-IN-MidhunNeural', name: 'Midhun (Kerala)', lang: 'ml', gender: 'Male', region: 'Kerala', provider: 'edge' },
  { id: 'en-US-AriaNeural', name: 'Aria', lang: 'en', gender: 'Female', region: 'US', provider: 'edge' },
  { id: 'en-US-GuyNeural', name: 'Guy', lang: 'en', gender: 'Male', region: 'US', provider: 'edge' },
  { id: 'en-GB-SoniaNeural', name: 'Sonia', lang: 'en', gender: 'Female', region: 'UK', provider: 'edge' },
  { id: 'en-GB-RyanNeural', name: 'Ryan', lang: 'en', gender: 'Male', region: 'UK', provider: 'edge' },
  { id: 'en-IN-NeerjaNeural', name: 'Neerja', lang: 'en', gender: 'Female', region: 'India', provider: 'edge' },
  { id: 'en-IN-PrabhatNeural', name: 'Prabhat', lang: 'en', gender: 'Male', region: 'India', provider: 'edge' },
];

const SEGMENT_VERSES = 12;

interface PreloadedChapterAudio {
  bookId: number;
  chapter: number;
  bookTitle: string;
  verses: Verse[];
  segment: StitchedAudioSegment;
}

interface AudioPlayerBarProps {
  bookId: number;
  bookTitle: string;
  chapter: number;
  mode: ReadingMode;
  theme?: ThemeId;
  artwork?: string;
  books: BookMeta[];
  getBook: (id: number) => Promise<BookData>;
  verses: Verse[];
  bookReady?: boolean;
  activeVerse: number | null;
  autoPlaySignal: number;
  narratorMl: string;
  narratorEn: string;
  onNarratorChange: (lang: ReadingMode, voiceId: string) => void;
  onActiveVerseChange: (verseNum: number | null) => void;
  onRecordResume: (verseNum: number) => void;
  onNavigateChapter: (bookId: number, chapter: number) => void;
  onCommuteModeChange?: (open: boolean) => void;
  onClose: () => void;
}

export function AudioPlayerBar({
  bookId,
  bookTitle,
  chapter,
  mode,
  theme = 'paper',
  artwork,
  books,
  getBook,
  verses,
  bookReady = true,
  activeVerse,
  autoPlaySignal,
  narratorMl,
  narratorEn,
  onNarratorChange,
  onActiveVerseChange,
  onRecordResume,
  onNavigateChapter,
  onCommuteModeChange,
  onClose,
}: AudioPlayerBarProps) {
  const [voices, setVoices] = useState<EdgeVoice[]>(FALLBACK_VOICES);
  const [bibleBrainReady, setBibleBrainReady] = useState(false);
  const [attribution, setAttribution] = useState('');
  const [statusNotice, setStatusNotice] = useState('');
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [rate, setRate] = useState(1);
  const [sleepMinutes, setSleepMinutes] = useState(0);
  const [sleepRemainingMins, setSleepRemainingMins] = useState(0);
  const [commuteMode, setCommuteMode] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [cacheProgress, setCacheProgress] = useState<{ done: number; total: number } | null>(null);
  const [chapterCached, setChapterCached] = useState(false);

  // Local mirror of currently playing chapter so lock-screen transitions stay 100% synced
  const [displayBookId, setDisplayBookId] = useState(bookId);
  const [displayChapter, setDisplayChapter] = useState(chapter);
  const [displayTitle, setDisplayTitle] = useState(bookTitle);
  const [displayVerses, setDisplayVerses] = useState<Verse[]>(verses);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackRunIdRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const preloadAbortRef = useRef<AbortController | null>(null);
  const currentSegmentRef = useRef<StitchedAudioSegment | null>(null);
  const preloadedSegmentRef = useRef<StitchedAudioSegment | null>(null);
  const preloadedChapterRef = useRef<PreloadedChapterAudio | null>(null);
  const activeChapterRef = useRef({ bookId, chapter, bookTitle, verses });
  const playingRef = useRef(false);
  const ignoreNextPropSyncRef = useRef<{ bookId: number; chapter: number } | null>(null);
  const lastHandledAutoPlaySignalRef = useRef(0);
  const activeVerseRef = useRef<number | null>(activeVerse);
  activeVerseRef.current = activeVerse;

  // Absolute sleep deadline (persists across chapter changes & resists screen-off timer freeze)
  const sleepEndsAtRef = useRef<number | null>(null);

  // Imperceptible silent AudioContext bridge keeps OS audio session alive between chunks/chapters
  const keepAliveCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    onCommuteModeChange?.(commuteMode);
    return () => onCommuteModeChange?.(false);
  }, [commuteMode, onCommuteModeChange]);

  const startKeepAlive = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!keepAliveCtxRef.current || keepAliveCtxRef.current.state === 'closed') {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        gain.gain.value = 0.00001;
        osc.frequency.value = 1;
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        keepAliveCtxRef.current = ctx;
      } else if (keepAliveCtxRef.current.state === 'suspended') {
        void keepAliveCtxRef.current.resume();
      }
    } catch {
      // Ignore WebAudio blocks
    }
  }, []);

  const stopKeepAlive = useCallback(() => {
    try {
      if (keepAliveCtxRef.current && keepAliveCtxRef.current.state !== 'closed') {
        void keepAliveCtxRef.current.suspend();
      }
    } catch {
      // Ignore
    }
  }, []);

  const languageVoices = useMemo(() => {
    const base = voices.filter((v) => v.lang === mode);
    if (bibleBrainReady) {
      return [
        {
          id: 'biblebrain:human',
          name: 'Human Studio Audio',
          lang: mode,
          gender: 'Studio',
          region: 'FCBH',
        },
        ...base.filter((v) => v.id !== 'biblebrain:human'),
      ];
    }
    return base.filter((v) => v.id !== 'biblebrain:human');
  }, [voices, mode, bibleBrainReady]);

  const rawVoiceId = mode === 'ml' ? narratorMl : narratorEn;
  const currentVoiceId = languageVoices.some((v) => v.id === rawVoiceId)
    ? rawVoiceId
    : languageVoices[0]?.id ?? (mode === 'ml' ? 'ml-IN-SobhanaNeural' : 'en-US-AriaNeural');

  const revokeSegmentUrl = (seg: StitchedAudioSegment | null) => {
    if (seg?.blobUrl) {
      try {
        URL.revokeObjectURL(seg.blobUrl);
      } catch {
        // Ignore
      }
    }
  };

  const clearPreloads = useCallback(() => {
    preloadAbortRef.current?.abort();
    preloadAbortRef.current = null;
    if (preloadedSegmentRef.current && preloadedSegmentRef.current !== currentSegmentRef.current) {
      revokeSegmentUrl(preloadedSegmentRef.current);
    }
    preloadedSegmentRef.current = null;
    if (preloadedChapterRef.current) {
      revokeSegmentUrl(preloadedChapterRef.current.segment);
    }
    preloadedChapterRef.current = null;
  }, []);

  const stopPlayback = useCallback(() => {
    playbackRunIdRef.current++;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    clearPreloads();
    if (audioRef.current) {
      audioRef.current.ontimeupdate = null;
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      if (audioRef.current.src.startsWith('blob:')) {
        try {
          URL.revokeObjectURL(audioRef.current.src);
        } catch {
          // Ignore
        }
      }
      audioRef.current.removeAttribute('src');
    }
    revokeSegmentUrl(currentSegmentRef.current);
    currentSegmentRef.current = null;
    window.speechSynthesis?.cancel();
    stopKeepAlive();
    playingRef.current = false;
    setPlaying(false);
    setBuffering(false);
  }, [clearPreloads, stopKeepAlive]);

  // Fetch voices & cleanup on unmount
  useEffect(() => {
    fetch('/api/tts/voices')
      .then((r) => (r.ok ? r.json() : null))
      .then((list: EdgeVoice[] | null) => {
        if (Array.isArray(list) && list.length > 0) setVoices(list);
      })
      .catch(() => {});

    fetch('/api/audio/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { available?: boolean } | null) => {
        if (d?.available) setBibleBrainReady(true);
      })
      .catch(() => {});

    return () => {
      stopPlayback();
      try {
        if (keepAliveCtxRef.current && keepAliveCtxRef.current.state !== 'closed') {
          void keepAliveCtxRef.current.close();
        }
      } catch {
        // Ignore
      }
    };
  }, [stopPlayback]);

  // Keep MediaSession artwork/track synced
  const updateMediaSession = useCallback(
    (titleLabel: string, chNum: number, vNum: number | null, isPlayingNow: boolean) => {
      if (!('mediaSession' in navigator)) return;
      try {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: `${titleLabel} ${chNum}${vNum ? `:${vNum}` : ''}`,
          artist: currentVoiceId === 'biblebrain:human' ? 'Studio Audio' : 'POC Bible Audio',
          album: 'POC Bible',
          artwork: artwork ? [{ src: artwork, sizes: '512x512', type: 'image/jpeg' }] : [],
        });
        navigator.mediaSession.playbackState = isPlayingNow ? 'playing' : 'paused';
      } catch {
        // Ignore older browser MediaMetadata issues
      }
    },
    [artwork, currentVoiceId]
  );

  // Sync sleep timer expiry check (interval + visibility resume + audio ticks)
  const checkAndHandleSleepExpiry = useCallback((): boolean => {
    const endsAt = sleepEndsAtRef.current;
    if (!endsAt) return false;
    const msLeft = endsAt - Date.now();
    if (msLeft <= 0) {
      sleepEndsAtRef.current = null;
      setSleepMinutes(0);
      setSleepRemainingMins(0);
      stopPlayback();
      setStatusNotice('Sleep timer ended.');
      return true;
    }
    const minsLeft = Math.max(1, Math.ceil(msLeft / 60_000));
    setSleepRemainingMins(minsLeft);
    return false;
  }, [stopPlayback]);

  useEffect(() => {
    if (sleepMinutes <= 0) {
      sleepEndsAtRef.current = null;
      setSleepRemainingMins(0);
      return;
    }
    const id = window.setInterval(() => {
      checkAndHandleSleepExpiry();
    }, 1000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        checkAndHandleSleepExpiry();
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [sleepMinutes, checkAndHandleSleepExpiry]);

  // Compute next chapter metadata for seamless multi-chapter sleep/continuous playback
  const getNextChapterTarget = useCallback(
    (curBookId: number, curCh: number): { bookId: number; chapter: number; title: string } | null => {
      const curMeta = books.find((b) => b.id === curBookId);
      if (!curMeta) return null;
      const maxCh = mode === 'ml' ? curMeta.chaptersMl : curMeta.chaptersEn;
      if (curCh < maxCh) {
        return {
          bookId: curBookId,
          chapter: curCh + 1,
          title: mode === 'ml' ? curMeta.mlAbbr : curMeta.enName,
        };
      }
      const nextMeta = books.find((b) => b.id === curBookId + 1);
      if (!nextMeta) return null;
      return {
        bookId: nextMeta.id,
        chapter: 1,
        title: mode === 'ml' ? nextMeta.mlAbbr : nextMeta.enName,
      };
    },
    [books, mode]
  );

  // Background preloader: prepares the next segment of current chapter OR first segment of next chapter
  const scheduleBackgroundPreload = useCallback(
    (
      runId: number,
      curBookId: number,
      curCh: number,
      curVerses: Verse[],
      segmentEndIdx: number,
      voice: string,
      spd: number
    ) => {
      if (voice === 'biblebrain:human') return;
      clearPreloads();
      const ctrl = new AbortController();
      preloadAbortRef.current = ctrl;

      if (segmentEndIdx < curVerses.length) {
        const nextEnd = Math.min(curVerses.length, segmentEndIdx + SEGMENT_VERSES);
        void buildStitchedSegment({
          bookId: curBookId,
          chapter: curCh,
          verses: curVerses,
          startIdx: segmentEndIdx,
          endIdx: nextEnd,
          voice,
          rate: spd,
          signal: ctrl.signal,
        })
          .then((seg) => {
            if (!seg || ctrl.signal.aborted || runId !== playbackRunIdRef.current) {
              revokeSegmentUrl(seg);
              return;
            }
            preloadedSegmentRef.current = seg;
          })
          .catch(() => {});
        return;
      }

      // Current segment finishes the chapter -> preload first continuous block of the NEXT chapter!
      const nextTarget = getNextChapterTarget(curBookId, curCh);
      if (!nextTarget) return;

      void getBook(nextTarget.bookId)
        .then(async (bData) => {
          if (ctrl.signal.aborted || runId !== playbackRunIdRef.current) return;
          const list = mode === 'ml' ? bData.mlChapters : bData.enChapters;
          const chObj = list.find((c) => c.chapter === nextTarget.chapter);
          if (!chObj || chObj.verses.length === 0) return;

          const seg = await buildStitchedSegment({
            bookId: nextTarget.bookId,
            chapter: nextTarget.chapter,
            verses: chObj.verses,
            startIdx: 0,
            endIdx: Math.min(chObj.verses.length, SEGMENT_VERSES),
            voice,
            rate: spd,
            signal: ctrl.signal,
          });
          if (!seg || ctrl.signal.aborted || runId !== playbackRunIdRef.current) {
            revokeSegmentUrl(seg);
            return;
          }
          preloadedChapterRef.current = {
            bookId: nextTarget.bookId,
            chapter: nextTarget.chapter,
            bookTitle: nextTarget.title,
            verses: chObj.verses,
            segment: seg,
          };
        })
        .catch(() => {});
    },
    [clearPreloads, getBook, getNextChapterTarget, mode]
  );

  // Browser speech fallback strictly for uncached offline chapters
  const playSpeechFallbackLoop = useCallback(
    async (runId: number, curVerses: Verse[], startIdx: number, curBookId: number, curCh: number, curTitle: string) => {
      if (!window.speechSynthesis) {
        stopPlayback();
        setStatusNotice('Connect once or tap Cache to save chapter audio offline.');
        return;
      }
      setBuffering(false);
      setStatusNotice('Offline device voice (tap Cache online for HD audio)');
      for (let i = startIdx; i < curVerses.length; i++) {
        if (runId !== playbackRunIdRef.current) return;
        if (checkAndHandleSleepExpiry()) return;
        const v = curVerses[i];
        onActiveVerseChange(v.v);
        onRecordResume(v.v);
        updateMediaSession(curTitle, curCh, v.v, true);

        await new Promise<void>((resolve) => {
          const utter = new SpeechSynthesisUtterance(v.text);
          utter.rate = rate;
          utter.lang = mode === 'ml' ? 'ml-IN' : 'en-US';
          utter.onend = () => resolve();
          utter.onerror = () => resolve();
          window.speechSynthesis.speak(utter);
        });
      }
      if (runId !== playbackRunIdRef.current) return;
      if (checkAndHandleSleepExpiry()) return;

      const nextTarget = getNextChapterTarget(curBookId, curCh);
      if (nextTarget) {
        onNavigateChapter(nextTarget.bookId, nextTarget.chapter);
      } else {
        stopPlayback();
      }
    },
    [
      checkAndHandleSleepExpiry,
      getNextChapterTarget,
      mode,
      onActiveVerseChange,
      onNavigateChapter,
      onRecordResume,
      rate,
      stopPlayback,
      updateMediaSession,
    ]
  );

  // Attach a continuous stitched MP3 segment directly onto the persistent <audio> element
  const attachAndPlaySegment = useCallback(
    async (
      runId: number,
      seg: StitchedAudioSegment,
      curVerses: Verse[],
      curTitle: string,
      voice: string,
      spd: number
    ) => {
      if (runId !== playbackRunIdRef.current) {
        revokeSegmentUrl(seg);
        return;
      }
      if (checkAndHandleSleepExpiry()) {
        revokeSegmentUrl(seg);
        return;
      }

      const audio = audioRef.current ?? new Audio();
      audio.setAttribute('playsinline', '');
      audio.preload = 'auto';
      audioRef.current = audio;

      // Release previous segment blob only if different
      const prevSeg = currentSegmentRef.current;
      currentSegmentRef.current = seg;
      if (prevSeg && prevSeg !== seg) {
        revokeSegmentUrl(prevSeg);
      }

      setAttribution('');
      setStatusNotice('');
      activeChapterRef.current = {
        bookId: seg.bookId,
        chapter: seg.chapter,
        bookTitle: curTitle,
        verses: curVerses,
      };
      setDisplayBookId(seg.bookId);
      setDisplayChapter(seg.chapter);
      setDisplayTitle(curTitle);
      setDisplayVerses(curVerses);

      const firstTiming = seg.timings[0];
      if (firstTiming) {
        onActiveVerseChange(firstTiming.verse);
        onRecordResume(firstTiming.verse);
        updateMediaSession(curTitle, seg.chapter, firstTiming.verse, true);
      }

      let lastReportedVerse = -1;

      audio.ontimeupdate = () => {
        if (runId !== playbackRunIdRef.current) return;
        if (checkAndHandleSleepExpiry()) return;
        const t = audio.currentTime;
        let matched = seg.timings[0]?.verse ?? 1;
        for (const item of seg.timings) {
          if (t >= item.startSec - 0.08) matched = item.verse;
          else break;
        }
        if (matched !== lastReportedVerse) {
          lastReportedVerse = matched;
          onActiveVerseChange(matched);
          onRecordResume(matched);
          updateMediaSession(curTitle, seg.chapter, matched, true);
        }
        if ('mediaSession' in navigator && 'setPositionState' in navigator.mediaSession && Number.isFinite(audio.duration) && audio.duration > 0) {
          try {
            navigator.mediaSession.setPositionState({
              duration: audio.duration,
              playbackRate: audio.playbackRate || 1,
              position: Math.min(audio.duration, Math.max(0, t)),
            });
          } catch {
            // Ignore InvalidStateError while metadata loads
          }
        }
      };

      audio.onended = () => {
        if (runId !== playbackRunIdRef.current) return;
        if (checkAndHandleSleepExpiry()) return;

        // Case A: Preloaded next segment in the SAME chapter -> swap synchronously!
        const nextSeg = preloadedSegmentRef.current;
        if (
          nextSeg &&
          nextSeg.bookId === seg.bookId &&
          nextSeg.chapter === seg.chapter &&
          nextSeg.startIdx === seg.endIdx
        ) {
          preloadedSegmentRef.current = null;
          void attachAndPlaySegment(runId, nextSeg, curVerses, curTitle, voice, spd);
          return;
        }

        // Case B: Still more verses in chapter, not yet preloaded -> fetch seamlessly
        if (seg.endIdx < curVerses.length) {
          const ctrl = new AbortController();
          abortControllerRef.current = ctrl;
          setBuffering(true);
          void buildStitchedSegment({
            bookId: seg.bookId,
            chapter: seg.chapter,
            verses: curVerses,
            startIdx: seg.endIdx,
            endIdx: Math.min(curVerses.length, seg.endIdx + SEGMENT_VERSES),
            voice,
            rate: spd,
            signal: ctrl.signal,
          })
            .then((fetchedSeg) => {
              if (!fetchedSeg || runId !== playbackRunIdRef.current) {
                revokeSegmentUrl(fetchedSeg);
                return;
              }
              setBuffering(false);
              void attachAndPlaySegment(runId, fetchedSeg, curVerses, curTitle, voice, spd);
            })
            .catch(() => {
              if (runId === playbackRunIdRef.current) {
                void playSpeechFallbackLoop(runId, curVerses, seg.endIdx, seg.bookId, seg.chapter, curTitle);
              }
            });
          return;
        }

        // Case C: Chapter ended -> hand off synchronously to preloaded NEXT chapter!
        const nextCh = preloadedChapterRef.current;
        if (nextCh) {
          preloadedChapterRef.current = null;
          ignoreNextPropSyncRef.current = { bookId: nextCh.bookId, chapter: nextCh.chapter };
          onNavigateChapter(nextCh.bookId, nextCh.chapter);
          void attachAndPlaySegment(runId, nextCh.segment, nextCh.verses, nextCh.bookTitle, voice, spd);
          return;
        }

        // Case D: Preload wasn't ready yet -> advance via prop target & auto-start
        const nextTarget = getNextChapterTarget(seg.bookId, seg.chapter);
        if (nextTarget) {
          setBuffering(true);
          void getBook(nextTarget.bookId)
            .then(async (bData) => {
              if (runId !== playbackRunIdRef.current) return;
              const list = mode === 'ml' ? bData.mlChapters : bData.enChapters;
              const chObj = list.find((c) => c.chapter === nextTarget.chapter);
              if (!chObj || chObj.verses.length === 0) {
                stopPlayback();
                return;
              }
              ignoreNextPropSyncRef.current = { bookId: nextTarget.bookId, chapter: nextTarget.chapter };
              onNavigateChapter(nextTarget.bookId, nextTarget.chapter);
              const ctrl = new AbortController();
              abortControllerRef.current = ctrl;
              const fetched = await buildStitchedSegment({
                bookId: nextTarget.bookId,
                chapter: nextTarget.chapter,
                verses: chObj.verses,
                startIdx: 0,
                endIdx: Math.min(chObj.verses.length, SEGMENT_VERSES),
                voice,
                rate: spd,
                signal: ctrl.signal,
              });
              if (!fetched || runId !== playbackRunIdRef.current) {
                revokeSegmentUrl(fetched);
                return;
              }
              setBuffering(false);
              void attachAndPlaySegment(runId, fetched, chObj.verses, nextTarget.title, voice, spd);
            })
            .catch(() => {
              if (runId === playbackRunIdRef.current) stopPlayback();
            });
        } else {
          stopPlayback();
        }
      };

      audio.onerror = () => {
        if (runId !== playbackRunIdRef.current) return;
        setBuffering(false);
      };

      audio.src = seg.blobUrl;
      audio.playbackRate = 1; // Speed is already synthesized into TTS
      setBuffering(false);
      startKeepAlive();

      try {
        await audio.play();
      } catch {
        if (runId === playbackRunIdRef.current) {
          setPlaying(false);
          playingRef.current = false;
          setStatusNotice('Tap Play to resume audio.');
        }
        return;
      }

      // Immediately start preloading the next segment or next chapter in the background!
      scheduleBackgroundPreload(runId, seg.bookId, seg.chapter, curVerses, seg.endIdx, voice, spd);
    },
    [
      checkAndHandleSleepExpiry,
      getBook,
      getNextChapterTarget,
      mode,
      onActiveVerseChange,
      onNavigateChapter,
      onRecordResume,
      playSpeechFallbackLoop,
      scheduleBackgroundPreload,
      startKeepAlive,
      stopPlayback,
      updateMediaSession,
    ]
  );

  // Bible Brain Human Audio path
  const playBibleBrainChapter = useCallback(
    async (runId: number, bId: number, ch: number, chTitle: string, targetVerseNum = 1) => {
      setBuffering(true);
      const ctrl = new AbortController();
      abortControllerRef.current = ctrl;
      try {
        const resp = await fetch(`/api/audio/chapter?lang=${mode}&bookId=${bId}&chapter=${ch}`, {
          signal: ctrl.signal,
        });
        if (!resp.ok || runId !== playbackRunIdRef.current) {
          setBuffering(false);
          return false;
        }
        const data = (await resp.json()) as {
          url?: string;
          timestamps?: { verse: number; time: number }[];
          attribution?: string;
        };
        if (!data.url || runId !== playbackRunIdRef.current) {
          setBuffering(false);
          return false;
        }
        setAttribution(data.attribution || 'Audio provided by Faith Comes By Hearing');
        const audio = audioRef.current ?? new Audio();
        audio.setAttribute('playsinline', '');
        audioRef.current = audio;
        audio.src = data.url;
        audio.playbackRate = rate;

        const targetTs =
          targetVerseNum > 1 && data.timestamps
            ? data.timestamps.find((ts) => ts.verse >= targetVerseNum)
            : undefined;
        if (targetTs && targetTs.time > 0) {
          if (audio.readyState < 1) {
            await new Promise<void>((resolve) => {
              const onMeta = () => {
                audio.removeEventListener('loadedmetadata', onMeta);
                resolve();
              };
              audio.addEventListener('loadedmetadata', onMeta, { once: true });
            });
          }
          if (runId !== playbackRunIdRef.current) {
            setBuffering(false);
            return false;
          }
          audio.currentTime = targetTs.time;
        }
        setBuffering(false);

        const initialVerse = targetTs ? targetTs.verse : data.timestamps?.[0]?.verse ?? targetVerseNum;
        onActiveVerseChange(initialVerse);
        onRecordResume(initialVerse);
        updateMediaSession(chTitle, ch, initialVerse, true);

        audio.ontimeupdate = () => {
          if (runId !== playbackRunIdRef.current) return;
          if (checkAndHandleSleepExpiry()) return;
          if (!data.timestamps || data.timestamps.length === 0) return;
          const t = audio.currentTime;
          let matched = data.timestamps[0]?.verse ?? 1;
          for (const ts of data.timestamps) {
            if (ts.time <= t + 0.08) matched = ts.verse;
            else break;
          }
          onActiveVerseChange(matched);
          onRecordResume(matched);
          updateMediaSession(chTitle, ch, matched, true);
        };
        audio.onended = () => {
          if (runId !== playbackRunIdRef.current) return;
          if (checkAndHandleSleepExpiry()) return;
          const next = getNextChapterTarget(bId, ch);
          if (next) {
            onNavigateChapter(next.bookId, next.chapter);
          } else {
            stopPlayback();
          }
        };
        startKeepAlive();
        await audio.play();
        return true;
      } catch {
        setBuffering(false);
        return false;
      }
    },
    [
      checkAndHandleSleepExpiry,
      getNextChapterTarget,
      mode,
      onActiveVerseChange,
      onNavigateChapter,
      onRecordResume,
      rate,
      startKeepAlive,
      stopPlayback,
      updateMediaSession,
    ]
  );

  // Start playback cleanly from any verse index inside the active chapter
  const playFromIndex = useCallback(
    async (startIdx: number, voiceOverride?: string, rateOverride?: number) => {
      const { bookId: bId, chapter: ch, bookTitle: chTitle, verses: chVerses } = activeChapterRef.current;
      if (chVerses.length === 0) return;

      const voice = voiceOverride || currentVoiceId;
      const spd = rateOverride ?? rate;
      const safeIdx = Math.min(chVerses.length - 1, Math.max(0, startIdx));
      const targetVerseNum = chVerses[safeIdx]?.v ?? 1;

      // Fast path: if target verse is already inside the currently playing stitched segment, seek 0ms!
      const curSeg = currentSegmentRef.current;
      if (
        !voiceOverride &&
        rateOverride === undefined &&
        playingRef.current &&
        curSeg &&
        curSeg.bookId === bId &&
        curSeg.chapter === ch &&
        audioRef.current &&
        curSeg.timings.some((t) => t.verse === targetVerseNum)
      ) {
        const hit = curSeg.timings.find((t) => t.verse === targetVerseNum);
        if (hit) {
          audioRef.current.currentTime = Math.max(0, hit.startSec);
          onActiveVerseChange(targetVerseNum);
          onRecordResume(targetVerseNum);
          updateMediaSession(chTitle, ch, targetVerseNum, true);
          return;
        }
      }

      stopPlayback();
      const runId = ++playbackRunIdRef.current;
      const ctrl = new AbortController();
      abortControllerRef.current = ctrl;

      onActiveVerseChange(targetVerseNum);
      onRecordResume(targetVerseNum);
      playingRef.current = true;
      setPlaying(true);
      setBuffering(true);
      setStatusNotice('');
      startKeepAlive();

      if (voice === 'biblebrain:human') {
        const ok = await playBibleBrainChapter(runId, bId, ch, chTitle, targetVerseNum);
        if (ok || runId !== playbackRunIdRef.current) return;
      }

      const fallbackVoice =
        voice === 'biblebrain:human'
          ? mode === 'ml'
            ? 'ml-IN-SobhanaNeural'
            : 'en-US-AriaNeural'
          : voice;

      try {
        const seg = await buildStitchedSegment({
          bookId: bId,
          chapter: ch,
          verses: chVerses,
          startIdx: safeIdx,
          endIdx: Math.min(chVerses.length, safeIdx + SEGMENT_VERSES),
          voice: fallbackVoice,
          rate: spd,
          signal: ctrl.signal,
        });
        if (!seg || runId !== playbackRunIdRef.current) {
          revokeSegmentUrl(seg);
          return;
        }
        await attachAndPlaySegment(runId, seg, chVerses, chTitle, fallbackVoice, spd);
      } catch {
        if (runId !== playbackRunIdRef.current) return;
        await playSpeechFallbackLoop(runId, chVerses, safeIdx, bId, ch, chTitle);
      }
    },
    [
      attachAndPlaySegment,
      currentVoiceId,
      mode,
      onActiveVerseChange,
      onRecordResume,
      playBibleBrainChapter,
      playSpeechFallbackLoop,
      rate,
      startKeepAlive,
      stopPlayback,
      updateMediaSession,
    ]
  );

  // Sync external chapter prop changes (when user switches chapter manually in the reader)
  useEffect(() => {
    if (!bookReady) return;
    const ignored = ignoreNextPropSyncRef.current;
    if (ignored && ignored.bookId === bookId && ignored.chapter === chapter) {
      ignoreNextPropSyncRef.current = null;
      return;
    }

    activeChapterRef.current = { bookId, chapter, bookTitle, verses };
    setDisplayBookId(bookId);
    setDisplayChapter(chapter);
    setDisplayTitle(bookTitle);
    setDisplayVerses(verses);

    // Check offline cache badge for the newly opened chapter
    const urls = verses
      .filter((v) => v.text.trim())
      .map((v) => buildTtsUrl(v.text, currentVoiceId, rate));
    setCacheProgress(null);
    void isChapterAudioCached(urls).then((ok) => setChapterCached(ok));

    // If autoPlaySignal already queued playback while this book was loading, start at the requested verse
    if (autoPlaySignal > lastHandledAutoPlaySignalRef.current && verses.length > 0) {
      lastHandledAutoPlaySignalRef.current = autoPlaySignal;
      const targetV = activeVerseRef.current;
      const idx = targetV ? Math.max(0, verses.findIndex((v) => v.v === targetV)) : 0;
      void playFromIndex(idx);
      return;
    }

    // If user manually switched chapter while player was actively playing, restart from verse 1 of the new chapter
    if (
      playingRef.current &&
      verses.length > 0 &&
      currentSegmentRef.current &&
      (currentSegmentRef.current.bookId !== bookId || currentSegmentRef.current.chapter !== chapter)
    ) {
      void playFromIndex(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId, chapter, bookTitle, verses, bookReady]);

  // Triggered when user taps "Listen" on a specific verse or Resume Audio shortcut
  useEffect(() => {
    if (!bookReady) return;
    if (autoPlaySignal > lastHandledAutoPlaySignalRef.current && activeChapterRef.current.verses.length > 0) {
      lastHandledAutoPlaySignalRef.current = autoPlaySignal;
      const chVerses = activeChapterRef.current.verses;
      const targetV = activeVerseRef.current;
      const idx = targetV ? Math.max(0, chVerses.findIndex((v) => v.v === targetV)) : 0;
      void playFromIndex(idx);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlaySignal, bookReady]);

  const togglePlay = () => {
    if (playing) {
      stopPlayback();
    } else {
      if (!bookReady) return;
      const chVerses = activeChapterRef.current.verses;
      const idx = activeVerse ? Math.max(0, chVerses.findIndex((v) => v.v === activeVerse)) : 0;
      void playFromIndex(idx);
    }
  };

  const stepVerse = (delta: number) => {
    const chVerses = activeChapterRef.current.verses;
    if (chVerses.length === 0) return;
    const curIdx = activeVerse ? Math.max(0, chVerses.findIndex((v) => v.v === activeVerse)) : 0;
    const nextIdx = Math.min(chVerses.length - 1, Math.max(0, curIdx + delta));
    const vNum = chVerses[nextIdx]?.v ?? 1;
    onActiveVerseChange(vNum);
    onRecordResume(vNum);
    if (playing) {
      void playFromIndex(nextIdx);
    }
  };

  const handleVoiceSelect = (voiceId: string) => {
    onNarratorChange(mode, voiceId);
    if (playing) {
      const chVerses = activeChapterRef.current.verses;
      const idx = activeVerse ? Math.max(0, chVerses.findIndex((v) => v.v === activeVerse)) : 0;
      void playFromIndex(idx, voiceId);
    }
  };

  const cycleRate = () => {
    const rates = [0.85, 1, 1.25, 1.5];
    const nextRate = rates[(rates.indexOf(rate) + 1) % rates.length];
    setRate(nextRate);
    if (playing) {
      const chVerses = activeChapterRef.current.verses;
      const idx = activeVerse ? Math.max(0, chVerses.findIndex((v) => v.v === activeVerse)) : 0;
      void playFromIndex(idx, undefined, nextRate);
    }
  };

  const cycleSleep = () => {
    const opts = [0, 10, 20, 30, 45, 60];
    const nextMins = opts[(opts.indexOf(sleepMinutes) + 1) % opts.length];
    setSleepMinutes(nextMins);
    if (nextMins > 0) {
      sleepEndsAtRef.current = Date.now() + nextMins * 60_000;
      setSleepRemainingMins(nextMins);
    } else {
      sleepEndsAtRef.current = null;
      setSleepRemainingMins(0);
    }
  };

  // Register MediaSession hardware/lock-screen controls cleanly
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler('play', () => {
        if (!playingRef.current) {
          const chVerses = activeChapterRef.current.verses;
          const idx = activeVerse ? Math.max(0, chVerses.findIndex((v) => v.v === activeVerse)) : 0;
          void playFromIndex(idx);
        }
      });
      navigator.mediaSession.setActionHandler('pause', () => {
        if (playingRef.current) stopPlayback();
      });
      navigator.mediaSession.setActionHandler('previoustrack', () => stepVerse(-1));
      navigator.mediaSession.setActionHandler('nexttrack', () => stepVerse(1));
    } catch {
      // Ignore unsupported handlers
    }
  });

  const preCacheChapterAudio = async () => {
    const chVerses = activeChapterRef.current.verses;
    if (chVerses.length === 0) return;
    setCacheProgress({ done: 0, total: chVerses.length });
    let done = 0;
    for (let i = 0; i < chVerses.length; i += 3) {
      const slice = chVerses.slice(i, i + 3);
      await Promise.all(
        slice.map((v) =>
          fetchVerseAudioBuffer(buildTtsUrl(v.text, currentVoiceId, rate))
            .catch(() => {})
            .finally(() => {
              done++;
              setCacheProgress({ done, total: chVerses.length });
            })
        )
      );
    }
    setChapterCached(true);
  };

  const currentVerseObj = displayVerses.find((v) => v.v === activeVerse) ?? displayVerses[0];
  const isBlush = theme === 'blush';
  const isMatcha = theme === 'matcha';

  if (commuteMode) {
    return (
      <div
        className={`fixed inset-0 z-50 flex flex-col justify-between p-5 sm:p-10 select-none modal-backdrop ${
          isBlush ? 'blush-dot-surface' : isMatcha ? 'matcha-linen-surface' : ''
        }`}
        style={
          isBlush
            ? { backgroundColor: '#FFFBF6', color: '#3A2D2E' }
            : isMatcha
              ? { backgroundColor: '#F3F6EF', color: '#1F2A22' }
              : { backgroundColor: '#0C0D10', color: '#F5F2EB' }
        }
      >
        <div className="flex items-center justify-between">
          <div>
            <div
              className="text-xs uppercase tracking-widest font-semibold"
              style={{ color: isBlush ? '#D96B8A' : isMatcha ? '#3E6B4C' : '#D49B54' }}
            >
              Hands-Free Listening Mode
              {sleepRemainingMins > 0 ? ` · Sleep in ${sleepRemainingMins}m` : ''}
            </div>
            <div
              className={`text-lg sm:text-xl font-semibold mt-0.5 ${
                isBlush && mode === 'en'
                  ? 'blush-heading-en text-2xl sm:text-3xl'
                  : isMatcha && mode === 'en'
                    ? 'matcha-heading-en text-xl sm:text-2xl'
                    : ''
              }`}
            >
              {displayTitle} {displayChapter}
              {activeVerse ? `:${activeVerse}` : ''}
            </div>
          </div>
          <button
            onClick={() => setCommuteMode(false)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold ${
              isBlush
                ? 'bg-[#FFF0F3] text-[#B84D6C] border border-[#D96B8A]/30'
                : isMatcha
                  ? 'bg-[#E7EFE2] text-[#2B4F37] border border-[#3E6B4C]/30'
                  : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <Minimize2 className="w-4 h-4" />
            Minimize
          </button>
        </div>

        <div className="my-auto max-w-2xl mx-auto text-center px-2 space-y-3 overflow-y-auto max-h-[55dvh] w-full">
          {isBlush || isMatcha ? (
            <div
              className="relative rounded-3xl border px-6 py-7 shadow-lg"
              style={{
                backgroundColor: isBlush ? '#FFFFFF' : '#FCFDF9',
                borderColor: isBlush ? 'rgba(217,107,138,0.25)' : 'rgba(62,107,76,0.25)',
              }}
            >
              {isBlush ? <div className="blush-washi-tape" /> : <div className="matcha-botanical-tab" />}
              <div className="flex justify-center mb-2">
                {isBlush ? <BlushPrayerCandleSvg className="w-10 h-10" /> : <MatchaSanctuaryLampSvg className="w-10 h-10" />}
              </div>
              {currentVerseObj && (
                <p className={`${mode === 'ml' ? 'font-ml-noto' : 'font-en-serif'} text-lg sm:text-2xl leading-relaxed`}>
                  {currentVerseObj.text}
                </p>
              )}
              <div className="flex justify-center mt-4">
                {isBlush ? <BlushSprigDividerSvg className="w-32 h-4" /> : <MatchaBranchDividerSvg className="w-36 h-4" />}
              </div>
            </div>
          ) : (
            currentVerseObj && (
              <p className={`${mode === 'ml' ? 'font-ml-noto' : 'font-en-serif'} text-xl sm:text-3xl leading-relaxed`}>
                {currentVerseObj.text}
              </p>
            )
          )}
          {(attribution || statusNotice) && (
            <p className="text-xs opacity-65">{statusNotice || attribution}</p>
          )}
        </div>

        <div className="max-w-md mx-auto w-full space-y-4">
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={() => stepVerse(-1)}
              className={`p-5 rounded-full transition ${
                isBlush
                  ? 'bg-[#FFFFFF] text-[#B84D6C] border border-[#D96B8A]/30 shadow-xs'
                  : isMatcha
                    ? 'bg-[#FCFDF9] text-[#2B4F37] border border-[#3E6B4C]/30 shadow-xs'
                    : 'bg-white/10 hover:bg-white/20'
              }`}
              title="Previous verse"
            >
              <SkipBack className="w-7 h-7" />
            </button>
            <button
              onClick={togglePlay}
              className="p-7 rounded-full text-white shadow-xl transition hover:scale-105"
              style={{
                background: isBlush
                  ? 'linear-gradient(135deg, #E87D9C, #D15B7E)'
                  : isMatcha
                    ? 'linear-gradient(135deg, #4E825E, #2E573C)'
                    : 'var(--accent)',
              }}
              title={playing ? 'Pause' : 'Play'}
            >
              {buffering ? (
                <Loader2 className="w-9 h-9 animate-spin" />
              ) : playing ? (
                <Pause className="w-9 h-9" />
              ) : (
                <Play className="w-9 h-9 ml-1" />
              )}
            </button>
            <button
              onClick={() => stepVerse(1)}
              className={`p-5 rounded-full transition ${
                isBlush
                  ? 'bg-[#FFFFFF] text-[#B84D6C] border border-[#D96B8A]/30 shadow-xs'
                  : isMatcha
                    ? 'bg-[#FCFDF9] text-[#2B4F37] border border-[#3E6B4C]/30 shadow-xs'
                    : 'bg-white/10 hover:bg-white/20'
              }`}
              title="Next verse"
            >
              <SkipForward className="w-7 h-7" />
            </button>
          </div>

          <button
            onClick={() => {
              const next = getNextChapterTarget(displayBookId, displayChapter);
              if (next) {
                onNavigateChapter(next.bookId, next.chapter);
              }
            }}
            className={`w-full py-3.5 rounded-2xl flex items-center justify-center gap-2 text-sm font-semibold ${
              isBlush
                ? 'bg-[#FFF0F3] text-[#B84D6C] border border-[#D96B8A]/30'
                : isMatcha
                  ? 'bg-[#E7EFE2] text-[#2B4F37] border border-[#3E6B4C]/30'
                  : 'bg-white/10 hover:bg-white/15'
            }`}
          >
            Next Chapter
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const isCachedDone = chapterCached || (cacheProgress !== null && cacheProgress.done === cacheProgress.total);

  return (
    <div
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 lg:left-[calc(50%+140px)] z-40 w-[min(95vw,560px)] rounded-2xl border shadow-xl backdrop-blur-md px-3 sm:px-4 py-2.5 sm:py-3"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        color: 'var(--text-primary)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent)' }}>
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              {displayTitle} {displayChapter}
              {activeVerse ? `:${activeVerse}` : ''}
            </span>
          </div>
          <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
            {statusNotice || attribution || `Audio Bible (${mode === 'ml' ? 'Malayalam' : 'English'})`}
          </p>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1 shrink-0">
          <button
            onClick={() => setCommuteMode(true)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:opacity-80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            title="Hands-Free Commute Mode"
            aria-label="Open Hands-Free Commute Mode"
          >
            <Car className="w-4 h-4" />
          </button>
          <button
            onClick={() => stepVerse(-1)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:opacity-80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            title="Previous verse"
            aria-label="Previous verse"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            onClick={togglePlay}
            className="w-10 h-10 flex items-center justify-center rounded-full text-white shadow-sm hover:opacity-90 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{ backgroundColor: 'var(--accent)' }}
            title={playing ? 'Pause' : 'Play'}
            aria-label={playing ? 'Pause audio' : 'Play audio'}
          >
            {buffering ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : playing ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </button>
          <button
            onClick={() => stepVerse(1)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:opacity-80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            title="Next verse"
            aria-label="Next verse"
          >
            <SkipForward className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowControls((v) => !v)}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:opacity-80 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            style={{
              backgroundColor: showControls ? 'var(--accent-soft)' : 'transparent',
              color: showControls ? 'var(--accent)' : 'var(--text-secondary)',
            }}
            title="Narrator, speed & sleep timer"
            aria-label="Toggle narrator, speed and sleep options"
            aria-expanded={showControls}
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              stopPlayback();
              onActiveVerseChange(null);
              onClose();
            }}
            className="w-9 h-9 flex items-center justify-center rounded-full opacity-70 hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            title="Close audio player"
            aria-label="Close audio player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Expandable Narrator Selector + Cache, Speed & Sleep */}
      {showControls && (
      <div
        className="flex flex-wrap items-center justify-between gap-2 mt-2 pt-2 border-t text-xs"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <span className="text-[11px] font-medium shrink-0" style={{ color: 'var(--text-muted)' }}>
            Narrator:
          </span>
          <select
            value={currentVoiceId}
            onChange={(e) => handleVoiceSelect(e.target.value)}
            className="min-w-0 max-w-full rounded-lg border px-2 py-1 text-xs font-medium outline-none truncate"
            style={{
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-subtle)',
            }}
            aria-label="Select narrator"
          >
            {languageVoices.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} ({v.gender})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {currentVoiceId !== 'biblebrain:human' && (
            <button
              onClick={() => void preCacheChapterAudio()}
              className="flex items-center gap-1 px-2 py-1 rounded-md font-medium"
              style={{
                backgroundColor: isCachedDone ? 'var(--accent-soft)' : 'var(--bg-surface)',
                color: isCachedDone ? 'var(--accent)' : 'var(--text-secondary)',
              }}
              title="Download chapter audio for offline playback"
            >
              {isCachedDone ? (
                <Check className="w-3 h-3" />
              ) : (
                <DownloadCloud className="w-3 h-3" />
              )}
              {isCachedDone
                ? 'Offline'
                : cacheProgress
                  ? `${cacheProgress.done}/${cacheProgress.total}`
                  : 'Cache'}
            </button>
          )}
          <button
            onClick={cycleRate}
            className="px-2 py-1 rounded-md font-medium"
            style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}
            title="Playback speed"
          >
            {rate}x
          </button>
          <button
            onClick={cycleSleep}
            className="flex items-center gap-1 px-2 py-1 rounded-md font-medium"
            style={{
              backgroundColor: sleepMinutes > 0 ? 'var(--accent-soft)' : 'var(--bg-surface)',
              color: sleepMinutes > 0 ? 'var(--accent)' : 'var(--text-secondary)',
            }}
            title="Sleep timer (plays continuously across chapters until timer ends)"
          >
            <Moon className="w-3 h-3" />
            {sleepRemainingMins > 0 ? `${sleepRemainingMins}m` : 'Sleep'}
          </button>
        </div>
      </div>
      )}
    </div>
  );
}
