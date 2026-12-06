import { ArrowRight, BookOpen, Loader2, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { BookData, BookMeta } from '../types';
import {
  cleanMalayalamChillus,
  findMatchingBooks,
  malayalamToManglish,
  normalizePhonetic,
  parseReference,
} from '../utils/manglish';

interface SearchResult {
  bookId: number;
  enName: string;
  mlName: string;
  chapter: number;
  verse: number;
  text: string;
  secondaryText?: string;
  score: number;
}

interface SearchModalProps {
  books: BookMeta[];
  mode: 'ml' | 'en';
  getBook: (id: number) => Promise<BookData>;
  onJump: (bookId: number, chapter: number, verse?: number) => void;
  onClose: () => void;
}

export function SearchModal({ books, mode, getBook, onJump, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [manglishEnabled, setManglishEnabled] = useState(true);
  const [searching, setSearching] = useState(false);
  const [scannedBooks, setScannedBooks] = useState(0);
  const [results, setResults] = useState<SearchResult[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  const quickRef = useMemo(() => parseReference(query, books, mode), [query, books, mode]);
  const quickRefBook = useMemo(
    () => (quickRef ? books.find((b) => b.id === quickRef.bookId) : null),
    [quickRef, books]
  );
  const matchingBooks = useMemo(() => {
    if (quickRef || query.trim().length < 2) return [];
    return findMatchingBooks(query, books).slice(0, 5);
  }, [query, books, quickRef]);

  useEffect(() => {
    const q = cleanMalayalamChillus(query).trim();
    if (q.length < 3 || quickRef) {
      setResults([]);
      setSearching(false);
      setScannedBooks(0);
      return;
    }

    const timer = window.setTimeout(async () => {
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;

      setSearching(true);
      setResults([]);
      setScannedBooks(0);

      const qLower = q.toLowerCase();
      const qPhonetic = normalizePhonetic(q);
      const qWords = qPhonetic.split(' ').filter((w) => w.length >= 2);
      const isAscii = /^[\x00-\x7F]+$/.test(q);
      const isExactBookQuery = matchingBooks.some(
        (b) =>
          b.enName.toLowerCase() === qLower ||
          cleanMalayalamChillus(b.mlName).toLowerCase() === qLower
      );
      const matches: SearchResult[] = [];

      // If user typed a pure book name like "Luke", don't flood with noisy Manglish substrings
      if (isExactBookQuery && qWords.length <= 1) {
        setSearching(false);
        return;
      }

      for (let i = 0; i < books.length; i++) {
        if (ctrl.signal.aborted) return;
        const meta = books[i];
        try {
          const book = await getBook(meta.id);
          if (ctrl.signal.aborted) return;

          const primaryChs = mode === 'ml' ? book.mlChapters : book.enChapters;
          const secondaryChs = mode === 'ml' ? book.enChapters : book.mlChapters;

          for (const ch of primaryChs) {
            const secCh = secondaryChs.find((c) => c.chapter === ch.chapter);

            for (let vIdx = 0; vIdx < ch.verses.length; vIdx++) {
              const v = ch.verses[vIdx];
              const cleanPrimary = cleanMalayalamChillus(v.text);
              const secVerse = secCh?.verses.find((x) => x.v === v.v)?.text ?? '';
              let score = 0;

              if (mode === 'en') {
                const lower = v.text.toLowerCase();
                if (new RegExp(`\\b${qLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(lower)) {
                  score = 100;
                } else if (lower.includes(qLower)) {
                  score = 60;
                }
              } else {
                // Malayalam mode: check Malayalam exact, English keyword fallback, AND whole-word Manglish
                if (cleanPrimary.includes(q)) {
                  score = 100;
                } else if (isAscii && secVerse) {
                  const enLower = secVerse.toLowerCase();
                  if (new RegExp(`\\b${qLower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`).test(enLower)) {
                    score = 90;
                  } else if (enLower.includes(qLower)) {
                    score = 55;
                  }
                }

                if (score === 0 && manglishEnabled && isAscii && qPhonetic.length >= 3) {
                  const manglishText = normalizePhonetic(malayalamToManglish(cleanPrimary));
                  const words = manglishText.split(' ');
                  const exactWord = qWords.every((qw) => words.some((w) => w === qw));
                  const prefixWord = !exactWord && qWords.every((qw) => words.some((w) => w.startsWith(qw)));
                  if (exactWord) score = 85;
                  else if (prefixWord && qPhonetic.length >= 4) score = 65;
                }
              }

              if (score > 0) {
                matches.push({
                  bookId: meta.id,
                  enName: meta.enName,
                  mlName: meta.mlName,
                  chapter: ch.chapter,
                  verse: v.v,
                  text: v.text,
                  secondaryText: score >= 55 && isAscii && mode === 'ml' && !cleanPrimary.includes(q) && secVerse.toLowerCase().includes(qLower) ? secVerse : undefined,
                  score,
                });
                if (matches.length >= 80) break;
              }
            }
            if (matches.length >= 80) break;
          }

          setScannedBooks(i + 1);
          if (matches.length > 0 && (i % 6 === 0 || matches.length >= 80)) {
            setResults([...matches].sort((a, b) => b.score - a.score).slice(0, 50));
          }
          if (matches.length >= 80) break;
        } catch {
          // skip failed book
        }
      }

      if (!ctrl.signal.aborted) {
        setResults([...matches].sort((a, b) => b.score - a.score).slice(0, 50));
        setSearching(false);
      }
    }, 280);

    return () => window.clearTimeout(timer);
  }, [query, books, mode, getBook, manglishEnabled, quickRef, matchingBooks]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  return (
    <div
      onClick={onClose}
      className="modal-backdrop fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-sheet w-full sm:max-w-2xl h-[90dvh] sm:h-[82dvh] rounded-t-3xl sm:rounded-3xl border flex flex-col overflow-hidden shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Header */}
        <div className="p-4 border-b space-y-3" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            <div
              className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder='Search "Luke", "Jn 3:16", "shepherd", "ഇടയൻ", or "idayan"...'
                className="w-full bg-transparent text-sm outline-none"
                autoFocus
              />
              {query && (
                <button onClick={() => setQuery('')} className="opacity-60 hover:opacity-100">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center justify-between text-xs">
            <button
              onClick={() => setManglishEnabled((v) => !v)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition"
              style={{
                backgroundColor: manglishEnabled ? 'var(--accent-soft)' : 'transparent',
                borderColor: manglishEnabled ? 'var(--accent)' : 'var(--border-subtle)',
                color: manglishEnabled ? 'var(--accent)' : 'var(--text-secondary)',
              }}
            >
              <Sparkles className="w-3 h-3" />
              Manglish Search {manglishEnabled ? 'ON' : 'OFF'}
            </button>
            <span style={{ color: 'var(--text-muted)' }}>
              {searching
                ? `Scanning ${scannedBooks}/${books.length} books...`
                : results.length > 0
                  ? `${results.length} matches`
                  : 'Try "Luke 2", "idayan", "sneham", or "peace"'}
            </span>
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {quickRef && quickRefBook && (
            <button
              onClick={() => {
                onJump(quickRef.bookId, quickRef.chapter, quickRef.verse);
                onClose();
              }}
              className="w-full flex items-center justify-between p-4 rounded-2xl border text-left transition hover:opacity-95"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent)',
              }}
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  Quick Jump Reference
                </div>
                <div className="font-semibold text-base mt-0.5">
                  {mode === 'ml' ? quickRefBook.mlName : quickRefBook.enName} {quickRef.chapter}
                  {quickRef.verse ? `:${quickRef.verse}` : ''}
                </div>
              </div>
              <ArrowRight className="w-5 h-5" style={{ color: 'var(--accent)' }} />
            </button>
          )}

          {/* Direct Book Matches (fixes searching "Luke", "Psalms", "John", etc.) */}
          {matchingBooks.length > 0 && (
            <div className="space-y-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Matching Books
              </div>
              {matchingBooks.map((b) => (
                <button
                  key={b.id}
                  onClick={() => {
                    onJump(b.id, 1);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-3.5 rounded-2xl border text-left transition hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent)' }}
                >
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <div>
                      <div className="font-semibold text-sm">
                        {mode === 'ml' ? b.mlName : b.enName}
                      </div>
                      <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        Open Chapter 1 ({mode === 'ml' ? b.chaptersMl : b.chaptersEn} chapters)
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
                </button>
              ))}
            </div>
          )}

          {searching && results.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 gap-2" style={{ color: 'var(--text-muted)' }}>
              <Loader2 className="w-6 h-6 animate-spin" style={{ color: 'var(--accent)' }} />
              <p className="text-sm">Searching across 73 books...</p>
            </div>
          )}

          {!searching && query.trim().length >= 3 && !quickRef && matchingBooks.length === 0 && results.length === 0 && (
            <div className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>
              No verses matched "{query}". Try another keyword, Manglish word, or reference.
            </div>
          )}

          {results.map((r) => (
            <button
              key={`${r.bookId}-${r.chapter}-${r.verse}`}
              onClick={() => {
                onJump(r.bookId, r.chapter, r.verse);
                onClose();
              }}
              className="w-full text-left p-3.5 rounded-2xl border space-y-1.5 transition hover:opacity-90"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                {mode === 'ml' ? r.mlName : r.enName} {r.chapter}:{r.verse}
              </div>
              <p className={`${mode === 'ml' ? 'font-ml-noto' : 'font-en-serif'} text-sm leading-relaxed`}>
                {(() => {
                  const qClean = cleanMalayalamChillus(query).trim();
                  if (!qClean) return r.text;
                  const idx = r.text.toLowerCase().indexOf(qClean.toLowerCase());
                  if (idx === -1) return r.text;
                  return (
                    <>
                      {r.text.slice(0, idx)}
                      <mark
                        className="rounded px-0.5 font-semibold"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        {r.text.slice(idx, idx + qClean.length)}
                      </mark>
                      {r.text.slice(idx + qClean.length)}
                    </>
                  );
                })()}
              </p>
              {r.secondaryText && (
                <p className="font-en-serif text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Matched in English: {r.secondaryText}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
