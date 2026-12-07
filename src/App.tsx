import {
  ArrowUp,
  Bell,
  Bookmark,
  BookMarked,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Headphones,
  HeartHandshake,
  Image as ImageIcon,
  Info,
  Languages,
  Link2,
  Maximize2,
  Pause,
  Play,
  ScrollText,
  Search,
  Sparkles,
  StickyNote,
  Sun,
  Type,
  X,
} from 'lucide-react';
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import {
  BlushBibleLogoSvg,
  BlushBookmarkRibbonSvg,
  BlushChapterStickerSvg,
  BlushCrossHeartSvg,
  BlushPeaceDoveSvg,
  BlushPlanNotebookSvg,
  BlushRosaryMiniSvg,
  BlushSprigDividerSvg,
} from './components/BlushJournalSvgs';
import { BookPickerModal } from './components/BookPickerModal';
import { InstallBanner } from './components/InstallBanner';
import {
  MatchaBibleLogoSvg,
  MatchaBookmarkRibbonSvg,
  MatchaBotanicalHeartSvg,
  MatchaBranchDividerSvg,
  MatchaChapterEmblemSvg,
  MatchaHerbariumBookSvg,
  MatchaOliveMorningSvg,
  MatchaRosaryMiniSvg,
} from './components/MatchaSageSvgs';
import {
  OxfordBibleLogoSvg,
  OxfordBookmarkRibbonSvg,
  OxfordChapterEmblemSvg,
  OxfordCodexBookSvg,
  OxfordMorningCompassSvg,
  OxfordRosaryMiniSvg,
  OxfordRuleDividerSvg,
  OxfordShieldCrossSvg,
} from './components/OxfordNavySvgs';
import { PlansModal } from './components/PlansModal';
import { PrayerModeOverlay } from './components/PrayerModeOverlay';
import { PrayersModal } from './components/PrayersModal';
import { ReminderModal } from './components/ReminderModal';
import { SearchModal } from './components/SearchModal';
import { SettingsModal } from './components/SettingsModal';
import { SituationsModal } from './components/SituationsModal';
import { StudyDrawer } from './components/StudyDrawer';
import { TabletSidebar } from './components/TabletSidebar';
import { VerseCardModal } from './components/VerseCardModal';
import { getCharacterArt } from './data/chapterArt';
import { getCrossRefs } from './data/crossRefs';
import { getTodaysVerseRef } from './data/dailyVerses';
import { READING_PLANS } from './data/readingPlans';
import { useBibleStore } from './hooks/useBibleStore';
import type { BookData, HighlightColor, PhraseHighlight, ReadingMode, Verse } from './types';
import {
  buildSmartNotificationPayload,
  deliverNotification,
  getLocalDateKey,
  parseTimeMinutes,
  registerPeriodicReminderSync,
  syncNotificationEngineToSW,
} from './utils/notificationEngine';

const HIGHLIGHT_OPTIONS: { id: HighlightColor; bg: string; label: string }[] = [
  { id: 'gold', bg: '#EAB308', label: 'Gold' },
  { id: 'sage', bg: '#22C55E', label: 'Sage' },
  { id: 'rose', bg: '#F43F5E', label: 'Rose' },
  { id: 'sky', bg: '#38BDF8', label: 'Sky' },
];

const AUTO_SCROLL_SPEEDS = [0, 1, 2, 3] as const;

function renderVerseWithPhrases(text: string, phrases: PhraseHighlight[]) {
  if (phrases.length === 0) return text;
  let segments: { text: string; color?: HighlightColor }[] = [{ text }];
  for (const ph of phrases) {
    const next: { text: string; color?: HighlightColor }[] = [];
    for (const seg of segments) {
      if (seg.color || !ph.phrase) {
        next.push(seg);
        continue;
      }
      const idx = seg.text.indexOf(ph.phrase);
      if (idx === -1) {
        next.push(seg);
      } else {
        if (idx > 0) next.push({ text: seg.text.slice(0, idx) });
        next.push({ text: ph.phrase, color: ph.color });
        const rest = seg.text.slice(idx + ph.phrase.length);
        if (rest) next.push({ text: rest });
      }
    }
    segments = next;
  }
  return segments.map((s, i) =>
    s.color ? (
      <mark
        key={i}
        className="rounded px-0.5 phrase-hl-mark"
        style={{ backgroundColor: `var(--hl-${s.color})`, color: 'inherit' }}
      >
        {s.text}
      </mark>
    ) : (
      <Fragment key={i}>{s.text}</Fragment>
    )
  );
}

export function App() {
  const store = useBibleStore();
  const {
    books,
    loadingManifest,
    getBook,
    settings,
    setSettings,
    highlights,
    setHighlight,
    phraseHighlights,
    addPhraseHighlight,
    removePhraseHighlight,
    notes,
    saveNote,
    bookmarks,
    toggleBookmark,
    history,
    lastPos,
    recordPosition,
    audioResume,
    recordAudioResume,
    dismissAudioResume,
    streak,
    reminder,
    setReminder,
    masteredMemoryIds,
    toggleMasteredMemory,
    offlineStatus,
    downloadAllForOffline,
    exportStudyData,
    importStudyData,
    planProgress,
    setActivePlan,
    markPlanChapter,
    bookJourney,
    startBookJourney,
    clearBookJourney,
  } = store;

  const initialParams = useMemo(() => {
    const p = new URLSearchParams(window.location.search);
    const b = Number(p.get('book'));
    const c = Number(p.get('ch'));
    const v = Number(p.get('v'));
    const lang = p.get('lang');
    const action = p.get('action');
    const plan = p.get('plan');
    const day = Number(p.get('day')) || 1;
    const listen = p.get('listen') === '1';
    return {
      bookId: b >= 1 && b <= 73 ? b : lastPos.bookId,
      chapter: c >= 1 ? c : lastPos.chapter,
      verse: v >= 1 ? v : null,
      lang: lang === 'ml' || lang === 'en' ? (lang as ReadingMode) : null,
      action,
      plan,
      day,
      listen,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [bookId, setBookId] = useState(initialParams.bookId);
  const [chapterNum, setChapterNum] = useState(initialParams.chapter);
  const [targetVerse, setTargetVerse] = useState<number | null>(initialParams.verse);
  const [bookData, setBookData] = useState<BookData | null>(null);
  const [loadingBook, setLoadingBook] = useState(true);

  const [selectedVerse, setSelectedVerse] = useState<Verse | null>(null);
  const [selectedPhrase, setSelectedPhrase] = useState('');
  const [justHighlightedKey, setJustHighlightedKey] = useState<string | null>(null);
  const hlAnimTimerRef = useRef<number | null>(null);
  const triggerHighlightAnim = useCallback((k: string) => {
    setJustHighlightedKey(null);
    if (hlAnimTimerRef.current) window.clearTimeout(hlAnimTimerRef.current);
    window.requestAnimationFrame(() => {
      setJustHighlightedKey(k);
      hlAnimTimerRef.current = window.setTimeout(() => setJustHighlightedKey(null), 460);
    });
  }, []);
  const [highlightedJumpVerse, setHighlightedJumpVerse] = useState<number | null>(null);
  const [returnOrigin, setReturnOrigin] = useState<{
    bookId: number;
    chapter: number;
    verse: number;
    label: string;
  } | null>(null);
  const [comparedVerses, setComparedVerses] = useState<Set<number>>(new Set());
  const [showIntro, setShowIntro] = useState(false);
  const [editingNote, setEditingNote] = useState('');
  const [noteModalVerse, setNoteModalVerse] = useState<Verse | null>(null);
  const [copiedToast, setCopiedToast] = useState(false);
  const [scrolledDown, setScrolledDown] = useState(false);

  // Modals & Overlays
  const [showPicker, setShowPicker] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showStudy, setShowStudy] = useState(false);
  const [showPrayers, setShowPrayers] = useState(false);
  const [showPlans, setShowPlans] = useState(false);
  const [showSituations, setShowSituations] = useState(false);
  const [showReminder, setShowReminder] = useState(false);
  const [showAudio, setShowAudio] = useState(false);
  const [autoPlaySignal, setAutoPlaySignal] = useState(0);
  const [audioActiveVerse, setAudioActiveVerse] = useState<number | null>(null);
  const [cardVerse, setCardVerse] = useState<Verse | null>(null);
  const [prayerMode, setPrayerMode] = useState(false);
  const [commuteOpen, setCommuteOpen] = useState(false);
  const [showToolsMenu, setShowToolsMenu] = useState(false);
  const toolsMenuRef = useRef<HTMLDivElement | null>(null);
  const [chapterDir, setChapterDir] = useState<'next' | 'prev'>('next');
  const [activePlanSession, setActivePlanSession] = useState<{ planId: string; day: number } | null>(
    initialParams.plan ? { planId: initialParams.plan, day: initialParams.day } : null
  );

  // Reading Ergonomics: Auto-Scroll + Keep Screen On (Wake Lock)
  useEffect(() => {
    if (!showToolsMenu) return;
    const onPointerDown = (e: PointerEvent) => {
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(e.target as Node)) {
        setShowToolsMenu(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowToolsMenu(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [showToolsMenu]);

  const [autoScrollLevel, setAutoScrollLevel] = useState<0 | 1 | 2 | 3>(0);
  const [wakeLockActive, setWakeLockActive] = useState(false);
  const wakeLockRef = useRef<{ release: () => Promise<void> } | null>(null);

  // Lock background page scroll cleanly on iOS & Android whenever any popup/modal/overlay is active
  const anyOverlayOpen = Boolean(
    showPicker ||
      showSearch ||
      showSettings ||
      showStudy ||
      showPrayers ||
      showPlans ||
      showSituations ||
      showReminder ||
      noteModalVerse ||
      cardVerse ||
      prayerMode ||
      commuteOpen
  );

  useEffect(() => {
    if (!anyOverlayOpen) return;
    const scrollY = window.scrollY;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBody = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBody.overflow;
      document.body.style.position = prevBody.position;
      document.body.style.top = prevBody.top;
      document.body.style.left = prevBody.left;
      document.body.style.right = prevBody.right;
      document.body.style.width = prevBody.width;
      window.scrollTo({ top: scrollY, behavior: 'instant' as ScrollBehavior });
    };
  }, [anyOverlayOpen]);

  useEffect(() => {
    if (initialParams.lang && initialParams.lang !== settings.mode) {
      setSettings((s) => ({ ...s, mode: initialParams.lang! }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [dailyVerse, setDailyVerse] = useState<{
    bookId: number;
    chapter: number;
    verse: number;
    theme: string;
    ml: string;
    en: string;
    bookEn: string;
    bookMl: string;
  } | null>(null);
  const [showDailyBanner, setShowDailyBanner] = useState(() => {
    const today = new Date().toISOString().slice(0, 10);
    return localStorage.getItem('poc_bible_daily_dismissed_date') !== today;
  });

  const [chromeVisible, setChromeVisible] = useState(true);
  const lastScrollY = useRef(0);
  const touchStartX = useRef<number | null>(null);

  const isMl = settings.mode === 'ml';
  const currentMeta = useMemo(() => books.find((b) => b.id === bookId), [books, bookId]);
  const maxChapters = currentMeta
    ? (isMl ? currentMeta.chaptersMl ?? currentMeta.chapters : currentMeta.chaptersEn ?? currentMeta.chapters) || 1
    : 1;
  const activeChaptersList = useMemo(() => {
    if (!bookData) return [];
    const legacy = (bookData as unknown as { chapters?: typeof bookData.mlChapters }).chapters;
    return (isMl ? bookData.mlChapters : bookData.enChapters) ?? legacy ?? [];
  }, [bookData, isMl]);
  const currentChapter = useMemo(
    () => activeChaptersList.find((c) => c.chapter === chapterNum) ?? activeChaptersList[0] ?? null,
    [activeChaptersList, chapterNum]
  );

  const characterArt = useMemo(
    () => getCharacterArt(bookId, chapterNum, selectedVerse?.v ?? audioActiveVerse ?? undefined),
    [bookId, chapterNum, selectedVerse, audioActiveVerse]
  );

  useEffect(() => {
    let active = true;
    setLoadingBook(true);
    setSelectedVerse(null);
    setSelectedPhrase('');
    setComparedVerses(new Set());
    setShowIntro(false);

    getBook(bookId)
      .then((data) => {
        if (!active) return;
        setBookData(data);
        setLoadingBook(false);
        recordPosition(bookId, chapterNum);
      })
      .catch(() => {
        if (active) setLoadingBook(false);
      });

    return () => {
      active = false;
    };
  }, [bookId, chapterNum, getBook, recordPosition]);

  useEffect(() => {
    if (books.length === 0) return;
    const ref = getTodaysVerseRef();
    const meta = books.find((b) => b.id === ref.bookId);
    if (!meta) return;
    getBook(ref.bookId)
      .then((b) => {
        const mlCh = b.mlChapters.find((c) => c.chapter === ref.chapter);
        const enCh = b.enChapters.find((c) => c.chapter === ref.chapter);
        const mlV = mlCh?.verses.find((x) => x.v === ref.verse);
        const enV = enCh?.verses.find((x) => x.v === ref.verse);
        if (mlV || enV) {
          setDailyVerse({
            ...ref,
            ml: mlV?.text ?? '',
            en: enV?.text ?? '',
            bookEn: meta.enName,
            bookMl: meta.mlName,
          });
        }
      })
      .catch(() => {});
  }, [books, getBook]);

  const lastScrolledChapterRef = useRef<string>('');

  useEffect(() => {
    if (loadingBook || !currentChapter || currentChapter.chapter !== chapterNum) return;
    const chapterKey = `${bookId}:${chapterNum}`;
    if (targetVerse) {
      lastScrolledChapterRef.current = chapterKey;
      const id = window.setTimeout(() => {
        const el = document.getElementById(`verse-${targetVerse}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setHighlightedJumpVerse(targetVerse);
          setTargetVerse(null);
        }
      }, 100);
      return () => window.clearTimeout(id);
    } else if (lastScrolledChapterRef.current !== chapterKey) {
      lastScrolledChapterRef.current = chapterKey;
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [loadingBook, targetVerse, bookId, chapterNum, currentChapter]);

  useEffect(() => {
    if (!highlightedJumpVerse) return;
    const t = window.setTimeout(() => setHighlightedJumpVerse(null), 4500);
    return () => window.clearTimeout(t);
  }, [highlightedJumpVerse]);

  useEffect(() => {
    if (!audioActiveVerse) return;
    const el = document.getElementById(`verse-${audioActiveVerse}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [audioActiveVerse]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolledDown(y > 480);
      if (y < 60) setChromeVisible(true);
      else if (y > lastScrollY.current + 14) setChromeVisible(false);
      else if (y < lastScrollY.current - 14) setChromeVisible(true);
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-Scroll Teleprompter loop (stops automatically at bottom)
  useEffect(() => {
    if (autoScrollLevel === 0) return;
    const pxPerStep = autoScrollLevel === 1 ? 0.5 : autoScrollLevel === 2 ? 1.1 : 2.0;
    let rafId = 0;
    let accum = 0;
    const step = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setAutoScrollLevel(0);
        return;
      }
      accum += pxPerStep;
      if (accum >= 1) {
        const delta = Math.floor(accum);
        accum -= delta;
        window.scrollBy(0, delta);
      }
      rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoScrollLevel]);

  // Wake Lock toggle + visibility re-acquire
  const requestScreenWakeLock = useCallback(async () => {
    try {
      const nav = navigator as Navigator & {
        wakeLock?: { request: (type: 'screen') => Promise<{ release: () => Promise<void> }> };
      };
      if (nav.wakeLock) {
        wakeLockRef.current = await nav.wakeLock.request('screen');
        setWakeLockActive(true);
      }
    } catch {
      setWakeLockActive(false);
    }
  }, []);

  const toggleWakeLock = async () => {
    if (wakeLockActive) {
      await wakeLockRef.current?.release().catch(() => {});
      wakeLockRef.current = null;
      setWakeLockActive(false);
      return;
    }
    await requestScreenWakeLock();
  };

  useEffect(() => {
    if (!wakeLockActive) return;
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        void requestScreenWakeLock();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [wakeLockActive, requestScreenWakeLock]);

  // Smart Notification Engine Payloads (Morning Plan/Book/Daily + Evening Finish Nudge)
  const morningNotificationPreview = useMemo(
    () =>
      buildSmartNotificationPayload({
        intent: 'morning',
        mode: settings.mode,
        books,
        planProgress,
        bookJourney,
        dailyVerse,
        streakCount: streak.count,
        reminder,
      }),
    [settings.mode, books, planProgress, bookJourney, dailyVerse, streak.count, reminder]
  );

  const eveningNotificationPreview = useMemo(
    () =>
      buildSmartNotificationPayload({
        intent: 'evening',
        mode: settings.mode,
        books,
        planProgress,
        bookJourney,
        dailyVerse,
        streakCount: streak.count,
        reminder,
      }),
    [settings.mode, books, planProgress, bookJourney, dailyVerse, streak.count, reminder]
  );

  const sendJourneyNotification = useCallback(async (): Promise<boolean> => {
    if (!morningNotificationPreview) return false;
    return deliverNotification(morningNotificationPreview);
  }, [morningNotificationPreview]);

  const sendDailyNotification = useCallback(async (): Promise<boolean> => {
    const payload = buildSmartNotificationPayload({
      intent: 'daily',
      mode: settings.mode,
      books,
      planProgress,
      bookJourney,
      dailyVerse,
      streakCount: streak.count,
      reminder,
    });
    if (!payload) return false;
    return deliverNotification(payload);
  }, [settings.mode, books, planProgress, bookJourney, dailyVerse, streak.count, reminder]);

  // Sync compiled Notification Engine state to Service Worker Cache (for background periodic sync)
  useEffect(() => {
    void syncNotificationEngineToSW({
      enabled: reminder.enabled,
      time: reminder.time,
      eveningNudgeEnabled: reminder.eveningNudgeEnabled !== false,
      eveningTime: reminder.eveningTime || '20:30',
      lastNotifiedDate: reminder.lastNotifiedDate,
      lastEveningNudgeDate: reminder.lastEveningNudgeDate || '',
      lastReadActivityDate: reminder.lastReadActivityDate || '',
      morningPayload: morningNotificationPreview,
      eveningPayload: eveningNotificationPreview,
    });
    if (reminder.enabled) {
      void registerPeriodicReminderSync();
    }
  }, [reminder, morningNotificationPreview, eveningNotificationPreview]);

  // Foreground + App-Resume Notification Scheduler (Morning Plan/Book/Word + Evening Finish Nudge)
  useEffect(() => {
    if (!reminder.enabled) return;
    const checkSchedule = () => {
      const now = new Date();
      const today = getLocalDateKey(now);
      const currentMins = now.getHours() * 60 + now.getMinutes();

      // 1. Morning Active Plan / Book Journey / Daily Word alert
      const morningTargetMins = parseTimeMinutes(reminder.time, 7, 0);
      if (reminder.lastNotifiedDate !== today && currentMins >= morningTargetMins && morningNotificationPreview) {
        void deliverNotification(morningNotificationPreview).then((ok) => {
          if (ok) setReminder((r) => ({ ...r, lastNotifiedDate: today }));
        });
        return;
      }

      // 2. Evening Finish Nudge (only fires if user hasn't read today)
      const eveningTargetMins = parseTimeMinutes(reminder.eveningTime, 20, 30);
      if (
        reminder.eveningNudgeEnabled !== false &&
        reminder.lastEveningNudgeDate !== today &&
        reminder.lastReadActivityDate !== today &&
        currentMins >= eveningTargetMins &&
        eveningNotificationPreview
      ) {
        void deliverNotification(eveningNotificationPreview).then((ok) => {
          if (ok) setReminder((r) => ({ ...r, lastEveningNudgeDate: today }));
        });
      }
    };

    checkSchedule();
    const id = window.setInterval(checkSchedule, 60_000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') checkSchedule();
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [reminder, morningNotificationPreview, eveningNotificationPreview, setReminder]);

  const navigateTo = useCallback(
    (bId: number, ch: number, verse?: number, clearReturn = true) => {
      setChapterDir(bId > bookId || (bId === bookId && ch >= chapterNum) ? 'next' : 'prev');
      if (bId !== bookId) setLoadingBook(true);
      if (clearReturn) setReturnOrigin(null);
      setHighlightedJumpVerse(null);
      setBookId(bId);
      setChapterNum(ch);
      if (verse) setTargetVerse(verse);
    },
    [bookId, chapterNum]
  );

  const chapterTimeEstimate = useMemo(() => {
    if (!currentChapter) return null;
    const words = currentChapter.verses.reduce(
      (acc, v) => acc + v.text.trim().split(/\s+/).filter(Boolean).length,
      0
    );
    const readMins = Math.max(1, Math.round(words / (isMl ? 115 : 175)));
    const listenMins = Math.max(1, Math.round(words / (isMl ? 100 : 140)));
    return { readMins, listenMins, verseCount: currentChapter.verses.length };
  }, [currentChapter, isMl]);

  const activePlanContext = useMemo(() => {
    if (!activePlanSession || books.length === 0) return null;
    const plan = READING_PLANS.find((p) => p.id === activePlanSession.planId);
    if (!plan) return null;
    const days = plan.buildDays(books);
    const dayObj = days.find((d) => d.day === activePlanSession.day) ?? days[0];
    if (!dayObj) return null;
    const curIdx = dayObj.chapters.findIndex((c) => c.bookId === bookId && c.chapter === chapterNum);
    let nextTarget: { day: number; bookId: number; chapter: number } | null = null;
    for (let i = Math.max(0, curIdx + 1); i < dayObj.chapters.length; i++) {
      const ch = dayObj.chapters[i];
      if (!planProgress.completedChapters[`${plan.id}:${dayObj.day}:${ch.bookId}:${ch.chapter}`]) {
        nextTarget = { day: dayObj.day, bookId: ch.bookId, chapter: ch.chapter };
        break;
      }
    }
    if (!nextTarget) {
      const nextDay = days.find((d) => d.day === dayObj.day + 1);
      if (nextDay && nextDay.chapters.length > 0) {
        nextTarget = { day: nextDay.day, bookId: nextDay.chapters[0].bookId, chapter: nextDay.chapters[0].chapter };
      }
    }
    return { plan, dayObj, nextTarget };
  }, [activePlanSession, books, bookId, chapterNum, planProgress.completedChapters]);

  const goPrevChapter = useCallback(() => {
    if (chapterNum > 1) {
      navigateTo(bookId, chapterNum - 1);
    } else if (bookId > 1) {
      const prevMeta = books.find((b) => b.id === bookId - 1);
      if (prevMeta) navigateTo(prevMeta.id, isMl ? prevMeta.chaptersMl : prevMeta.chaptersEn);
    }
  }, [bookId, chapterNum, books, navigateTo, isMl]);

  const goNextChapter = useCallback(() => {
    if (currentMeta && chapterNum < maxChapters) {
      navigateTo(bookId, chapterNum + 1);
    } else if (bookId < books.length) {
      navigateTo(bookId + 1, 1);
    }
  }, [bookId, chapterNum, currentMeta, maxChapters, books.length, navigateTo]);

  const setLanguageMode = (mode: ReadingMode) => {
    setSettings({ ...settings, mode });
    if (currentMeta) {
      const targetMax = mode === 'ml' ? currentMeta.chaptersMl : currentMeta.chaptersEn;
      if (chapterNum > targetMax) setChapterNum(targetMax);
    }
  };

  const copyVerse = (v: Verse) => {
    const text = v.text;
    const ref =
      settings.mode === 'ml'
        ? `${currentMeta?.mlName ?? ''} ${chapterNum}:${v.v}`
        : `${currentMeta?.enName ?? ''} ${chapterNum}:${v.v}`;
    const link = `${window.location.origin}/?book=${bookId}&ch=${chapterNum}&v=${v.v}&lang=${settings.mode}`;
    navigator.clipboard?.writeText(`${text}\n- ${ref}\n${link}`);
    setCopiedToast(true);
    window.setTimeout(() => setCopiedToast(false), 1800);
  };

  const handleResumeAudio = useCallback(() => {
    if (!audioResume) return;
    setSettings((s) => ({ ...s, mode: audioResume.mode }));
    navigateTo(audioResume.bookId, audioResume.chapter, audioResume.verse);
    setAudioActiveVerse(audioResume.verse);
    setShowAudio(true);
    setAutoPlaySignal((s) => s + 1);
  }, [audioResume, navigateTo, setSettings]);

  // Handle PWA Home Screen shortcut actions & notification deep links (?action=..., ?listen=1, or SW message)
  const shortcutHandledRef = useRef(false);
  useEffect(() => {
    if (!shortcutHandledRef.current && initialParams.listen) {
      shortcutHandledRef.current = true;
      setShowAudio(true);
      setAudioActiveVerse(null);
      setAutoPlaySignal((s) => s + 1);
      return;
    }
    if (shortcutHandledRef.current || !initialParams.action) return;
    if (initialParams.action === 'prayers') {
      shortcutHandledRef.current = true;
      setShowPrayers(true);
    } else if (initialParams.action === 'daily' && dailyVerse) {
      shortcutHandledRef.current = true;
      navigateTo(dailyVerse.bookId, dailyVerse.chapter, dailyVerse.verse);
    } else if (initialParams.action === 'resume' && audioResume) {
      shortcutHandledRef.current = true;
      handleResumeAudio();
    }
  }, [initialParams.action, initialParams.listen, dailyVerse, audioResume, navigateTo, handleResumeAudio]);

  // Instant navigation when user taps a Notification while the app is open
  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;
    const onSwMessage = (event: MessageEvent) => {
      if (event.data?.type !== 'POC_OPEN_TARGET' || typeof event.data.url !== 'string') return;
      const parsed = new URL(event.data.url, window.location.origin);
      const b = Number(parsed.searchParams.get('book'));
      const c = Number(parsed.searchParams.get('ch'));
      const v = Number(parsed.searchParams.get('v'));
      const lang = parsed.searchParams.get('lang');
      const plan = parsed.searchParams.get('plan');
      const day = Number(parsed.searchParams.get('day')) || 1;
      const listen = parsed.searchParams.get('listen') === '1';

      if (lang === 'ml' || lang === 'en') {
        setSettings((s) => ({ ...s, mode: lang }));
      }
      if (plan) {
        setActivePlan(plan);
        setActivePlanSession({ planId: plan, day });
      }
      if (b >= 1 && b <= 73 && c >= 1) {
        navigateTo(b, c, v >= 1 ? v : undefined);
      }
      if (listen) {
        setShowAudio(true);
        setAudioActiveVerse(null);
        setAutoPlaySignal((s) => s + 1);
      }
    };
    navigator.serviceWorker.addEventListener('message', onSwMessage);
    return () => navigator.serviceWorker.removeEventListener('message', onSwMessage);
  }, [navigateTo, setActivePlan, setSettings]);

  // Global keyboard shortcuts (Escape stops auto-scroll / closes modals; Arrows switch chapters)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape') {
        if (autoScrollLevel > 0) setAutoScrollLevel(0);
        setShowPicker(false);
        setShowSearch(false);
        setShowSettings(false);
        setShowStudy(false);
        setShowPrayers(false);
        setShowPlans(false);
        setShowSituations(false);
        setShowReminder(false);
        setCardVerse(null);
        setPrayerMode(false);
      } else if (
        !showPicker &&
        !showSearch &&
        !showSettings &&
        !showStudy &&
        !showPrayers &&
        !showPlans &&
        !showSituations &&
        !showReminder &&
        !cardVerse &&
        !prayerMode
      ) {
        if (e.key === 'ArrowLeft') goPrevChapter();
        else if (e.key === 'ArrowRight') goNextChapter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    autoScrollLevel,
    showPicker,
    showSearch,
    showSettings,
    showStudy,
    showPrayers,
    showPlans,
    showSituations,
    showReminder,
    cardVerse,
    prayerMode,
    goPrevChapter,
    goNextChapter,
  ]);

  const setShowArtInSettings = () => {
    setSettings({ ...settings, showArt: !settings.showArt });
  };

  const mlFontClass = settings.mlFont === 'manjari' ? 'font-ml-manjari' : 'font-ml-noto';
  const isBlush = settings.theme === 'blush';
  const isMatcha = settings.theme === 'matcha';
  const isOxford = settings.theme === 'oxford';
  const isJournalTheme = isBlush || isMatcha || isOxford;
  const blushStickerCategory = useMemo(() => {
    if (bookId <= 5) return 'pentateuch';
    if (bookId === 23) return 'psalms';
    if (bookId >= 24 && bookId <= 28) return 'wisdom';
    if (bookId >= 29 && bookId <= 46) return 'prophets';
    if (bookId >= 47 && bookId <= 50) return 'gospels';
    if (bookId >= 51) return 'epistles';
    return 'psalms';
  }, [bookId]);

  const titlesByAfter = useMemo(() => {
    const map = new Map<number, string[]>();
    if (!currentChapter || !settings.showSectionTitles || !isMl) return map;
    for (const t of currentChapter.titles) {
      const list = map.get(t.after) ?? [];
      list.push(t.text);
      map.set(t.after, list);
    }
    return map;
  }, [currentChapter, settings.showSectionTitles, isMl]);

  const resumeBookMeta = audioResume ? books.find((b) => b.id === audioResume.bookId) : null;

  return (
    <div
      className={`min-h-[100dvh] transition-colors duration-200 overflow-x-clip ${
        showAudio ? 'pb-32' : 'pb-[max(1.5rem,env(safe-area-inset-bottom))]'
      }`}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (dx > 95) goPrevChapter();
        else if (dx < -95) goNextChapter();
      }}
    >
      {/* Top Floating Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md transition-transform duration-300 pt-[env(safe-area-inset-top)] ${
          chromeVisible ? 'translate-y-0' : '-translate-y-full'
        } ${isBlush ? 'border-dashed' : ''}`}
        style={{
          backgroundColor: 'color-mix(in srgb, var(--bg-canvas) 88%, transparent)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-7xl mx-auto px-[max(0.5rem,env(safe-area-inset-left))] pr-[max(0.5rem,env(safe-area-inset-right))] sm:px-5 h-12 sm:h-14 flex items-center justify-between gap-1.5 sm:gap-2">
          <button
            onClick={() => setShowPicker(true)}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border text-xs sm:text-sm font-medium min-w-0 flex-1 sm:flex-initial max-w-[144px] sm:max-w-[260px] transition hover:opacity-85"
            style={{
              backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : isOxford ? '#131D31' : 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {isBlush ? (
              <BlushBibleLogoSvg className="w-5 h-5 shrink-0" />
            ) : isMatcha ? (
              <MatchaBibleLogoSvg className="w-5 h-5 shrink-0" />
            ) : isOxford ? (
              <OxfordBibleLogoSvg className="w-5 h-5 shrink-0" />
            ) : (
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            )}
            <span className={`truncate ${isMl ? 'font-ml-noto' : ''}`}>
              {currentMeta
                ? isMl
                  ? `${currentMeta.mlAbbr} ${chapterNum}`
                  : `${currentMeta.enAbbr} ${chapterNum}`
                : 'POC Bible'}
            </span>
            <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 opacity-60" />
          </button>

          <div
            className="flex items-center p-0.5 rounded-full border shrink-0"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <button
              onClick={() => setLanguageMode('ml')}
              className="px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition"
              style={{
                backgroundColor: isMl ? 'var(--accent)' : 'transparent',
                color: isMl ? '#FFFFFF' : 'var(--text-secondary)',
              }}
              title="Malayalam Mode"
            >
              മല
            </button>
            <button
              onClick={() => setLanguageMode('en')}
              className="px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition"
              style={{
                backgroundColor: !isMl ? 'var(--accent)' : 'transparent',
                color: !isMl ? '#FFFFFF' : 'var(--text-secondary)',
              }}
              title="English Mode"
            >
              EN
            </button>
          </div>

          <div className="flex items-center gap-0 sm:gap-1 shrink-0">
            <button
              onClick={() => setShowSearch(true)}
              className="p-1.5 sm:p-2 rounded-full hover:opacity-75 transition"
              title="Search"
            >
              <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
            <button
              onClick={() => setShowAudio((v) => !v)}
              className="p-1.5 sm:p-2 rounded-full hover:opacity-75 transition"
              style={{ color: showAudio ? 'var(--accent)' : undefined }}
              title="Audio Bible"
            >
              <Headphones className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
            <button
              onClick={() => setShowStudy(true)}
              className="p-1.5 sm:p-2 rounded-full hover:opacity-75 transition"
              title="Highlights, Bookmarks & Offline"
            >
              <Bookmark className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
            <button
              onClick={() => setShowSettings(true)}
              className="p-1.5 sm:p-2 rounded-full hover:opacity-75 transition"
              title="Themes & Typography"
            >
              <Type className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Tablet/Desktop Split Shell + Main Reading Canvas */}
      <div className="max-w-7xl mx-auto lg:flex lg:items-start">
        <TabletSidebar
          books={books}
          mode={settings.mode}
          currentBookId={bookId}
          currentChapter={chapterNum}
          onSelect={(b, c) => navigateTo(b, c)}
        />

        <main className="flex-1 min-w-0 max-w-3xl mx-auto px-3 sm:px-6 md:px-8 pt-4 sm:pt-6">
          <InstallBanner />

        {/* One-Tap Resume Listening Card for Busy Working Parents */}
        {audioResume && resumeBookMeta && !showAudio && (
          <div
            className="mb-4 p-3 rounded-2xl border flex items-center justify-between gap-2.5"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="min-w-0 flex-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                Resume Listening
              </div>
              <div className="text-xs sm:text-sm font-medium truncate">
                {audioResume.mode === 'ml' ? resumeBookMeta.mlName : resumeBookMeta.enName}{' '}
                {audioResume.chapter}:{audioResume.verse}
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={handleResumeAudio}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-full text-white text-xs font-semibold transition hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Play className="w-3.5 h-3.5" />
                Listen
              </button>
              <button
                onClick={dismissAudioResume}
                className="p-2 rounded-full border transition hover:opacity-80"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-muted)',
                }}
                title="Dismiss Resume Listening"
                aria-label="Dismiss Resume Listening"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Strictly Single-Line Quick Bar + Tools Dropdown */}
        <div ref={toolsMenuRef} className="relative mb-3">
          <div className="flex items-center gap-1.5 sm:gap-2 pb-1.5">
            <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto flex-nowrap flex-1 min-w-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                onClick={() => setShowSituations(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap shrink-0 transition hover:opacity-85"
                style={{ backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : isOxford ? '#131D31' : 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <Compass className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                {isMl ? 'സാഹചര്യങ്ങൾ' : 'Situations'}
              </button>
              <button
                onClick={() => setShowPrayers(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap shrink-0 transition hover:opacity-85"
                style={{ backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : isOxford ? '#131D31' : 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                {isBlush ? (
                  <BlushRosaryMiniSvg className="w-4 h-4 shrink-0" />
                ) : isMatcha ? (
                  <MatchaRosaryMiniSvg className="w-4 h-4 shrink-0" />
                ) : isOxford ? (
                  <OxfordRosaryMiniSvg className="w-4 h-4 shrink-0" />
                ) : (
                  <HeartHandshake className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                )}
                {isMl ? 'ജപമാല' : 'Rosary'}
              </button>
              <button
                onClick={() => setShowPlans(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap shrink-0 transition hover:opacity-85"
                style={{ backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : isOxford ? '#131D31' : 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                {isBlush ? (
                  <BlushPlanNotebookSvg className="w-4 h-4 shrink-0" />
                ) : isMatcha ? (
                  <MatchaHerbariumBookSvg className="w-4 h-4 shrink-0" />
                ) : isOxford ? (
                  <OxfordCodexBookSvg className="w-4 h-4 shrink-0" />
                ) : (
                  <BookMarked className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                )}
                {isMl ? 'പദ്ധതി' : 'Plans'}
              </button>
              <button
                onClick={() => setPrayerMode(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap shrink-0 transition hover:opacity-85"
                style={{ backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : isOxford ? '#131D31' : 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                {isBlush ? (
                  <BlushCrossHeartSvg className="w-4 h-4 shrink-0" />
                ) : isMatcha ? (
                  <MatchaBotanicalHeartSvg className="w-4 h-4 shrink-0" />
                ) : isOxford ? (
                  <OxfordShieldCrossSvg className="w-4 h-4 shrink-0" />
                ) : (
                  <Maximize2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                )}
                {isMl ? 'ഫോക്കസ്' : 'Focus'}
              </button>
              <button
                onClick={() => setShowReminder(true)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full border text-xs font-medium whitespace-nowrap shrink-0 transition"
                style={{
                  backgroundColor: reminder.enabled ? 'var(--accent-soft)' : isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : isOxford ? '#131D31' : 'var(--bg-surface)',
                  borderColor: reminder.enabled ? 'var(--accent)' : 'var(--border-subtle)',
                  color: reminder.enabled ? 'var(--accent)' : 'var(--text-secondary)',
                }}
                title="Daily Verse Notifications & Lock Screen Info"
              >
                <Bell className="w-3.5 h-3.5" />
                {reminder.enabled ? 'Daily Alert ON' : 'Daily Alert'}
              </button>
            </div>

            <button
              onClick={() => setShowToolsMenu((v) => !v)}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap shrink-0 transition"
              style={{
                backgroundColor:
                  showToolsMenu || autoScrollLevel > 0 || wakeLockActive
                    ? 'var(--accent-soft)'
                    : isBlush
                      ? '#FFFFFF'
                      : isMatcha
                        ? '#FCFDF9'
                        : isOxford
                          ? '#131D31'
                          : 'var(--bg-surface)',
                borderColor:
                  showToolsMenu || autoScrollLevel > 0 || wakeLockActive
                    ? 'var(--accent)'
                    : 'var(--border-subtle)',
                color:
                  showToolsMenu || autoScrollLevel > 0 || wakeLockActive
                    ? 'var(--accent)'
                    : 'var(--text-secondary)',
              }}
              aria-expanded={showToolsMenu}
              title="Reading tools & display options"
            >
              <span>{isMl ? 'കൂടുതൽ' : 'More'}</span>
              {(autoScrollLevel > 0 || wakeLockActive) && (
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
              )}
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showToolsMenu ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {showToolsMenu && (
            <div
              className="absolute right-0 top-full mt-1.5 z-30 w-64 rounded-2xl border p-3 shadow-xl space-y-2 modal-sheet"
              style={{
                backgroundColor: isBlush ? '#FFFBF6' : isMatcha ? '#FCFDF9' : isOxford ? '#131D31' : 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <button
                onClick={() =>
                  setAutoScrollLevel((l) => AUTO_SCROLL_SPEEDS[(AUTO_SCROLL_SPEEDS.indexOf(l) + 1) % 4])
                }
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition"
                style={{
                  backgroundColor: autoScrollLevel > 0 ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: autoScrollLevel > 0 ? 'var(--accent)' : 'var(--border-subtle)',
                  color: autoScrollLevel > 0 ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                <span className="flex items-center gap-2">
                  <ScrollText className="w-3.5 h-3.5" />
                  Auto-Scroll
                </span>
                <span className="font-semibold">
                  {autoScrollLevel === 0 ? 'Off' : `${autoScrollLevel}x`}
                </span>
              </button>

              <button
                onClick={() => void toggleWakeLock()}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition"
                style={{
                  backgroundColor: wakeLockActive ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: wakeLockActive ? 'var(--accent)' : 'var(--border-subtle)',
                  color: wakeLockActive ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                <span className="flex items-center gap-2">
                  <Sun className="w-3.5 h-3.5" />
                  Keep Screen Awake
                </span>
                <span className="font-semibold">{wakeLockActive ? 'ON' : 'Off'}</span>
              </button>

              <div
                className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <span>Font Size</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setSettings({ ...settings, fontSize: Math.max(14, settings.fontSize - 1) })}
                    className="px-2 py-1 rounded-lg border text-xs font-semibold hover:opacity-80"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    A-
                  </button>
                  <span className="px-1.5 text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                    {settings.fontSize}
                  </span>
                  <button
                    onClick={() => setSettings({ ...settings, fontSize: Math.min(26, settings.fontSize + 1) })}
                    className="px-2 py-1 rounded-lg border text-xs font-semibold hover:opacity-80"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    A+
                  </button>
                </div>
              </div>

              <button
                onClick={() => setShowArtInSettings()}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition"
                style={{
                  backgroundColor: settings.showArt ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: settings.showArt ? 'var(--accent)' : 'var(--border-subtle)',
                  color: settings.showArt ? 'var(--accent)' : 'var(--text-primary)',
                }}
              >
                <span className="flex items-center gap-2">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Chapter Art
                </span>
                <span className="font-semibold">{settings.showArt ? 'ON' : 'OFF'}</span>
              </button>
            </div>
          )}
        </div>

        {/* Tablet 2-Column Editorial Spread: Today's Word + Sacred Character Artwork */}
        {((showDailyBanner && dailyVerse) || (settings.showArt && currentMeta)) && (
          <div
            className={`mb-5 grid grid-cols-1 gap-4 ${
              showDailyBanner && dailyVerse && settings.showArt && currentMeta ? 'md:grid-cols-2' : ''
            }`}
          >
            {showDailyBanner && dailyVerse && (
              <div
                className={`p-4 border relative shadow-xs flex flex-col justify-center ${
                  isJournalTheme ? 'rounded-3xl pt-5' : 'rounded-2xl'
                }`}
                style={{
                  backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : isOxford ? '#131D31' : 'var(--bg-daily)',
                  borderColor: 'var(--border-daily)',
                  ...(isBlush
                    ? { boxShadow: '0 10px 28px -10px rgba(184, 77, 108, 0.16)' }
                    : isMatcha
                      ? { boxShadow: '0 12px 28px -12px rgba(43, 79, 55, 0.15)' }
                      : isOxford
                        ? { boxShadow: '0 16px 32px -14px rgba(3, 7, 18, 0.65)' }
                        : { borderLeftWidth: '4px', borderLeftColor: 'var(--accent)' }),
                }}
              >
                {isBlush && <div className="blush-washi-tape" />}
                {isMatcha && <div className="matcha-botanical-tab" />}
                {isOxford && <div className="oxford-brass-tab" />}
                <button
                  onClick={() => {
                    localStorage.setItem(
                      'poc_bible_daily_dismissed_date',
                      new Date().toISOString().slice(0, 10)
                    );
                    setShowDailyBanner(false);
                  }}
                  className="absolute top-3 right-3 p-1 opacity-50 hover:opacity-100"
                  title="Dismiss for today"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center justify-between gap-2 mb-1.5 pr-6">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                    <Sparkles className="w-3.5 h-3.5" />
                    {isBlush
                      ? isMl
                        ? `ഇന്നത്തെ സ്നേഹവചനം · ${dailyVerse.theme}`
                        : `Today's Little Word · ${dailyVerse.theme}`
                      : isMatcha
                        ? isMl
                          ? `പ്രഭാത വചനം · ${dailyVerse.theme}`
                          : `Morning Herbarium · ${dailyVerse.theme}`
                        : isOxford
                          ? isMl
                            ? `പ്രഭാത ധ്യാനം · ${dailyVerse.theme}`
                            : `Morning Lectio · ${dailyVerse.theme}`
                          : `Today’s Word · ${dailyVerse.theme}`}
                  </div>
                  {isBlush && <BlushPeaceDoveSvg className="w-10 h-7 shrink-0" />}
                  {isMatcha && <MatchaOliveMorningSvg className="w-11 h-7 shrink-0" />}
                  {isOxford && <OxfordMorningCompassSvg className="w-9 h-9 shrink-0" />}
                </div>
                <button
                  onClick={() => navigateTo(dailyVerse.bookId, dailyVerse.chapter, dailyVerse.verse)}
                  className="text-left space-y-1 w-full pr-6"
                >
                  {isMl ? (
                    <>
                      <p className={`${mlFontClass} text-sm leading-relaxed`}>{dailyVerse.ml}</p>
                      <p className="text-xs font-medium" style={{ color: isBlush ? '#B84D6C' : isMatcha ? '#3E6B4C' : isOxford ? '#E2C483' : 'var(--text-muted)' }}>
                        {dailyVerse.bookMl} {dailyVerse.chapter}:{dailyVerse.verse}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-en-serif text-sm italic leading-relaxed">"{dailyVerse.en}"</p>
                      <p
                        className={
                          isBlush
                            ? 'blush-handwriting-en text-lg font-bold'
                            : isMatcha
                              ? 'matcha-heading-en text-xs font-semibold'
                              : isOxford
                                ? 'oxford-heading-en text-sm font-semibold tracking-wide'
                                : 'text-xs font-medium'
                        }
                        style={{ color: isBlush ? '#B84D6C' : isMatcha ? '#3E6B4C' : isOxford ? '#E2C483' : 'var(--text-muted)' }}
                      >
                        {dailyVerse.bookEn} {dailyVerse.chapter}:{dailyVerse.verse}
                      </p>
                    </>
                  )}
                </button>
              </div>
            )}

            {settings.showArt && currentMeta && (
              isJournalTheme ? (
                <div
                  className="rounded-3xl border p-4 sm:p-5 flex flex-col justify-between gap-3 shadow-xs relative overflow-hidden"
                  style={{
                    backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : '#131D31',
                    borderColor: isBlush
                      ? 'rgba(217, 107, 138, 0.22)'
                      : isMatcha
                        ? 'rgba(62, 107, 76, 0.22)'
                        : 'rgba(197, 160, 89, 0.26)',
                    boxShadow: isBlush
                      ? '0 10px 28px -12px rgba(184, 77, 108, 0.14)'
                      : isMatcha
                        ? '0 10px 28px -12px rgba(43, 79, 55, 0.12)'
                        : '0 16px 32px -14px rgba(3, 7, 18, 0.65)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
                      style={
                        isBlush
                          ? { backgroundColor: 'rgba(106, 154, 120, 0.14)', color: '#467353' }
                          : isMatcha
                            ? { backgroundColor: 'rgba(194, 133, 50, 0.14)', color: '#8F5E1B' }
                            : { backgroundColor: 'rgba(197, 160, 89, 0.16)', color: '#E2C483' }
                      }
                    >
                      {currentMeta.testament === 'DC'
                        ? isMl
                          ? 'ഉത്തരകാനോനികം'
                          : 'Deuterocanonical'
                        : currentMeta.testament === 'OT'
                          ? isMl
                            ? 'പഴയ നിയമം'
                            : 'Old Testament'
                          : isMl
                            ? 'പുതിയ നിയമം'
                            : 'New Testament'}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                      style={
                        isBlush
                          ? { backgroundColor: '#FFF0F3', color: '#B84D6C' }
                          : isMatcha
                            ? { backgroundColor: '#E7EFE2', color: '#2B4F37' }
                            : { backgroundColor: '#162238', color: '#E2C483', border: '1px solid rgba(197, 160, 89, 0.25)' }
                      }
                    >
                      {isMl ? `അധ്യായം ${chapterNum}` : `Ch ${chapterNum}`}
                    </span>
                  </div>

                  <div className="flex items-center gap-3.5">
                    <div
                      className={`p-1.5 rounded-2xl border shrink-0 transition-transform duration-200 ${
                        isBlush ? 'border-dashed -rotate-2 hover:rotate-0' : ''
                      }`}
                      style={{
                        backgroundColor: isBlush ? '#FFF8FA' : isMatcha ? '#F3F6EF' : '#0D1524',
                        borderColor: isBlush
                          ? 'rgba(217, 107, 138, 0.35)'
                          : isMatcha
                            ? 'rgba(62, 107, 76, 0.25)'
                            : 'rgba(197, 160, 89, 0.3)',
                      }}
                    >
                      {isBlush ? (
                        <BlushChapterStickerSvg category={blushStickerCategory} className="w-14 h-12" />
                      ) : isMatcha ? (
                        <MatchaChapterEmblemSvg category={blushStickerCategory} className="w-14 h-12" />
                      ) : (
                        <OxfordChapterEmblemSvg testament={currentMeta.testament} className="w-14 h-12" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`${
                          isMl
                            ? `${mlFontClass} text-base sm:text-lg`
                            : isBlush
                              ? 'blush-heading-en text-2xl sm:text-[26px]'
                              : isMatcha
                                ? 'matcha-heading-en text-lg sm:text-xl'
                                : 'oxford-heading-en text-xl sm:text-2xl'
                        } font-bold leading-snug line-clamp-2`}
                        style={{ color: isBlush ? '#3A2D2E' : isMatcha ? '#1F2A22' : '#F1EFEA' }}
                      >
                        {isMl ? characterArt.characterMl : characterArt.characterEn}
                      </div>
                      <div
                        className="text-xs mt-1 truncate"
                        style={{ color: isBlush ? '#8E7478' : isMatcha ? '#526356' : '#94A3B8' }}
                      >
                        {isMl ? characterArt.subtitleMl : characterArt.subtitleEn}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div
                  className="rounded-3xl overflow-hidden border relative h-40 sm:h-48 md:h-full md:min-h-[168px] shadow-sm"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <img
                    src={characterArt.image}
                    alt={isMl ? characterArt.characterMl : characterArt.characterEn}
                    className="w-full h-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-4 sm:p-5 text-white">
                    <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest opacity-85">
                      {currentMeta.testament === 'DC'
                        ? 'Deuterocanonical'
                        : currentMeta.testament === 'OT'
                          ? 'Old Testament'
                          : 'New Testament'}
                    </div>
                    <div className={`${isMl ? mlFontClass : 'font-en-serif'} text-base sm:text-xl font-semibold leading-snug mt-0.5`}>
                      {isMl ? characterArt.characterMl : characterArt.characterEn}
                    </div>
                    <div className="text-[11px] sm:text-xs opacity-80">
                      {isMl ? characterArt.subtitleMl : characterArt.subtitleEn}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}

        {/* Chapter Masthead */}
        {currentMeta && (
          <div
            className={`mb-5 pb-4 border-b ${isBlush ? 'border-dashed' : ''}`}
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3">
              <div className="min-w-0">
                {isMl ? (
                  <h1 className={`${mlFontClass} text-[clamp(1.35rem,5vw,2rem)] font-semibold tracking-tight`}>
                    {currentMeta.mlName} · {chapterNum}
                  </h1>
                ) : (
                  <h1
                    className={
                      isBlush
                        ? 'blush-heading-en text-[clamp(2rem,6vw,2.75rem)] font-bold leading-tight'
                        : isMatcha
                          ? 'matcha-heading-en text-[clamp(1.6rem,5.2vw,2.25rem)] font-semibold leading-tight'
                          : isOxford
                            ? 'oxford-heading-en text-[clamp(1.75rem,5.5vw,2.45rem)] font-semibold leading-tight'
                            : 'font-en-serif text-[clamp(1.4rem,5vw,2.1rem)] font-semibold tracking-tight'
                    }
                  >
                    {currentMeta.enName}, Chapter {chapterNum}
                  </h1>
                )}
                {chapterTimeEstimate && (
                  <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      ~{chapterTimeEstimate.readMins} min read
                    </span>
                    <span>·</span>
                    <span>~{chapterTimeEstimate.listenMins} min listen</span>
                    <span>·</span>
                    <span>{chapterTimeEstimate.verseCount} verses</span>
                  </div>
                )}
              </div>

              {isMl && bookData?.intro && (
                <button
                  onClick={() => setShowIntro((v) => !v)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium shrink-0 transition"
                  style={{
                    backgroundColor: showIntro ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    borderColor: showIntro ? 'var(--accent)' : 'var(--border-subtle)',
                    color: showIntro ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  <Info className="w-3.5 h-3.5" />
                  ആമുഖം (Intro)
                </button>
              )}
            </div>

            {showIntro && isMl && bookData?.intro && (
              <div
                className={`${mlFontClass} mt-4 p-3.5 sm:p-4 rounded-2xl border text-sm leading-relaxed`}
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                {bookData.intro}
              </div>
            )}
          </div>
        )}

        {(loadingManifest || loadingBook) && (
          <div className="py-16 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            Loading Scripture...
          </div>
        )}

        {/* Verses */}
        {!loadingBook && currentChapter && (
          <div
            key={`${bookId}-${chapterNum}`}
            className={`space-y-2 sm:space-y-3 ${chapterDir === 'prev' ? 'chapter-enter-prev' : 'chapter-enter-next'}`}
          >
            {isBlush && (
              <div className="flex justify-center pb-1">
                <BlushSprigDividerSvg className="w-36 h-4" />
              </div>
            )}
            {isMatcha && (
              <div className="flex justify-center pb-1">
                <MatchaBranchDividerSvg className="w-40 h-4" />
              </div>
            )}
            {isOxford && (
              <div className="flex justify-center pb-1">
                <OxfordRuleDividerSvg className="w-44 h-5" />
              </div>
            )}
            {titlesByAfter.get(-1)?.map((t, i) => (
              <h2
                key={`pre-${i}`}
                className={`${mlFontClass} text-base sm:text-lg font-semibold pt-2 pb-1`}
                style={{ color: 'var(--accent)' }}
              >
                {t}
              </h2>
            ))}

            {currentChapter.verses.map((v, idx) => {
              const key = `${bookId}:${chapterNum}:${v.v}`;
              const hl = highlights[key];
              const note = notes[key];
              const isBookmarked = bookmarks.some((b) => b.key === key);
              const isSelected = selectedVerse?.v === v.v;
              const isAudioActive = audioActiveVerse === v.v;
              const isJumpHighlighted = highlightedJumpVerse === v.v;
              const isCompared = comparedVerses.has(v.v);
              const hlBg = hl ? `var(--hl-${hl})` : undefined;
              const refs = isSelected ? getCrossRefs(bookId, chapterNum, v.v) : [];
              const versePhrases = phraseHighlights.filter(
                (p) => p.key === key && p.lang === settings.mode
              );
              const otherText = isCompared
                ? (isMl ? bookData?.enChapters : bookData?.mlChapters)
                    ?.find((c) => c.chapter === chapterNum)
                    ?.verses.find((x) => x.v === v.v)?.text
                : undefined;

              return (
                <div key={v.v}>
                  <div
                    id={`verse-${v.v}`}
                    onMouseUp={() => {
                      const sel = window.getSelection()?.toString().trim() || '';
                      if (sel.length >= 2 && v.text.includes(sel)) {
                        setSelectedPhrase(sel);
                        setSelectedVerse(v);
                      }
                    }}
                    onTouchEnd={() => {
                      window.setTimeout(() => {
                        const sel = window.getSelection()?.toString().trim() || '';
                        if (sel.length >= 2 && v.text.includes(sel)) {
                          setSelectedPhrase(sel);
                          setSelectedVerse(v);
                        }
                      }, 80);
                    }}
                    onClick={() => {
                      const sel = window.getSelection()?.toString().trim() || '';
                      if (sel.length >= 2 && v.text.includes(sel)) {
                        setSelectedPhrase(sel);
                        setSelectedVerse(v);
                        return;
                      }
                      setSelectedPhrase('');
                      setSelectedVerse((cur) => (cur?.v === v.v ? null : v));
                    }}
                    className={`relative rounded-2xl px-2.5 sm:px-3.5 py-2 sm:py-2.5 transition cursor-pointer border ${
                      isJumpHighlighted ? 'verse-jump-highlight' : ''
                    } ${isBlush && hl ? `blush-hl-${hl}` : isMatcha && hl ? `matcha-hl-${hl}` : isOxford && hl ? `oxford-hl-${hl}` : ''} ${
                      justHighlightedKey === key ? 'verse-hl-pop' : ''
                    }`}
                    style={{
                      backgroundColor:
                        isAudioActive || isJumpHighlighted
                          ? 'var(--accent-soft)'
                          : hlBg ||
                            (isSelected
                              ? isBlush
                                ? '#FFFFFF'
                                : isMatcha
                                  ? '#FCFDF9'
                                  : isOxford
                                    ? '#131D31'
                                    : 'var(--bg-surface)'
                              : isBlush
                                ? 'rgba(255,255,255,0.68)'
                                : isMatcha
                                  ? 'rgba(252,253,249,0.72)'
                                  : isOxford
                                    ? 'rgba(19,29,49,0.58)'
                                    : 'transparent'),
                      borderColor:
                        isSelected || isAudioActive || isJumpHighlighted
                          ? 'var(--accent)'
                          : isBlush
                            ? 'rgba(217, 107, 138, 0.12)'
                            : isMatcha
                              ? 'rgba(62, 107, 76, 0.12)'
                              : isOxford
                                ? 'rgba(197, 160, 89, 0.14)'
                                : 'transparent',
                    }}
                  >
                    {isBlush && isBookmarked && (
                      <BlushBookmarkRibbonSvg className="absolute -top-1.5 right-3 w-5 h-6 pointer-events-none blush-ribbon-anim" />
                    )}
                    {isMatcha && isBookmarked && (
                      <MatchaBookmarkRibbonSvg className="absolute -top-1.5 right-3 w-5 h-6 pointer-events-none blush-ribbon-anim" />
                    )}
                    {isOxford && isBookmarked && (
                      <OxfordBookmarkRibbonSvg className="absolute -top-1.5 right-3 w-5 h-6 pointer-events-none blush-ribbon-anim" />
                    )}
                    <div className="flex items-start gap-2 sm:gap-3">
                      {isJournalTheme ? (
                        <span
                          className="w-6 h-6 rounded-full text-[11px] font-bold mt-1 select-none shrink-0 flex items-center justify-center"
                          style={
                            isBlush
                              ? {
                                  backgroundColor: isBookmarked ? '#D96B8A' : '#FFF0F3',
                                  color: isBookmarked ? '#FFFFFF' : '#B84D6C',
                                }
                              : isMatcha
                                ? {
                                    backgroundColor: isBookmarked ? '#3E6B4C' : '#E7EFE2',
                                    color: isBookmarked ? '#FFFFFF' : '#2B4F37',
                                  }
                                : {
                                    backgroundColor: isBookmarked ? '#C5A059' : '#162238',
                                    color: isBookmarked ? '#0D1524' : '#E2C483',
                                    border: '1px solid rgba(197, 160, 89, 0.28)',
                                  }
                          }
                        >
                          {v.v}
                        </span>
                      ) : (
                        <span
                          className="text-[11px] sm:text-xs font-bold mt-1.5 select-none shrink-0 w-5 sm:w-6 text-right"
                          style={{ color: isBookmarked ? 'var(--accent)' : 'var(--text-muted)' }}
                        >
                          {v.v}
                          {isBookmarked ? '•' : ''}
                        </span>
                      )}

                      <div
                        className="flex-1 min-w-0 space-y-1.5"
                        style={{ fontSize: `${settings.fontSize}px`, lineHeight: settings.lineHeight }}
                      >
                        {isMl ? (
                          <p className={mlFontClass}>{renderVerseWithPhrases(v.text, versePhrases)}</p>
                        ) : (
                          <p className="font-en-serif">{renderVerseWithPhrases(v.text, versePhrases)}</p>
                        )}

                        {isCompared && otherText && (
                          <div
                            className={`${isMl ? 'font-en-serif' : mlFontClass} text-sm p-2.5 rounded-xl border mt-1.5`}
                            style={{
                              backgroundColor: 'var(--bg-elevated)',
                              borderColor: 'var(--border-subtle)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            <span className="text-[10px] font-semibold uppercase tracking-wider block mb-0.5" style={{ color: 'var(--accent)' }}>
                              {isMl ? 'English (CPDV)' : 'മലയാളം (POC)'}
                            </span>
                            {otherText}
                          </div>
                        )}

                        {note && (
                          isBlush ? (
                            <div className="blush-sticky-note px-3.5 py-2.5 mt-2">
                              <div className="blush-sticky-tape" />
                              <div className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: '#9A7214' }}>
                                {isMl ? 'എന്റെ കുറിപ്പ്' : 'My Little Reflection'}
                              </div>
                              <p
                                className={isMl ? 'font-ml-noto text-sm leading-relaxed' : 'blush-handwriting-en text-xl leading-snug'}
                                style={{ color: '#4D3B16' }}
                              >
                                {note.text}
                              </p>
                            </div>
                          ) : isMatcha ? (
                            <div className="matcha-herbarium-note px-3.5 py-2.5 mt-2">
                              <div className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: '#3E6B4C' }}>
                                {isMl ? 'ധ്യാനക്കുറിപ്പ്' : 'Botanical Margin Note'}
                              </div>
                              <p
                                className={isMl ? 'font-ml-noto text-sm leading-relaxed' : 'font-en-serif italic text-[15px] leading-relaxed'}
                                style={{ color: '#2B3A2E' }}
                              >
                                {note.text}
                              </p>
                            </div>
                          ) : isOxford ? (
                            <div className="oxford-codex-note px-3.5 py-2.5 mt-2">
                              <div className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: '#E2C483' }}>
                                {isMl ? 'വ്യാഖ്യാനക്കുറിപ്പ്' : 'Codex Margin Note'}
                              </div>
                              <p
                                className={isMl ? 'font-ml-noto text-sm leading-relaxed' : 'font-en-serif italic text-[15px] leading-relaxed'}
                                style={{ color: '#E2E8F0' }}
                              >
                                {note.text}
                              </p>
                            </div>
                          ) : (
                            <div
                              className="text-xs px-2.5 py-1.5 rounded-lg border mt-1.5"
                              style={{
                                backgroundColor: 'var(--bg-elevated)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              <span className="font-semibold" style={{ color: 'var(--accent)' }}>Note: </span>
                              {note.text}
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* Inline Verse Action Bar */}
                    {isSelected && (
                      <div
                        className="mt-2.5 pt-2.5 border-t space-y-2.5 verse-action-reveal"
                        style={{ borderColor: 'var(--border-subtle)' }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {selectedPhrase && (
                          <div className="text-[11px]" style={{ color: 'var(--accent)' }}>
                            Tap a color to highlight selected phrase: "{selectedPhrase.slice(0, 40)}
                            {selectedPhrase.length > 40 ? '...' : ''}"
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {HIGHLIGHT_OPTIONS.map((opt) => {
                              const pastelMap: Record<HighlightColor, string> = {
                                gold: '#FDE68A',
                                sage: '#A7E8BD',
                                rose: '#FFB6CB',
                                sky: '#D8CCFF',
                              };
                              const matchaMap: Record<HighlightColor, string> = {
                                gold: '#E3BA62',
                                sage: '#84B891',
                                rose: '#D98672',
                                sky: '#92B2C6',
                              };
                              const oxfordMap: Record<HighlightColor, string> = {
                                gold: '#C5A059',
                                sage: '#5EA386',
                                rose: '#C06C76',
                                sky: '#60A5FA',
                              };
                              const dotColor = isBlush
                                ? pastelMap[opt.id]
                                : isMatcha
                                  ? matchaMap[opt.id]
                                  : isOxford
                                    ? oxfordMap[opt.id]
                                    : opt.bg;
                              const isActiveDot = !selectedPhrase && hl === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  onClick={() => {
                                    navigator.vibrate?.(10);
                                    if (selectedPhrase) {
                                      addPhraseHighlight(
                                        bookId,
                                        chapterNum,
                                        v.v,
                                        selectedPhrase,
                                        opt.id,
                                        settings.mode
                                      );
                                      triggerHighlightAnim(key);
                                      setSelectedPhrase('');
                                      window.getSelection()?.removeAllRanges();
                                    } else {
                                      const nextColor = hl === opt.id ? null : opt.id;
                                      setHighlight(key, nextColor);
                                      if (nextColor) triggerHighlightAnim(key);
                                    }
                                  }}
                                  className={`w-6 h-6 rounded-full border-2 transition hover:scale-110 ${
                                    isActiveDot ? 'swatch-dot-active' : ''
                                  }`}
                                  style={{
                                    backgroundColor: dotColor,
                                    borderColor: isActiveDot ? 'var(--text-primary)' : isBlush ? '#FFFFFF' : 'transparent',
                                    boxShadow: isBlush ? '0 2px 6px rgba(184, 77, 108, 0.16)' : undefined,
                                  }}
                                  title={
                                    selectedPhrase
                                      ? `Highlight selected phrase in ${opt.label}`
                                      : `Highlight verse ${opt.label}`
                                  }
                                />
                              );
                            })}
                          </div>

                          <div className="flex flex-wrap items-center gap-1 text-xs font-medium">
                            <button
                              onClick={() =>
                                setComparedVerses((prev) => {
                                  const next = new Set(prev);
                                  if (next.has(v.v)) next.delete(v.v);
                                  else next.add(v.v);
                                  return next;
                                })
                              }
                              className="px-2 sm:px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:opacity-80"
                              style={{
                                backgroundColor: isCompared ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                                color: isCompared ? 'var(--accent)' : 'var(--text-primary)',
                              }}
                              title="Compare in other language"
                            >
                              <Languages className="w-3.5 h-3.5" />
                              {isMl ? 'EN' : 'ML'}
                            </button>

                            <button
                              onClick={() =>
                                toggleBookmark(
                                  bookId,
                                  chapterNum,
                                  v.v,
                                  `${isMl ? currentMeta?.mlName : currentMeta?.enName} ${chapterNum}:${v.v}`
                                )
                              }
                              className="px-2 sm:px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:opacity-80"
                              style={{
                                backgroundColor: isBookmarked ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                                color: isBookmarked ? 'var(--accent)' : 'var(--text-primary)',
                              }}
                            >
                              <Bookmark className="w-3.5 h-3.5" />
                              {isBookmarked ? 'Saved' : 'Save'}
                            </button>

                            <button
                              onClick={() => {
                                setEditingNote(note?.text ?? '');
                                setNoteModalVerse(v);
                              }}
                              className="px-2 sm:px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:opacity-80"
                              style={{ backgroundColor: 'var(--bg-elevated)' }}
                            >
                              <StickyNote className="w-3.5 h-3.5" />
                              Note
                            </button>

                            <button
                              onClick={() => {
                                setAudioActiveVerse(v.v);
                                setShowAudio(true);
                                setAutoPlaySignal((s) => s + 1);
                              }}
                              className="px-2 sm:px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:opacity-80"
                              style={{ backgroundColor: 'var(--bg-elevated)' }}
                            >
                              <Headphones className="w-3.5 h-3.5" />
                              Listen
                            </button>

                            <button
                              onClick={() => setCardVerse(v)}
                              className="px-2 sm:px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:opacity-80"
                              style={{ backgroundColor: 'var(--bg-elevated)' }}
                            >
                              <ImageIcon className="w-3.5 h-3.5" />
                              Share
                            </button>

                            <button
                              onClick={() => copyVerse(v)}
                              className="px-2 sm:px-2.5 py-1.5 rounded-lg flex items-center gap-1 hover:opacity-80"
                              style={{ backgroundColor: 'var(--bg-elevated)' }}
                              title="Copy verse & link"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {refs.length > 0 && (
                          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                            <span className="flex items-center gap-1 font-semibold" style={{ color: 'var(--text-muted)' }}>
                              <Link2 className="w-3 h-3" />
                              Cross-Refs:
                            </span>
                            {refs.map((r) => (
                              <button
                                key={`${r.bookId}-${r.chapter}-${r.verse}`}
                                onClick={() => {
                                  setReturnOrigin({
                                    bookId,
                                    chapter: chapterNum,
                                    verse: v.v,
                                    label: `${isMl ? currentMeta?.mlAbbr : currentMeta?.enAbbr} ${chapterNum}:${v.v}`,
                                  });
                                  navigateTo(r.bookId, r.chapter, r.verse, false);
                                }}
                                className="px-2 py-0.5 rounded-full font-medium transition hover:opacity-85"
                                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                              >
                                {isMl ? r.labelMl : r.labelEn}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {titlesByAfter.get(idx)?.map((t, tIdx) => (
                    <h2
                      key={`after-${idx}-${tIdx}`}
                      className={`${mlFontClass} text-base sm:text-lg font-semibold pt-4 pb-1 px-2.5 sm:px-3.5`}
                      style={{ color: 'var(--accent)' }}
                    >
                      {t}
                    </h2>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* Chapter Footer Navigation */}
        {!loadingBook && currentMeta && (
          <div className="mt-10 pt-6 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
            <button
              onClick={goPrevChapter}
              disabled={bookId === 1 && chapterNum === 1}
              className="flex items-center gap-1 px-3 sm:px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium disabled:opacity-30 transition hover:opacity-85"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <ChevronLeft className="w-4 h-4" />
              Prev
            </button>

            <button
              onClick={() => setShowPicker(true)}
              className="text-xs font-medium px-2 sm:px-3 py-2 rounded-lg"
              style={{ color: 'var(--text-muted)' }}
            >
              Ch {chapterNum} / {maxChapters}
            </button>

            <button
              onClick={goNextChapter}
              disabled={bookId === books.length && chapterNum === maxChapters}
              className="flex items-center gap-1 px-3 sm:px-4 py-2.5 rounded-xl border text-xs sm:text-sm font-medium disabled:opacity-30 transition hover:opacity-85"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Footer */}
        <footer
          className="mt-10 pt-5 pb-4 border-t text-center text-xs"
          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>
            Developed by Alen Joby
          </p>
          <p className="text-[11px] mt-1 opacity-75">
            POC Bible · 73 Books · Malayalam & English ·{' '}
            {offlineStatus.complete
              ? 'Offline Ready (73/73)'
              : offlineStatus.done > 0
                ? `Caching Offline (${offlineStatus.done}/${offlineStatus.total})`
                : 'Preparing Offline...'}
          </p>
        </footer>
      </main>
      </div>

      {/* Floating Auto-Scroll Control Pill (always reachable without scrolling back to top!) */}
      {autoScrollLevel > 0 && (
        <div
          className={`fixed left-1/2 -translate-x-1/2 lg:left-[calc(50%+140px)] z-40 flex items-center gap-2 px-3.5 py-2 rounded-full border shadow-xl backdrop-blur-md text-xs font-semibold ${
            showAudio ? 'bottom-32' : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'
          }`}
          style={{
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            borderColor: 'var(--accent)',
          }}
        >
          <ScrollText className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
          <span>Auto-Scroll</span>
          <button
            onClick={() =>
              setAutoScrollLevel((l) => AUTO_SCROLL_SPEEDS[(AUTO_SCROLL_SPEEDS.indexOf(l) + 1) % 4] || 1)
            }
            className="px-2 py-0.5 rounded-full"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            title="Change speed"
          >
            {autoScrollLevel}x
          </button>
          <button
            onClick={() => setAutoScrollLevel(0)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-white"
            style={{ backgroundColor: 'var(--accent)' }}
            title="Stop Auto-Scroll"
          >
            <Pause className="w-3 h-3" />
            Stop
          </button>
        </div>
      )}

      {/* Slim Guided Reading Plan Bar (only visible inside active Plan mode) */}
      {activePlanContext && !showAudio && autoScrollLevel === 0 && (
        <div
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 lg:left-[calc(50%+140px)] z-40 flex items-center gap-2 px-3.5 py-2 rounded-full border shadow-xl backdrop-blur-md text-xs font-semibold max-w-[94vw] modal-sheet"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-primary)',
            borderColor: 'var(--accent)',
          }}
        >
          <BookMarked className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
          <span className="truncate max-w-[38vw] sm:max-w-xs">
            {isMl ? activePlanContext.plan.titleMl : activePlanContext.plan.titleEn} · Day {activePlanContext.dayObj.day}
          </span>
          <button
            onClick={() => {
              navigator.vibrate?.(12);
              const { plan, dayObj, nextTarget } = activePlanContext;
              markPlanChapter(plan.id, dayObj.day, bookId, chapterNum, true);
              if (nextTarget) {
                setActivePlanSession({ planId: plan.id, day: nextTarget.day });
                navigateTo(nextTarget.bookId, nextTarget.chapter);
              } else {
                setActivePlanSession(null);
              }
            }}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full text-white shrink-0 transition hover:opacity-90"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Check className="w-3 h-3" />
            {activePlanContext.nextTarget
              ? isMl
                ? 'പൂർത്തിയാക്കി · അടുത്തത്'
                : 'Done & Next'
              : isMl
                ? 'പൂർത്തിയായി'
                : 'Finish'}
          </button>
          <button
            onClick={() => setActivePlanSession(null)}
            className="p-1 rounded-full hover:opacity-75 shrink-0"
            style={{ color: 'var(--text-muted)' }}
            title="Exit Plan Guided Bar"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Back-to-Top Button when scrolled down */}
      {scrolledDown && autoScrollLevel === 0 && !showAudio && !returnOrigin && !activePlanContext && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 p-3 rounded-full border shadow-lg transition hover:opacity-90"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--accent)',
            borderColor: 'var(--border-subtle)',
          }}
          title="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {returnOrigin && !showAudio && (
        <button
          onClick={() => {
            const origin = returnOrigin;
            setReturnOrigin(null);
            navigateTo(origin.bookId, origin.chapter, origin.verse, false);
          }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white shadow-lg transition hover:opacity-90"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          Back to {returnOrigin.label}
        </button>
      )}

      {copiedToast && (
        <div
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full text-xs font-medium text-white shadow-lg"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          Verse & deep link copied
        </div>
      )}

      {noteModalVerse && (
        <div
          onClick={() => setNoteModalVerse(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-3 sm:p-4 modal-backdrop"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border p-4 sm:p-5 space-y-4 shadow-2xl modal-sheet"
            style={{
              backgroundColor: isBlush ? '#FFFBF6' : isMatcha ? '#F3F6EF' : isOxford ? '#0D1524' : 'var(--bg-canvas)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <h3
                className={`font-semibold text-sm ${
                  isBlush && !isMl
                    ? 'blush-heading-en text-2xl'
                    : isMatcha && !isMl
                      ? 'matcha-heading-en text-lg'
                      : isOxford && !isMl
                        ? 'oxford-heading-en text-xl'
                        : ''
                }`}
              >
                {isBlush ? 'My Little Reflection' : isMatcha ? 'Botanical Margin Note' : isOxford ? 'Codex Margin Note' : 'Note'} · {isMl ? currentMeta?.mlName : currentMeta?.enName} {chapterNum}:{noteModalVerse.v}
              </h3>
              <button onClick={() => setNoteModalVerse(null)} className="p-1 rounded-full">
                <X className="w-4 h-4" />
              </button>
            </div>
            <textarea
              rows={4}
              value={editingNote}
              onChange={(e) => setEditingNote(e.target.value)}
              placeholder="Write your reflection or prayer..."
              className={`w-full p-3.5 rounded-2xl border outline-none resize-none ${
                isBlush && !isMl
                  ? 'blush-handwriting-en text-xl leading-snug'
                  : (isMatcha || isOxford) && !isMl
                    ? 'font-en-serif italic text-base leading-relaxed'
                    : 'text-sm'
              }`}
              style={{
                backgroundColor: isBlush ? '#FFF6D6' : isMatcha ? '#F6F4E8' : isOxford ? '#162238' : 'var(--bg-surface)',
                borderColor: isBlush
                  ? 'rgba(234, 179, 8, 0.36)'
                  : isMatcha
                    ? 'rgba(62, 107, 76, 0.25)'
                    : isOxford
                      ? 'rgba(197, 160, 89, 0.28)'
                      : 'var(--border-subtle)',
                color: isBlush ? '#4D3B16' : isMatcha ? '#2B3A2E' : isOxford ? '#F1EFEA' : 'var(--text-primary)',
              }}
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setNoteModalVerse(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium"
                style={{ backgroundColor: 'var(--bg-surface)' }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  saveNote(bookId, chapterNum, noteModalVerse.v, editingNote);
                  setNoteModalVerse(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-medium text-white"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {showAudio && currentChapter && currentMeta && (
        <AudioPlayerBar
          bookId={bookId}
          bookTitle={isMl ? currentMeta.mlAbbr : currentMeta.enName}
          chapter={chapterNum}
          mode={settings.mode}
          theme={settings.theme}
          artwork={characterArt.image}
          books={books}
          getBook={getBook}
          verses={currentChapter.verses}
          activeVerse={audioActiveVerse}
          autoPlaySignal={autoPlaySignal}
          narratorMl={settings.narratorMl}
          narratorEn={settings.narratorEn}
          onNarratorChange={(lang, voiceId) =>
            setSettings({
              ...settings,
              ...(lang === 'ml' ? { narratorMl: voiceId } : { narratorEn: voiceId }),
            })
          }
          onActiveVerseChange={setAudioActiveVerse}
          onRecordResume={(vNum) => recordAudioResume(bookId, chapterNum, vNum, settings.mode)}
          onNavigateChapter={(bId, ch) => navigateTo(bId, ch)}
          onCommuteModeChange={setCommuteOpen}
          onClose={() => setShowAudio(false)}
        />
      )}

      {showPicker && (
        <BookPickerModal
          books={books}
          mode={settings.mode}
          currentBookId={bookId}
          currentChapter={chapterNum}
          history={history}
          onSelect={(b, c) => navigateTo(b, c)}
          onClose={() => setShowPicker(false)}
        />
      )}

      {showSearch && (
        <SearchModal
          books={books}
          mode={settings.mode}
          getBook={getBook}
          onJump={(b, c, v) => navigateTo(b, c, v)}
          onClose={() => setShowSearch(false)}
        />
      )}

      {showSettings && (
        <SettingsModal
          settings={settings}
          onChange={setSettings}
          onClose={() => setShowSettings(false)}
        />
      )}

      {showStudy && (
        <StudyDrawer
          theme={settings.theme}
          books={books}
          bookmarks={bookmarks}
          notes={notes}
          highlights={highlights}
          phraseHighlights={phraseHighlights}
          streakCount={streak.count}
          offlineStatus={offlineStatus}
          onJump={(b, c, v) => navigateTo(b, c, v)}
          onRemoveBookmark={(b) => toggleBookmark(b.bookId, b.chapter, b.verse, b.label)}
          onDeleteNote={(n) => saveNote(n.bookId, n.chapter, n.verse, '')}
          onRemoveHighlight={(key) => setHighlight(key, null)}
          onRemovePhraseHighlight={removePhraseHighlight}
          onDownloadOffline={downloadAllForOffline}
          onExportBackup={exportStudyData}
          onImportBackup={importStudyData}
          onClose={() => setShowStudy(false)}
        />
      )}

      {showSituations && (
        <SituationsModal
          mode={settings.mode}
          theme={settings.theme}
          getBook={getBook}
          onJump={(b, c, v) => navigateTo(b, c, v)}
          onClose={() => setShowSituations(false)}
        />
      )}

      {showPrayers && (
        <PrayersModal
          mode={settings.mode}
          theme={settings.theme}
          narratorMl={settings.narratorMl}
          narratorEn={settings.narratorEn}
          onClose={() => setShowPrayers(false)}
        />
      )}

      {showPlans && (
        <PlansModal
          books={books}
          mode={settings.mode}
          theme={settings.theme}
          currentBookId={bookId}
          currentChapter={chapterNum}
          getBook={getBook}
          planProgress={planProgress}
          bookJourney={bookJourney}
          onStartBookJourney={startBookJourney}
          onJumpToChapter={(bId, ch) => navigateTo(bId, ch)}
          onSetActivePlan={setActivePlan}
          onTogglePlanChapter={markPlanChapter}
          onOpenPlanChapter={(planId, day, bId, ch, autoListen) => {
            setActivePlan(planId);
            setActivePlanSession({ planId, day });
            navigateTo(bId, ch);
            setShowPlans(false);
            if (autoListen) {
              setAudioActiveVerse(null);
              setShowAudio(true);
              setAutoPlaySignal((s) => s + 1);
            }
          }}
          masteredIds={masteredMemoryIds}
          onToggleMastered={toggleMasteredMemory}
          onClose={() => setShowPlans(false)}
        />
      )}

      {showReminder && (
        <ReminderModal
          reminder={reminder}
          mode={settings.mode}
          theme={settings.theme}
          books={books}
          currentBookId={bookId}
          currentChapter={chapterNum}
          planProgress={planProgress}
          bookJourney={bookJourney}
          morningPreview={morningNotificationPreview}
          eveningPreview={eveningNotificationPreview}
          onChange={setReminder}
          onStartBookJourney={startBookJourney}
          onClearBookJourney={clearBookJourney}
          onSendJourneyNow={sendJourneyNotification}
          onSendDailyNow={sendDailyNotification}
          onClose={() => setShowReminder(false)}
        />
      )}

      {cardVerse && currentMeta && (
        <VerseCardModal
          bookId={bookId}
          bookEn={currentMeta.enName}
          bookMl={currentMeta.mlName}
          chapter={chapterNum}
          defaultMode={settings.mode}
          characterImage={characterArt.image}
          verseNum={cardVerse.v}
          mlText={
            bookData?.mlChapters
              .find((c) => c.chapter === chapterNum)
              ?.verses.find((x) => x.v === cardVerse.v)?.text ?? cardVerse.text
          }
          enText={
            bookData?.enChapters
              .find((c) => c.chapter === chapterNum)
              ?.verses.find((x) => x.v === cardVerse.v)?.text ?? cardVerse.text
          }
          onClose={() => setCardVerse(null)}
        />
      )}

      {prayerMode && currentChapter && currentMeta && (
        <PrayerModeOverlay
          bookMl={currentMeta.mlName}
          bookEn={currentMeta.enName}
          chapter={chapterNum}
          mode={settings.mode}
          theme={settings.theme}
          verses={currentChapter.verses}
          onClose={() => setPrayerMode(false)}
        />
      )}
    </div>
  );
}

export default App;
