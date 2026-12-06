import { ArrowLeft, BookOpen, Clock, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { BookMeta, HistoryEntry, Testament } from '../types';
import { malayalamToManglish, normalizePhonetic } from '../utils/manglish';

interface BookPickerModalProps {
  books: BookMeta[];
  mode: 'ml' | 'en';
  currentBookId: number;
  currentChapter: number;
  history: HistoryEntry[];
  onSelect: (bookId: number, chapter: number) => void;
  onClose: () => void;
}

export function BookPickerModal({
  books,
  mode,
  currentBookId,
  currentChapter,
  history,
  onSelect,
  onClose,
}: BookPickerModalProps) {
  const [tab, setTab] = useState<'ALL' | Testament>('ALL');
  const [filter, setFilter] = useState('');
  const [pickedBook, setPickedBook] = useState<BookMeta | null>(null);

  const filteredBooks = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const qNorm = normalizePhonetic(q);
    return books.filter((b) => {
      if (tab !== 'ALL' && b.testament !== tab) return false;
      if (!q) return true;
      const mlManglish = normalizePhonetic(malayalamToManglish(b.mlName));
      return (
        b.enName.toLowerCase().includes(q) ||
        b.enAbbr.toLowerCase().includes(q) ||
        b.mlName.includes(filter.trim()) ||
        (qNorm.length >= 2 && mlManglish.includes(qNorm))
      );
    });
  }, [books, tab, filter]);

  const recentItems = useMemo(() => {
    return history
      .slice(0, 4)
      .map((h) => ({ ...h, book: books.find((b) => b.id === h.bookId) }))
      .filter((x) => x.book);
  }, [history, books]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4 modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl md:max-w-2xl h-[90dvh] sm:h-[82dvh] rounded-t-3xl sm:rounded-3xl border flex flex-col overflow-hidden shadow-2xl modal-sheet"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2.5">
            {pickedBook ? (
              <button
                onClick={() => setPickedBook(null)}
                className="p-1.5 -ml-1.5 rounded-full hover:opacity-80"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            ) : (
              <BookOpen className="w-5 h-5" style={{ color: 'var(--accent)' }} />
            )}
            <div>
              <h2 className="font-semibold text-base">
                {pickedBook ? `${pickedBook.mlName} · ${pickedBook.enName}` : 'Select Book (73 Books)'}
              </h2>
              {pickedBook && (
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  Choose a chapter (1 to {mode === 'ml' ? pickedBook.chaptersMl : pickedBook.chaptersEn})
                </p>
              )}
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!pickedBook ? (
          <>
            {/* Search + Testament Tabs */}
            <div className="px-5 pt-3 pb-2 space-y-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <div
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  placeholder="Filter book in English, മലയാളം, or Manglish..."
                  className="w-full bg-transparent text-sm outline-none"
                  autoFocus
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {(
                  [
                    { id: 'ALL', label: 'All (73)' },
                    { id: 'OT', label: 'Old Testament' },
                    { id: 'DC', label: 'Deuterocanon (7)' },
                    { id: 'NT', label: 'New Testament' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id)}
                    className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition"
                    style={{
                      backgroundColor: tab === t.id ? 'var(--accent)' : 'var(--bg-surface)',
                      color: tab === t.id ? '#FFFFFF' : 'var(--text-secondary)',
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Book List */}
            <div className="flex-1 overflow-y-auto px-5 py-3 space-y-4">
              {recentItems.length > 0 && !filter && tab === 'ALL' && (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-medium mb-2" style={{ color: 'var(--text-muted)' }}>
                    <Clock className="w-3.5 h-3.5" />
                    <span>Recently Read</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recentItems.map((item) => (
                      <button
                        key={`${item.bookId}-${item.chapter}`}
                        onClick={() => {
                          onSelect(item.bookId, item.chapter);
                          onClose();
                        }}
                        className="px-3 py-1.5 rounded-xl text-xs font-medium border transition hover:opacity-85"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                        }}
                      >
                        {item.book!.enAbbr} {item.chapter} · {item.book!.mlAbbr}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {filteredBooks.map((b) => {
                  const isCurrent = b.id === currentBookId;
                  return (
                    <button
                      key={b.id}
                      onClick={() => setPickedBook(b)}
                      className="flex items-center justify-between p-3 rounded-xl border text-left transition hover:opacity-90"
                      style={{
                        backgroundColor: isCurrent ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                        borderColor: isCurrent ? 'var(--accent)' : 'var(--border-subtle)',
                      }}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="font-ml-noto font-medium text-sm truncate">{b.mlName}</div>
                        <div className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
                          {b.enName}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {b.testament === 'DC' && (
                          <span
                            className="text-[10px] px-1.5 py-0.5 rounded font-semibold"
                            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                          >
                            DC
                          </span>
                        )}
                        <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                          {mode === 'ml' ? b.chaptersMl : b.chaptersEn} ch
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          /* Chapter Grid */
          <div className="flex-1 overflow-y-auto p-5">
            <div className="grid grid-cols-5 sm:grid-cols-7 md:grid-cols-9 gap-2.5">
              {Array.from(
                { length: mode === 'ml' ? pickedBook.chaptersMl : pickedBook.chaptersEn },
                (_, i) => i + 1
              ).map((ch) => {
                const isActive = pickedBook.id === currentBookId && ch === currentChapter;
                return (
                  <button
                    key={ch}
                    onClick={() => {
                      onSelect(pickedBook.id, ch);
                      onClose();
                    }}
                    className="aspect-square rounded-xl border font-semibold text-sm flex items-center justify-center transition hover:scale-[1.03]"
                    style={{
                      backgroundColor: isActive ? 'var(--accent)' : 'var(--bg-elevated)',
                      color: isActive ? '#FFFFFF' : 'var(--text-primary)',
                      borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                    }}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
