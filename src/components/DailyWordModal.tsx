import { BookOpen, CheckCircle2, HeartHandshake, RefreshCw, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { getTodaysGoodDeed, PROMISE_BOX_VERSES } from '../data/dailyDeeds';
import type { BookData, BookMeta, ReadingMode, ThemeId } from '../types';
import type { DailyVerseResolved } from '../utils/notificationEngine';
import { BlushPeaceDoveSvg, BlushSprigDividerSvg } from './BlushJournalSvgs';
import { MatchaBranchDividerSvg, MatchaOliveMorningSvg } from './MatchaSageSvgs';

interface DailyWordModalProps {
  mode: ReadingMode;
  theme?: ThemeId;
  books: BookMeta[];
  getBook: (id: number) => Promise<BookData>;
  dailyVerse: DailyVerseResolved | null;
  initialTab?: 'daily' | 'promise';
  onOpenBible: (bookId: number, chapter: number, verse: number) => void;
  onClose: () => void;
}

interface DrawnWord {
  bookId: number;
  chapter: number;
  verse: number;
  theme: string;
  en: string;
  ml: string;
  bookEn: string;
  bookMl: string;
}

const DEED_DONE_KEY = 'poc_bible_good_deed_done_date';

export function DailyWordModal({
  mode,
  theme = 'paper',
  books,
  getBook,
  dailyVerse,
  initialTab = 'daily',
  onOpenBible,
  onClose,
}: DailyWordModalProps) {
  const [tab, setTab] = useState<'daily' | 'promise'>(initialTab);
  const [deedDone, setDeedDone] = useState(() => {
    try {
      const today = new Date().toISOString().slice(0, 10);
      return localStorage.getItem(DEED_DONE_KEY) === today;
    } catch {
      return false;
    }
  });
  const [praying, setPraying] = useState(false);
  const [drawnWord, setDrawnWord] = useState<DrawnWord | null>(null);

  const isMl = mode === 'ml';
  const isBlush = theme === 'blush';
  const isMatcha = theme === 'matcha';
  const goodDeed = getTodaysGoodDeed();

  const toggleDeedDone = () => {
    const next = !deedDone;
    setDeedDone(next);
    try {
      const today = new Date().toISOString().slice(0, 10);
      if (next) localStorage.setItem(DEED_DONE_KEY, today);
      else localStorage.removeItem(DEED_DONE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const drawPromiseWord = useCallback(async () => {
    setPraying(true);
    setDrawnWord(null);
    navigator.vibrate?.(12);

    // Pick a random promise verse (different from current drawn one if possible)
    const pool = PROMISE_BOX_VERSES;
    const pick = pool[Math.floor(Math.random() * pool.length)];

    const [bookData] = await Promise.all([
      getBook(pick.bookId).catch(() => null),
      new Promise<void>((r) => window.setTimeout(r, 700)),
    ]);

    const meta = books.find((b) => b.id === pick.bookId);
    const enText =
      bookData?.enChapters
        .find((c) => c.chapter === pick.chapter)
        ?.verses.find((v) => v.v === pick.verse)?.text ?? '';
    const mlText =
      bookData?.mlChapters
        .find((c) => c.chapter === pick.chapter)
        ?.verses.find((v) => v.v === pick.verse)?.text ?? '';

    setDrawnWord({
      bookId: pick.bookId,
      chapter: pick.chapter,
      verse: pick.verse,
      theme: pick.theme,
      en: enText,
      ml: mlText,
      bookEn: meta?.enName ?? bookData?.enName ?? '',
      bookMl: meta?.mlName ?? bookData?.mlName ?? '',
    });
    setPraying(false);
  }, [books, getBook]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-md p-4 modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-md rounded-3xl border overflow-hidden shadow-2xl modal-sheet relative ${
          isBlush ? 'blush-dot-surface' : isMatcha ? 'matcha-linen-surface' : ''
        }`}
        style={{
          backgroundColor: isBlush ? '#FFFBF6' : isMatcha ? '#F3F6EF' : 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Top Close & Mode Toggle */}
        <div
          className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setTab('daily')}
              className="px-3 py-1 rounded-full text-xs font-semibold transition"
              style={{
                backgroundColor: tab === 'daily' ? 'var(--accent)' : 'var(--bg-surface)',
                color: tab === 'daily' ? '#FFFFFF' : 'var(--text-secondary)',
              }}
            >
              {isMl ? 'ഇന്നത്തെ വചനം' : "Today's Word"}
            </button>
            <button
              onClick={() => setTab('promise')}
              className="px-3 py-1 rounded-full text-xs font-semibold transition"
              style={{
                backgroundColor: tab === 'promise' ? 'var(--accent)' : 'var(--bg-surface)',
                color: tab === 'promise' ? '#FFFFFF' : 'var(--text-secondary)',
              }}
            >
              {isMl ? 'വചനപ്പെട്ടി' : 'Pray & Draw'}
            </button>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:opacity-80"
            aria-label="Close daily word"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 max-h-[82dvh] overflow-y-auto">
          {tab === 'daily' ? (
            <>
              {/* Word of the Day Hero */}
              <div className="text-center space-y-2.5">
                <div className="flex justify-center">
                  {isBlush ? (
                    <BlushPeaceDoveSvg className="w-12 h-8" />
                  ) : isMatcha ? (
                    <MatchaOliveMorningSvg className="w-12 h-8" />
                  ) : (
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      <Sparkles className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <div
                  className="text-[11px] font-semibold uppercase tracking-widest"
                  style={{ color: 'var(--accent)' }}
                >
                  {dailyVerse?.theme || "Today's Word"}
                </div>

                {dailyVerse && (
                  <div
                    className="p-4 rounded-2xl border text-left space-y-2"
                    style={{
                      backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : 'var(--bg-elevated)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <p
                      className={`${
                        isMl
                          ? 'font-ml-noto text-base leading-relaxed'
                          : 'font-en-serif text-base sm:text-lg leading-relaxed italic'
                      }`}
                    >
                      {isMl ? dailyVerse.ml : `“${dailyVerse.en}”`}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span
                        className="text-xs font-semibold"
                        style={{ color: 'var(--accent)' }}
                      >
                        {isMl ? dailyVerse.bookMl : dailyVerse.bookEn} {dailyVerse.chapter}:
                        {dailyVerse.verse}
                      </span>
                      <button
                        onClick={() => {
                          onOpenBible(dailyVerse.bookId, dailyVerse.chapter, dailyVerse.verse);
                          onClose();
                        }}
                        className="text-xs font-semibold inline-flex items-center gap-1 hover:underline"
                        style={{ color: 'var(--accent)' }}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        {isMl ? 'വായിക്കുക' : 'Read Chapter'}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {isBlush && (
                <div className="flex justify-center">
                  <BlushSprigDividerSvg className="w-32 h-4" />
                </div>
              )}
              {isMatcha && (
                <div className="flex justify-center">
                  <MatchaBranchDividerSvg className="w-36 h-4" />
                </div>
              )}

              {/* Today's Good Deed */}
              <div
                className="p-4 rounded-2xl border space-y-2.5"
                style={{
                  backgroundColor: isBlush ? '#FFF0F3' : isMatcha ? '#E7EFE2' : 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider"
                    style={{ color: 'var(--accent)' }}
                  >
                    <HeartHandshake className="w-3.5 h-3.5" />
                    {isMl ? 'ഇന്നത്തെ സൽപ്രവൃത്തി' : "Today's Good Deed"}
                  </span>
                  <button
                    onClick={toggleDeedDone}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition"
                    style={{
                      backgroundColor: deedDone ? 'var(--accent)' : 'var(--bg-elevated)',
                      color: deedDone ? '#FFFFFF' : 'var(--text-secondary)',
                      borderColor: deedDone ? 'var(--accent)' : 'var(--border-subtle)',
                    }}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {deedDone ? (isMl ? 'ചെയ്തു' : 'Done') : (isMl ? 'ചെയ്യാം' : 'Mark Done')}
                  </button>
                </div>
                <p className={`${isMl ? 'font-ml-noto' : ''} text-xs sm:text-sm leading-relaxed`}>
                  {isMl ? goodDeed.ml : goodDeed.en}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <button
                  onClick={() => {
                    setTab('promise');
                    void drawPromiseWord();
                  }}
                  className="flex-1 py-3 px-4 rounded-2xl text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <Sparkles className="w-4 h-4" />
                  {isMl ? 'പ്രാർത്ഥിച്ച് വചനം എടുക്കുക' : 'Pray & Draw a Random Word'}
                </button>
                <button
                  onClick={onClose}
                  className="py-3 px-4 rounded-2xl border text-xs sm:text-sm font-semibold transition hover:opacity-85"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  {isMl ? 'ബൈബിളിലേക്ക്' : 'Open Bible'}
                </button>
              </div>
            </>
          ) : (
            /* Pray & Take a Random Word (Promise Box / Open Bible in Prayer) */
            <div className="text-center space-y-4 py-1">
              <div className="space-y-1">
                <div
                  className="text-[11px] font-bold uppercase tracking-widest"
                  style={{ color: 'var(--accent)' }}
                >
                  {isMl ? 'പ്രാർത്ഥനയോടെ ഒരു വചനം' : 'Open the Bible in Prayer'}
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {isMl
                    ? 'മനസ്സിൽ ചെറിയൊരു പ്രാർത്ഥന ചൊല്ലി, ഇന്നത്തേക്കുള്ള ദൈവവചനം സ്വീകരിക്കാൻ താഴെ അമർത്തുക.'
                    : 'Pause, say a quiet prayer in your heart, and tap below to receive a verse for today.'}
                </p>
              </div>

              {praying ? (
                <div
                  className="p-8 rounded-2xl border flex flex-col items-center justify-center gap-3 animate-pulse"
                  style={{
                    backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : 'var(--bg-elevated)',
                    borderColor: 'var(--accent)',
                  }}
                >
                  <Sparkles className="w-7 h-7 animate-spin" style={{ color: 'var(--accent)' }} />
                  <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {isMl ? 'പ്രാർത്ഥിക്കുന്നു...' : 'Opening Scripture in prayer...'}
                  </p>
                </div>
              ) : drawnWord ? (
                <div
                  className="p-4 sm:p-5 rounded-2xl border text-left space-y-3 modal-sheet"
                  style={{
                    backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : 'var(--bg-elevated)',
                    borderColor: 'var(--accent)',
                  }}
                >
                  <div className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
                    {drawnWord.theme}
                  </div>
                  <p
                    className={`${
                      isMl
                        ? 'font-ml-noto text-base leading-relaxed'
                        : 'font-en-serif text-base sm:text-lg leading-relaxed italic'
                    }`}
                  >
                    {isMl ? drawnWord.ml : `“${drawnWord.en}”`}
                  </p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                      {isMl ? drawnWord.bookMl : drawnWord.bookEn} {drawnWord.chapter}:
                      {drawnWord.verse}
                    </span>
                    <button
                      onClick={() => {
                        onOpenBible(drawnWord.bookId, drawnWord.chapter, drawnWord.verse);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-xl text-white text-xs font-semibold inline-flex items-center gap-1.5"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      {isMl ? 'ബൈബിളിൽ തുറക്കുക' : 'Open in Bible'}
                    </button>
                  </div>
                </div>
              ) : null}

              <button
                onClick={() => void drawPromiseWord()}
                disabled={praying}
                className="w-full py-3.5 px-4 rounded-2xl text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition hover:opacity-90 disabled:opacity-60"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <RefreshCw className={`w-4 h-4 ${praying ? 'animate-spin' : ''}`} />
                {drawnWord
                  ? isMl
                    ? 'മറ്റൊരു വചനം എടുക്കുക'
                    : 'Pray & Draw Another Word'
                  : isMl
                    ? 'പ്രാർത്ഥിച്ച് ബൈബിൾ തുറക്കുക'
                    : 'Pray & Take the Word'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
