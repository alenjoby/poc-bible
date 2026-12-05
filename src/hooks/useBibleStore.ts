import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  BookData,
  BookMeta,
  BookmarkItem,
  HighlightColor,
  HistoryEntry,
  NoteItem,
  ReaderSettings,
} from '../types';

const STORAGE_KEYS = {
  settings: 'poc_bible_settings_v1',
  highlights: 'poc_bible_highlights_v1',
  notes: 'poc_bible_notes_v1',
  bookmarks: 'poc_bible_bookmarks_v1',
  history: 'poc_bible_history_v1',
  lastPos: 'poc_bible_last_pos_v1',
  streak: 'poc_bible_streak_v1',
};

const DEFAULT_SETTINGS: ReaderSettings = {
  theme: 'paper',
  mode: 'ml',
  mlFont: 'noto',
  fontSize: 18,
  lineHeight: 1.75,
  showSectionTitles: true,
  narratorMl: 'ml-IN-SobhanaNeural',
  narratorEn: 'en-US-AriaNeural',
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
    return {
      ...DEFAULT_SETTINGS,
      ...loaded,
      mode: loaded.mode === 'en' ? 'en' : 'ml',
    };
  });
  const [highlights, setHighlights] = useState<Record<string, HighlightColor>>(() =>
    loadJson(STORAGE_KEYS.highlights, {})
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
    loadJson(STORAGE_KEYS.lastPos, { bookId: 50, chapter: 1 }) // Default: Gospel of John Ch 1
  );
  const [streak, setStreak] = useState<{ count: number; lastDate: string }>(() =>
    loadJson(STORAGE_KEYS.streak, { count: 1, lastDate: new Date().toISOString().slice(0, 10) })
  );

  // Sync theme attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.highlights, JSON.stringify(highlights));
  }, [highlights]);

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

  // Update daily reading streak
  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    if (streak.lastDate === today) return;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const next = {
      count: streak.lastDate === yesterday ? streak.count + 1 : 1,
      lastDate: today,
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

  const recordPosition = useCallback((bookId: number, chapter: number) => {
    setLastPos({ bookId, chapter });
    setHistory((prev) => {
      const filtered = prev.filter((h) => !(h.bookId === bookId && h.chapter === chapter));
      return [{ bookId, chapter, timestamp: Date.now() }, ...filtered].slice(0, 20);
    });
  }, []);

  const setHighlight = useCallback((key: string, color: HighlightColor | null) => {
    setHighlights((prev) => {
      const next = { ...prev };
      if (color === null) delete next[key];
      else next[key] = color;
      return next;
    });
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

  const downloadAllForOffline = useCallback(
    async (onProgress: (done: number, total: number) => void) => {
      const total = books.length || 73;
      let done = 0;
      const batchSize = 6;
      for (let i = 1; i <= total; i += batchSize) {
        const batch = [];
        for (let id = i; id < i + batchSize && id <= total; id++) {
          batch.push(
            getBook(id).finally(() => {
              done++;
              onProgress(done, total);
            })
          );
        }
        await Promise.all(batch);
      }
    },
    [books.length, getBook]
  );

  const exportStudyData = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      highlights,
      notes,
      bookmarks,
      settings,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `poc-bible-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [highlights, notes, bookmarks, settings]);

  return {
    books,
    loadingManifest,
    bookCacheRef,
    getBook,
    settings,
    setSettings,
    highlights,
    setHighlight,
    notes,
    saveNote,
    bookmarks,
    toggleBookmark,
    history,
    lastPos,
    recordPosition,
    streak,
    downloadAllForOffline,
    exportStudyData,
  };
}
