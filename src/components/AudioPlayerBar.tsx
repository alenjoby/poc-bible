import {
  Car,
  Check,
  ChevronRight,
  DownloadCloud,
  KeyRound,
  Loader2,
  Minimize2,
  Moon,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { EdgeVoice, ReadingMode, Verse } from '../types';

const SARVAM_KEY_STORAGE = 'poc_bible_sarvam_key_v1';

const FALLBACK_VOICES: EdgeVoice[] = [
  { id: 'biblebrain:human', name: 'Human Studio Audio (Bible Brain)', lang: 'ml', gender: 'Studio', region: 'FCBH' },
  { id: 'ml-IN-SobhanaNeural', name: 'Sobhana (Edge Free)', lang: 'ml', gender: 'Female', region: 'Kerala', provider: 'edge' },
  { id: 'ml-IN-MidhunNeural', name: 'Midhun (Edge Free)', lang: 'ml', gender: 'Male', region: 'Kerala', provider: 'edge' },
  { id: 'sarvam:ritu', name: 'Ritu (Sarvam Bulbul V3)', lang: 'ml', gender: 'Female', region: 'India', provider: 'sarvam' },
  { id: 'sarvam:shubh', name: 'Shubh (Sarvam Bulbul V3)', lang: 'ml', gender: 'Male', region: 'India', provider: 'sarvam' },
  { id: 'en-US-AriaNeural', name: 'Aria', lang: 'en', gender: 'Female', region: 'US', provider: 'edge' },
  { id: 'en-US-GuyNeural', name: 'Guy', lang: 'en', gender: 'Male', region: 'US', provider: 'edge' },
  { id: 'en-GB-SoniaNeural', name: 'Sonia', lang: 'en', gender: 'Female', region: 'UK', provider: 'edge' },
  { id: 'en-GB-RyanNeural', name: 'Ryan', lang: 'en', gender: 'Male', region: 'UK', provider: 'edge' },
  { id: 'en-IN-NeerjaNeural', name: 'Neerja', lang: 'en', gender: 'Female', region: 'India', provider: 'edge' },
  { id: 'en-IN-PrabhatNeural', name: 'Prabhat', lang: 'en', gender: 'Male', region: 'India', provider: 'edge' },
];

interface AudioPlayerBarProps {
  bookId: number;
  bookTitle: string;
  chapter: number;
  mode: ReadingMode;
  artwork?: string;
  verses: Verse[];
  activeVerse: number | null;
  autoPlaySignal: number;
  narratorMl: string;
  narratorEn: string;
  onNarratorChange: (lang: ReadingMode, voiceId: string) => void;
  onActiveVerseChange: (verseNum: number | null) => void;
  onRecordResume: (verseNum: number) => void;
  onChapterComplete: () => void;
  onClose: () => void;
}

export function AudioPlayerBar({
  bookId,
  bookTitle,
  chapter,
  mode,
  artwork,
  verses,
  activeVerse,
  autoPlaySignal,
  narratorMl,
  narratorEn,
  onNarratorChange,
  onActiveVerseChange,
  onRecordResume,
  onChapterComplete,
  onClose,
}: AudioPlayerBarProps) {
  const [voices, setVoices] = useState<EdgeVoice[]>(FALLBACK_VOICES);
  const [bibleBrainReady, setBibleBrainReady] = useState(false);
  const [attribution, setAttribution] = useState('');
  const [playing, setPlaying] = useState(false);
  const [buffering, setBuffering] = useState(false);
  const [rate, setRate] = useState(1);
  const [sleepMinutes, setSleepMinutes] = useState(0);
  const [commuteMode, setCommuteMode] = useState(false);
  const [sarvamKey, setSarvamKey] = useState(() => localStorage.getItem(SARVAM_KEY_STORAGE) || '');
  const [showKeyPrompt, setShowKeyPrompt] = useState(false);
  const [keyInput, setKeyInput] = useState('');
  const [ttsNotice, setTtsNotice] = useState('');
  const [cacheProgress, setCacheProgress] = useState<{ done: number; total: number } | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const stopFlagRef = useRef(false);
  const sleepTimerRef = useRef<number | null>(null);
  const pendingAutoContinueRef = useRef(false);

  const currentVoiceId = mode === 'ml' ? narratorMl : narratorEn;

  const languageVoices = useMemo(() => {
    const base = voices.filter((v) => v.lang === mode);
    if (bibleBrainReady) {
      return [
        {
          id: 'biblebrain:human',
          name: 'Human Studio Audio (Bible Brain)',
          lang: mode,
          gender: 'Studio',
          region: 'FCBH',
        },
        ...base.filter((v) => v.id !== 'biblebrain:human'),
      ];
    }
    return base.filter((v) => v.id !== 'biblebrain:human');
  }, [voices, mode, bibleBrainReady]);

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
      stopFlagRef.current = true;
      audioRef.current?.pause();
      window.speechSynthesis?.cancel();
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    if (sleepMinutes > 0 && playing) {
      sleepTimerRef.current = window.setTimeout(() => {
        stopFlagRef.current = true;
        audioRef.current?.pause();
        window.speechSynthesis?.cancel();
        setPlaying(false);
        setSleepMinutes(0);
      }, sleepMinutes * 60_000);
    }
    return () => {
      if (sleepTimerRef.current) window.clearTimeout(sleepTimerRef.current);
    };
  }, [sleepMinutes, playing]);

  const stopPlayback = useCallback(() => {
    stopFlagRef.current = true;
    pendingAutoContinueRef.current = false;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
    }
    window.speechSynthesis?.cancel();
    setPlaying(false);
    setBuffering(false);
  }, []);

  const buildTtsUrl = (text: string, voice: string, spd: number) => {
    const params = new URLSearchParams({ voice, rate: String(spd), text });
    return `/api/tts?${params.toString()}`;
  };

  const speakBrowserFallback = (text: string, lang: ReadingMode): Promise<void> => {
    return new Promise((resolve) => {
      if (!window.speechSynthesis || !text.trim()) {
        resolve();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = rate;
      utter.lang = lang === 'ml' ? 'ml-IN' : 'en-US';
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    });
  };

  const playBibleBrainChapter = async (): Promise<boolean> => {
    setBuffering(true);
    try {
      const resp = await fetch(`/api/audio/chapter?lang=${mode}&bookId=${bookId}&chapter=${chapter}`);
      if (!resp.ok) {
        setBuffering(false);
        return false;
      }
      const data = (await resp.json()) as {
        url?: string;
        timestamps?: { verse: number; time: number }[];
        attribution?: string;
      };
      if (!data.url) {
        setBuffering(false);
        return false;
      }
      setAttribution(data.attribution || 'Audio provided by Faith Comes By Hearing / Bible Brain');

      await new Promise<void>((resolve) => {
        const audio = audioRef.current ?? new Audio();
        audioRef.current = audio;
        audio.src = data.url!;
        audio.playbackRate = rate;
        setBuffering(false);

        audio.ontimeupdate = () => {
          if (!data.timestamps || data.timestamps.length === 0) return;
          const t = audio.currentTime;
          let matched = data.timestamps[0]?.verse ?? 1;
          for (const ts of data.timestamps) {
            if (ts.time <= t) matched = ts.verse;
            else break;
          }
          onActiveVerseChange(matched);
          onRecordResume(matched);
        };
        audio.onended = () => resolve();
        audio.onerror = () => resolve();
        audio.play().catch(() => resolve());
      });
      return true;
    } catch {
      setBuffering(false);
      return false;
    }
  };

  const playClip = async (text: string, voice: string, nextText?: string): Promise<void> => {
    if (!text.trim()) return;
    setBuffering(true);
    setTtsNotice('');
    setAttribution('');

    try {
      const headers: Record<string, string> = {};
      if (voice.startsWith('sarvam:') && sarvamKey) headers['x-sarvam-key'] = sarvamKey;

      const resp = await fetch(buildTtsUrl(text, voice, rate), { headers });
      if (resp.status === 401) {
        setBuffering(false);
        setPlaying(false);
        stopFlagRef.current = true;
        setShowKeyPrompt(true);
        setTtsNotice('Add your free Sarvam AI API key to use Bulbul V3 Malayalam.');
        return;
      }
      if (!resp.ok) throw new Error('TTS request failed');

      if (nextText) {
        fetch(buildTtsUrl(nextText, voice, rate), { headers }).catch(() => {});
      }

      const blob = await resp.blob();
      const blobUrl = URL.createObjectURL(blob);

      await new Promise<void>((resolve) => {
        const audio = audioRef.current ?? new Audio();
        audioRef.current = audio;
        audio.src = blobUrl;
        setBuffering(false);

        audio.onended = () => {
          URL.revokeObjectURL(blobUrl);
          resolve();
        };
        audio.onerror = () => {
          URL.revokeObjectURL(blobUrl);
          resolve();
        };
        audio.play().catch(() => {
          URL.revokeObjectURL(blobUrl);
          resolve();
        });
      });
    } catch {
      setBuffering(false);
      if (!stopFlagRef.current) {
        await speakBrowserFallback(text, mode);
      }
    }
  };

  const playFromIndex = async (startIdx: number, voiceOverride?: string) => {
    if (verses.length === 0) return;
    const voice = voiceOverride || currentVoiceId;
    if (voice.startsWith('sarvam:') && !sarvamKey) {
      setShowKeyPrompt(true);
      setTtsNotice('Enter your Sarvam AI API key for Bulbul V3 Malayalam.');
      return;
    }

    stopPlayback();
    stopFlagRef.current = false;
    setPlaying(true);

    if (voice === 'biblebrain:human') {
      const ok = await playBibleBrainChapter();
      if (ok && !stopFlagRef.current) {
        pendingAutoContinueRef.current = true;
        onChapterComplete();
        return;
      }
      if (stopFlagRef.current) return;
    }

    const fallbackVoice =
      voice === 'biblebrain:human'
        ? mode === 'ml'
          ? 'ml-IN-SobhanaNeural'
          : 'en-US-AriaNeural'
        : voice;

    for (let i = startIdx; i < verses.length; i++) {
      if (stopFlagRef.current) return;
      const v = verses[i];
      onActiveVerseChange(v.v);
      onRecordResume(v.v);
      await playClip(v.text, fallbackVoice, verses[i + 1]?.text);
    }

    if (!stopFlagRef.current) {
      pendingAutoContinueRef.current = true;
      onChapterComplete();
    }
  };

  // Continuous chapter-to-chapter autoplay when chapter changes
  useEffect(() => {
    if (pendingAutoContinueRef.current && verses.length > 0) {
      pendingAutoContinueRef.current = false;
      void playFromIndex(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookId, chapter, verses]);

  // Trigger autoplay from "Resume Listening" card
  useEffect(() => {
    if (autoPlaySignal > 0 && verses.length > 0) {
      const idx = activeVerse ? Math.max(0, verses.findIndex((v) => v.v === activeVerse)) : 0;
      void playFromIndex(idx);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlaySignal]);

  const togglePlay = () => {
    if (playing) {
      stopPlayback();
    } else {
      const idx = activeVerse ? Math.max(0, verses.findIndex((v) => v.v === activeVerse)) : 0;
      void playFromIndex(idx);
    }
  };

  const stepVerse = (delta: number) => {
    const curIdx = activeVerse ? Math.max(0, verses.findIndex((v) => v.v === activeVerse)) : 0;
    const nextIdx = Math.min(verses.length - 1, Math.max(0, curIdx + delta));
    const vNum = verses[nextIdx]?.v ?? 1;
    onActiveVerseChange(vNum);
    onRecordResume(vNum);
    if (playing) {
      void playFromIndex(nextIdx);
    }
  };

  const handleVoiceSelect = (voiceId: string) => {
    onNarratorChange(mode, voiceId);
    if (voiceId.startsWith('sarvam:') && !sarvamKey) {
      setShowKeyPrompt(true);
      return;
    }
    if (playing) {
      const idx = activeVerse ? Math.max(0, verses.findIndex((v) => v.v === activeVerse)) : 0;
      void playFromIndex(idx, voiceId);
    }
  };

  const saveSarvamKey = () => {
    const trimmed = keyInput.trim();
    localStorage.setItem(SARVAM_KEY_STORAGE, trimmed);
    setSarvamKey(trimmed);
    setShowKeyPrompt(false);
    setTtsNotice('');
  };

  const cycleRate = () => {
    const rates = [0.85, 1, 1.25, 1.5];
    setRate(rates[(rates.indexOf(rate) + 1) % rates.length]);
  };

  const cycleSleep = () => {
    const opts = [0, 10, 20, 30];
    setSleepMinutes(opts[(opts.indexOf(sleepMinutes) + 1) % opts.length]);
  };

  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: `${bookTitle} ${chapter}${activeVerse ? `:${activeVerse}` : ''}`,
      artist:
        currentVoiceId === 'biblebrain:human'
          ? 'Bible Brain Studio Audio'
          : currentVoiceId.startsWith('sarvam:')
            ? 'Sarvam Bulbul V3'
            : 'Edge Neural Audio',
      album: 'POC Bible',
      artwork: artwork ? [{ src: artwork, sizes: '512x512', type: 'image/jpeg' }] : [],
    });
    navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
    navigator.mediaSession.setActionHandler('play', () => {
      if (!playing) togglePlay();
    });
    navigator.mediaSession.setActionHandler('pause', () => {
      if (playing) stopPlayback();
    });
    navigator.mediaSession.setActionHandler('previoustrack', () => stepVerse(-1));
    navigator.mediaSession.setActionHandler('nexttrack', () => stepVerse(1));
  });

  const preCacheChapterAudio = async () => {
    if (verses.length === 0) return;
    if (currentVoiceId.startsWith('sarvam:') && !sarvamKey) {
      setShowKeyPrompt(true);
      return;
    }
    setCacheProgress({ done: 0, total: verses.length });
    const headers: Record<string, string> = {};
    if (currentVoiceId.startsWith('sarvam:') && sarvamKey) headers['x-sarvam-key'] = sarvamKey;
    let done = 0;
    for (let i = 0; i < verses.length; i += 3) {
      const slice = verses.slice(i, i + 3);
      await Promise.all(
        slice.map((v) =>
          fetch(buildTtsUrl(v.text, currentVoiceId, rate), { headers })
            .catch(() => {})
            .finally(() => {
              done++;
              setCacheProgress({ done, total: verses.length });
            })
        )
      );
    }
  };

  const currentVerseObj = verses.find((v) => v.v === activeVerse) ?? verses[0];

  if (commuteMode) {
    return (
      <div
        className="fixed inset-0 z-50 flex flex-col justify-between p-5 sm:p-10 select-none"
        style={{ backgroundColor: '#0C0D10', color: '#F5F2EB' }}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest font-semibold" style={{ color: '#D49B54' }}>
              Hands-Free Listening Mode
            </div>
            <div className="text-lg sm:text-xl font-semibold mt-0.5">
              {bookTitle} {chapter}
              {activeVerse ? `:${activeVerse}` : ''}
            </div>
          </div>
          <button
            onClick={() => setCommuteMode(false)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium"
          >
            <Minimize2 className="w-4 h-4" />
            Minimize
          </button>
        </div>

        <div className="my-auto max-w-2xl mx-auto text-center px-2 space-y-3">
          {currentVerseObj && (
            <p className={`${mode === 'ml' ? 'font-ml-noto' : 'font-en-serif'} text-xl sm:text-3xl leading-relaxed`}>
              {currentVerseObj.text}
            </p>
          )}
          {attribution && <p className="text-xs opacity-60">{attribution}</p>}
        </div>

        <div className="max-w-md mx-auto w-full space-y-5">
          <div className="flex items-center justify-center gap-6">
            <button
              onClick={() => stepVerse(-1)}
              className="p-5 rounded-full bg-white/10 hover:bg-white/20 transition"
              title="Previous verse"
            >
              <SkipBack className="w-7 h-7" />
            </button>
            <button
              onClick={togglePlay}
              className="p-7 rounded-full text-white shadow-xl transition hover:scale-105"
              style={{ backgroundColor: 'var(--accent)' }}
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
              className="p-5 rounded-full bg-white/10 hover:bg-white/20 transition"
              title="Next verse"
            >
              <SkipForward className="w-7 h-7" />
            </button>
          </div>

          <button
            onClick={() => {
              pendingAutoContinueRef.current = playing;
              onChapterComplete();
            }}
            className="w-full py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 flex items-center justify-center gap-2 text-sm font-medium"
          >
            Next Chapter
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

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
              {bookTitle} {chapter}
              {activeVerse ? `:${activeVerse}` : ''}
            </span>
          </div>
          <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
            {attribution ||
              (currentVoiceId.startsWith('sarvam:')
                ? 'Sarvam Bulbul V3'
                : `Edge Neural Audio (${mode === 'ml' ? 'Malayalam' : 'English'})`)}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setCommuteMode(true)}
            className="p-2 rounded-full hover:opacity-80 transition"
            title="Hands-Free Commute Mode"
          >
            <Car className="w-4 h-4" />
          </button>
          <button
            onClick={() => stepVerse(-1)}
            className="p-2 rounded-full hover:opacity-80 transition"
            title="Previous verse"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            onClick={togglePlay}
            className="p-2.5 rounded-full text-white shadow-sm hover:opacity-90 transition"
            style={{ backgroundColor: 'var(--accent)' }}
            title={playing ? 'Pause' : 'Play'}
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
            className="p-2 rounded-full hover:opacity-80 transition"
            title="Next verse"
          >
            <SkipForward className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              stopPlayback();
              onActiveVerseChange(null);
              onClose();
            }}
            className="p-1.5 rounded-full opacity-70 hover:opacity-100"
            title="Close audio player"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Narrator Selector + Cache, Speed & Sleep */}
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
          {mode === 'ml' && (
            <button
              onClick={() => {
                setKeyInput(sarvamKey);
                setShowKeyPrompt((s) => !s);
              }}
              className="p-1.5 rounded-lg border shrink-0"
              style={{
                backgroundColor: sarvamKey ? 'var(--accent-soft)' : 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: sarvamKey ? 'var(--accent)' : 'var(--text-secondary)',
              }}
              title="Set Sarvam AI API Key"
            >
              <KeyRound className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {currentVoiceId !== 'biblebrain:human' && (
            <button
              onClick={preCacheChapterAudio}
              className="flex items-center gap-1 px-2 py-1 rounded-md font-medium"
              style={{
                backgroundColor:
                  cacheProgress && cacheProgress.done === cacheProgress.total
                    ? 'var(--accent-soft)'
                    : 'var(--bg-surface)',
                color:
                  cacheProgress && cacheProgress.done === cacheProgress.total
                    ? 'var(--accent)'
                    : 'var(--text-secondary)',
              }}
              title="Cache chapter audio"
            >
              {cacheProgress && cacheProgress.done === cacheProgress.total ? (
                <Check className="w-3 h-3" />
              ) : (
                <DownloadCloud className="w-3 h-3" />
              )}
              {cacheProgress
                ? cacheProgress.done === cacheProgress.total
                  ? 'Cached'
                  : `${cacheProgress.done}/${cacheProgress.total}`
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
            title="Sleep timer"
          >
            <Moon className="w-3 h-3" />
            {sleepMinutes > 0 ? `${sleepMinutes}m` : 'Sleep'}
          </button>
        </div>
      </div>

      {ttsNotice && (
        <p className="text-[11px] mt-1.5" style={{ color: 'var(--accent)' }}>
          {ttsNotice}
        </p>
      )}

      {showKeyPrompt && (
        <div
          className="mt-2 pt-2 border-t space-y-2 text-xs"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold">Sarvam AI API Key (Bulbul V3 Malayalam)</span>
            <a
              href="https://dashboard.sarvam.ai"
              target="_blank"
              rel="noreferrer"
              className="underline text-[11px]"
              style={{ color: 'var(--accent)' }}
            >
              Get Free Key
            </a>
          </div>
          <div className="flex gap-1.5">
            <input
              type="password"
              value={keyInput}
              onChange={(e) => setKeyInput(e.target.value)}
              placeholder="Paste Sarvam API key..."
              className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg border text-xs outline-none"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            />
            <button
              onClick={saveSarvamKey}
              className="px-3 py-1.5 rounded-lg text-white font-medium shrink-0"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
