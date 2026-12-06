import { ArrowRight, Loader2, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { BookData, BookMeta } from '../types';
import { malayalamToManglish, normalizePhonetic, parseReference } from '../utils/manglish';

interface SearchResult {
  bookId: number;
  enName: string;
  mlName: string;
  chapter: number;
  verse: number;
  ml: string;
  en: string;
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

  const quickRef = useMemo(() => parseReference(query, books), [query, books]);
  const quickRefBook = useMemo(
    () => (quickRef ? books.find((b) => b.id === quickRef.bookId) : null),
    [quickRef, books]
  );

  useEffect(() => {
    const q = query.trim();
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
      const isAscii = /^[\x00-\x7F]+$/.test(q);
      const matches: SearchResult[] = [];

      for (let i = 0; i < books.length; i++) {
        if (ctrl.signal.aborted) return;
        const meta = books[i];
        try {
          const book = await getBook(meta.id);
          if (ctrl.signal.aborted) return;

          const searchChapters = mode === 'ml' ? book.mlChapters : book.enChapters;
          for (const ch of searchChapters) {
            for (const v of ch.verses) {
              let hit =
                mode === 'en'
                  ? v.text.toLowerCase().includes(qLower)
                  : v.text.includes(q);

              if (!hit && mode === 'ml' && manglishEnabled && isAscii && qPhonetic.length >= 3) {
                const manglishText = normalizePhonetic(malayalamToManglish(v.text));
                if (manglishText.includes(qPhonetic)) hit = true;
              }

              if (hit) {
                matches.push({
                  bookId: meta.id,
                  enName: meta.enName,
                  mlName: meta.mlName,
                  chapter: ch.chapter,
                  verse: v.v,
                  ml: mode === 'ml' ? v.text : '',
                  en: mode === 'en' ? v.text : '',
                });
                if (matches.length >= 60) break;
              }
            }
            if (matches.length >= 60) break;
          }
          setScannedBooks(i + 1);
          if (matches.length > 0 && (i % 5 === 0 || matches.length >= 60)) {
            setResults([...matches]);
          }
          if (matches.length >= 60) break;
        } catch {
          // skip failed book
        }
      }

      if (!ctrl.signal.aborted) {
        setResults([...matches]);
        setSearching(false);
      }
    }, 320);

    return () => window.clearTimeout(timer);
  }, [query, books, getBook, manglishEnabled, quickRef]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-2xl h-[90dvh] sm:h-[82dvh] rounded-t-3xl sm:rounded-3xl border flex flex-col overflow-hidden shadow-2xl"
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
                placeholder='Search "Jn 3:16", "shepherd", "ഇടയൻ", or "idayan"...'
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
                ? `Scanning ${scannedBooks}/${books.length} books…`
                : results.length > 0
                  ? `${results.length}${results.length >= 60 ? '+' : ''} matches`
                  : 'Try "ps 23", "sneham", or "grace"'}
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
                  {quickRefBook.mlName} · {quickRefBook.enName} {quickRef.chapter}
                  {quickRef.verse ? `:${quickRef.verse}` : ''}
                </div>
              </div>
              <ArrowRight className="w-5 h-5" style={{ color: 'var(--accent)' }} />
            </button>
          )}

          {searching && results.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 gap-2" style={{ color: 'var(--text-muted)' }}>
              <Loader2 className="w-6 h-6 animate-spin" style={{ color: 'var(--accent)' }} />
              <p className="text-sm">Searching across 73 books…</p>
            </div>
          )}

          {!searching && query.trim().length >= 3 && !quickRef && results.length === 0 && (
            <div className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>
              No verses matched "{query}". Try another keyword or reference.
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
              {r.ml && <p className="font-ml-noto text-sm leading-relaxed">{r.ml}</p>}
              {r.en && (
                <p className="font-en-serif text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {r.en}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
