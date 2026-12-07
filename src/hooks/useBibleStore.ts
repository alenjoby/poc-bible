import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  AudioResumeState,
  BookData,
  BookJourney,
  BookMeta,
  BookmarkItem,
  DailyReminderSettings,
  HighlightColor,
  HistoryEntry,
  NoteItem,
  PhraseHighlight,
  PlanProgressState,
  ReaderSettings,
  ReadingMode,
} from '../types';

const STORAGE_KEYS = {
  settings: 'poc_bible_settings_v1',
  highlights: 'poc_bible_highlights_v1',
  phraseHighlights: 'poc_bible_phrase_highlights_v1',
  notes: 'poc_bible_notes_v1',
  bookmarks: 'poc_bible_bookmarks_v1',
  history: 'poc_bible_history_v1',
  lastPos: 'poc_bible_last_pos_v1',
  streak: 'poc_bible_streak_v1',
  audioResume: 'poc_bible_audio_resume_v1',
  offlineDone: 'poc_bible_offline_73_done_v2',
  reminder: 'poc_bible_reminder_v1',
  masteredMemory: 'poc_bible_mastered_memory_v1',
  planProgress: 'poc_bible_plan_state_v1',
  bookJourney: 'poc_bible_book_journey_v1',
};

function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const DEFAULT_SETTINGS: ReaderSettings = {
  theme: 'paper',
  mode: 'ml',
  mlFont: 'noto',
  fontSize: 18,
  lineHeight: 1.75,
  showSectionTitles: true,
  showArt: true,
  narratorMl: 'ml-IN-SobhanaNeural',
  narratorEn: 'en-US-AriaNeural',
};

const DEFAULT_REMINDER: DailyReminderSettings = {
  enabled: false,
  time: '07:00',
  eveningNudgeEnabled: true,
  eveningTime: '20:30',
  planRemindersEnabled: true,
  dailyVerseEnabled: true,
  lastNotifiedDate: '',
  lastEveningNudgeDate: '',
  lastReadActivityDate: '',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function useBibleStore() {
  const [books, setBooks] = useState<BookMeta[]>([]);
  const [loadingManifest, setLoadingManifest] = useState(true);
  const bookCacheRef = useRef<Map<number, BookData>>(new Map());

  const [settings, setSettings] = useState<ReaderSettings>(() => {
    const loaded = loadJson(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
    const validTheme = (loaded.theme as string) === 'oxford' ? 'paper' : loaded.theme;
    return {
      ...DEFAULT_SETTINGS,
      ...loaded,
      theme: validTheme,
      mode: loaded.mode === 'en' ? 'en' : 'ml',
    };
  });
  const [highlights, setHighlights] = useState<Record<string, HighlightColor>>(() =>
    loadJson(STORAGE_KEYS.highlights, {})
  );
  const [phraseHighlights, setPhraseHighlights] = useState<PhraseHighlight[]>(() =>
    loadJson(STORAGE_KEYS.phraseHighlights, [])
  );
  const [notes, setNotes] = useState<Record<string, NoteItem>>(() =>
    loadJson(STORAGE_KEYS.notes, {})
  );
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>(() =>
    loadJson(STORAGE_KEYS.bookmarks, [])
  );
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    loadJson(STORAGE_KEYS.history, [])
  );
  const [lastPos, setLastPos] = useState<{ bookId: number; chapter: number }>(() =>
    loadJson(STORAGE_KEYS.lastPos, { bookId: 50, chapter: 1 })
  );
  const [audioResume, setAudioResume] = useState<AudioResumeState | null>(() =>
    loadJson(STORAGE_KEYS.audioResume, null)
  );
  const [streak, setStreak] = useState<{ count: number; lastDate: string; graceUsedDate?: string; graceSaved?: boolean }>(() =>
    loadJson(STORAGE_KEYS.streak, { count: 1, lastDate: getLocalDateKey() })
  );
  const [reminder, setReminder] = useState<DailyReminderSettings>(() => {
    const loaded = loadJson(STORAGE_KEYS.reminder, DEFAULT_REMINDER);
    return { ...DEFAULT_REMINDER, ...loaded };
  });
  const [masteredMemoryIds, setMasteredMemoryIds] = useState<string[]>(() =>
    loadJson(STORAGE_KEYS.masteredMemory, [])
  );
  const [planProgress, setPlanProgress] = useState<PlanProgressState>(() =>
    loadJson(STORAGE_KEYS.planProgress, { activePlanId: null, completedChapters: {} })
  );
  const [bookJourney, setBookJourney] = useState<BookJourney | null>(() =>
    loadJson(STORAGE_KEYS.bookJourney, null)
  );
  const [offlineStatus, setOfflineStatus] = useState<{
    done: number;
    total: number;
    complete: boolean;
  }>(() => ({
    done: localStorage.getItem(STORAGE_KEYS.offlineDone) === '1' ? 73 : 0,
    total: 73,
    complete: localStorage.getItem(STORAGE_KEYS.offlineDone) === '1',
  }));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    const themeColors: Record<string, string> = {
      paper: '#FAF7F2',
      sepia: '#F4ECD8',
      slate: '#141619',
      amoled: '#060607',
      blush: '#FFFBF6',
      matcha: '#F3F6EF',
    };
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', themeColors[settings.theme] ?? '#8B2635');
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.highlights, JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.phraseHighlights, JSON.stringify(phraseHighlights));
  }, [phraseHighlights]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.lastPos, JSON.stringify(lastPos));
  }, [lastPos]);

  useEffect(() => {
    if (audioResume) {
      localStorage.setItem(STORAGE_KEYS.audioResume, JSON.stringify(audioResume));
    } else {
      localStorage.removeItem(STORAGE_KEYS.audioResume);
    }
  }, [audioResume]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reminder, JSON.stringify(reminder));
  }, [reminder]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.masteredMemory, JSON.stringify(masteredMemoryIds));
  }, [masteredMemoryIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.planProgress, JSON.stringify(planProgress));
  }, [planProgress]);

  useEffect(() => {
    if (bookJourney) {
      localStorage.setItem(STORAGE_KEYS.bookJourney, JSON.stringify(bookJourney));
    } else {
      localStorage.removeItem(STORAGE_KEYS.bookJourney);
    }
  }, [bookJourney]);

  // Update daily reading streak (with automatic 1-day Grace Day protection!)
  useEffect(() => {
    const today = getLocalDateKey();
    if (streak.lastDate === today) return;
    const yesterday = getLocalDateKey(new Date(Date.now() - 86400000));
    const twoDaysAgo = getLocalDateKey(new Date(Date.now() - 2 * 86400000));

    let nextCount = 1;
    let nextGraceUsed = streak.graceUsedDate;
    let graceSaved = false;

    if (streak.lastDate === yesterday) {
      nextCount = streak.count + 1;
    } else if (streak.lastDate === twoDaysAgo && streak.graceUsedDate !== yesterday) {
      nextCount = streak.count + 1;
      nextGraceUsed = yesterday;
      graceSaved = true;
    }

    const next = {
      count: nextCount,
      lastDate: today,
      graceUsedDate: nextGraceUsed,
      graceSaved,
    };
    setStreak(next);
    localStorage.setItem(STORAGE_KEYS.streak, JSON.stringify(next));
  }, [streak]);

  // Load 73-book manifest
  useEffect(() => {
    fetch('/data/books.json')
      .then((r) => r.json())
      .then((data: BookMeta[]) => {
        setBooks(data);
        setLoadingManifest(false);
      })
      .catch(() => setLoadingManifest(false));
  }, []);

  const getBook = useCallback(async (bookId: number): Promise<BookData> => {
    const cached = bookCacheRef.current.get(bookId);
    if (cached) return cached;
    const res = await fetch(`/data/books/${bookId}.json`);
    if (!res.ok) throw new Error(`Failed to load book ${bookId}`);
    const data = (await res.json()) as BookData;
    bookCacheRef.current.set(bookId, data);
    return data;
  }, []);

  const downloadAllForOffline = useCallback(
    async (onProgress?: (done: number, total: number) => void) => {
      const total = books.length || 73;
      let done = 0;
      const batchSize = 4;
      for (let i = 1; i <= total; i += batchSize) {
        const batch = [];
        for (let id = i; id < i + batchSize && id <= total; id++) {
          batch.push(
            getBook(id)
              .catch(() => null)
              .finally(() => {
                done++;
                setOfflineStatus({ done, total, complete: done >= total });
                onProgress?.(done, total);
              })
          );
        }
        await Promise.all(batch);
      }
      localStorage.setItem(STORAGE_KEYS.offlineDone, '1');
      setOfflineStatus({ done: total, total, complete: true });
    },
    [books.length, getBook]
  );

  // Silent background auto-download on first open/install so everything works offline automatically
  useEffect(() => {
    if (books.length === 0) return;
    if (localStorage.getItem(STORAGE_KEYS.offlineDone) === '1') return;
    const timer = window.setTimeout(() => {
      void downloadAllForOffline();
    }, 2500);
    return () => window.clearTimeout(timer);
  }, [books.length, downloadAllForOffline]);

  const recordPosition = useCallback(
    (bookId: number, chapter: number) => {
      const today = getLocalDateKey();
      setLastPos({ bookId, chapter });
      setReminder((prev) =>
        prev.lastReadActivityDate === today ? prev : { ...prev, lastReadActivityDate: today }
      );
      setHistory((prev) => {
        const filtered = prev.filter((h) => !(h.bookId === bookId && h.chapter === chapter));
        return [{ bookId, chapter, timestamp: Date.now() }, ...filtered].slice(0, 20);
      });

      const meta = books.find((b) => b.id === bookId);
      const totalCh = meta ? (settings.mode === 'ml' ? meta.chaptersMl : meta.chaptersEn) : 1;

      setBookJourney((prev) => {
        // Update progress if this book matches active BookJourney
        if (prev && prev.bookId === bookId) {
          const readSet = new Set(prev.chaptersRead);
          readSet.add(chapter);
          const chaptersRead = Array.from(readSet).sort((a, b) => a - b);
          return {
            ...prev,
            currentChapter: chapter,
            chaptersRead,
            completed: chaptersRead.length >= totalCh,
            updatedAt: Date.now(),
          };
        }
        // If no BookJourney exists yet and user is actively reading 2+ sequential chapters of a multi-chapter book
        if (!prev && !planProgress.activePlanId && totalCh > 1 && lastPos.bookId === bookId && lastPos.chapter !== chapter) {
          const chaptersRead = Array.from(new Set([lastPos.chapter, chapter])).sort((a, b) => a - b);
          return {
            bookId,
            startedAt: today,
            currentChapter: chapter,
            chaptersRead,
            completed: chaptersRead.length >= totalCh,
            updatedAt: Date.now(),
          };
        }
        return prev;
      });
    },
    [books, settings.mode, planProgress.activePlanId, lastPos.bookId, lastPos.chapter]
  );

  const recordAudioResume = useCallback(
    (bookId: number, chapter: number, verse: number, mode: ReadingMode) => {
      setAudioResume({ bookId, chapter, verse, mode, updatedAt: Date.now() });
    },
    []
  );

  const setHighlight = useCallback((key: string, color: HighlightColor | null) => {
    setHighlights((prev) => {
      const next = { ...prev };
      if (color === null) delete next[key];
      else next[key] = color;
      return next;
    });
  }, []);

  const addPhraseHighlight = useCallback(
    (
      bookId: number,
      chapter: number,
      verse: number,
      phrase: string,
      color: HighlightColor,
      lang: ReadingMode
    ) => {
      const clean = phrase.trim();
      if (!clean) return;
      const key = `${bookId}:${chapter}:${verse}`;
      const id = `${key}:${Date.now()}`;
      setPhraseHighlights((prev) => [
        { id, key, bookId, chapter, verse, phrase: clean, color, lang, createdAt: Date.now() },
        ...prev.filter((p) => !(p.key === key && p.phrase === clean)),
      ]);
    },
    []
  );

  const removePhraseHighlight = useCallback((id: string) => {
    setPhraseHighlights((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updatePhraseHighlightColor = useCallback((id: string, color: HighlightColor) => {
    setPhraseHighlights((prev) =>
      prev.map((p) => (p.id === id ? { ...p, color } : p))
    );
  }, []);

  const saveNote = useCallback(
    (bookId: number, chapter: number, verse: number, text: string) => {
      const key = `${bookId}:${chapter}:${verse}`;
      setNotes((prev) => {
        const next = { ...prev };
        if (!text.trim()) delete next[key];
        else next[key] = { key, bookId, chapter, verse, text: text.trim(), updatedAt: Date.now() };
        return next;
      });
    },
    []
  );

  const toggleBookmark = useCallback(
    (bookId: number, chapter: number, verse: number, label: string) => {
      const key = `${bookId}:${chapter}:${verse}`;
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.key === key);
        if (exists) return prev.filter((b) => b.key !== key);
        return [{ key, bookId, chapter, verse, label, createdAt: Date.now() }, ...prev];
      });
    },
    []
  );

  const toggleMasteredMemory = useCallback((id: string) => {
    setMasteredMemoryIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const setActivePlan = useCallback((planId: string | null) => {
    setPlanProgress((prev) => ({ ...prev, activePlanId: planId }));
  }, []);

  const markPlanChapter = useCallback(
    (planId: string, day: number, bookId: number, chapter: number, done = true) => {
      const k = `${planId}:${day}:${bookId}:${chapter}`;
      if (done) {
        const today = getLocalDateKey();
        setReminder((prev) =>
          prev.lastReadActivityDate === today ? prev : { ...prev, lastReadActivityDate: today }
        );
      }
      setPlanProgress((prev) => {
        const next = { ...prev.completedChapters };
        if (done) next[k] = true;
        else delete next[k];
        return { ...prev, activePlanId: prev.activePlanId ?? planId, completedChapters: next };
      });
    },
    []
  );

  const startBookJourney = useCallback(
    (bookId: number, startChapter = 1) => {
      const today = getLocalDateKey();
      const meta = books.find((b) => b.id === bookId);
      const totalCh = meta ? (settings.mode === 'ml' ? meta.chaptersMl : meta.chaptersEn) : 1;
      const chaptersRead = startChapter > 0 ? [startChapter] : [];
      setBookJourney({
        bookId,
        startedAt: today,
        currentChapter: startChapter,
        chaptersRead,
        completed: chaptersRead.length >= totalCh,
        updatedAt: Date.now(),
      });
    },
    [books, settings.mode]
  );

  const clearBookJourney = useCallback(() => {
    setBookJourney(null);
  }, []);

  const exportStudyData = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      highlights,
      phraseHighlights,
      notes,
      bookmarks,
      masteredMemoryIds,
      planProgress,
      bookJourney,
      settings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `poc-bible-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [highlights, phraseHighlights, notes, bookmarks, masteredMemoryIds, planProgress, settings]);

  const importStudyData = useCallback((rawText: string): boolean => {
    try {
      const data = JSON.parse(rawText);
      if (data.highlights && typeof data.highlights === 'object') {
        setHighlights((prev) => ({ ...prev, ...data.highlights }));
      }
      if (Array.isArray(data.phraseHighlights)) {
        setPhraseHighlights((prev) => {
          const seen = new Set(prev.map((p) => p.id));
          return [...prev, ...data.phraseHighlights.filter((p: PhraseHighlight) => !seen.has(p.id))];
        });
      }
      if (data.notes && typeof data.notes === 'object') {
        setNotes((prev) => ({ ...prev, ...data.notes }));
      }
      if (Array.isArray(data.bookmarks)) {
        setBookmarks((prev) => {
          const seen = new Set(prev.map((b) => b.key));
          return [...prev, ...data.bookmarks.filter((b: BookmarkItem) => !seen.has(b.key))];
        });
      }
      if (Array.isArray(data.masteredMemoryIds)) {
        setMasteredMemoryIds((prev) => Array.from(new Set([...prev, ...data.masteredMemoryIds])));
      }
      if (data.planProgress && typeof data.planProgress === 'object') {
        setPlanProgress((prev) => ({
          activePlanId: data.planProgress.activePlanId ?? prev.activePlanId,
          completedChapters: { ...prev.completedChapters, ...(data.planProgress.completedChapters ?? {}) },
        }));
      }
      if (data.bookJourney && typeof data.bookJourney === 'object') {
        setBookJourney(data.bookJourney as BookJourney);
      }
      return true;
    } catch {
      return false;
    }
  }, []);

  const dismissAudioResume = useCallback(() => {
    setAudioResume(null);
  }, []);

  return {
    books,
    loadingManifest,
    bookCacheRef,
    getBook,
    settings,
    setSettings,
    highlights,
    setHighlight,
    phraseHighlights,
    addPhraseHighlight,
    removePhraseHighlight,
    updatePhraseHighlightColor,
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
    planProgress,
    setActivePlan,
    markPlanChapter,
    bookJourney,
    startBookJourney,
    clearBookJourney,
    offlineStatus,
    downloadAllForOffline,
    exportStudyData,
    importStudyData,
  };
}
