import { useState } from 'react';
import type { BookMeta, ReadingMode, Testament } from '../types';

interface TabletSidebarProps {
  books: BookMeta[];
  mode: ReadingMode;
  currentBookId: number;
  currentChapter: number;
  onSelect: (bookId: number, chapter: number) => void;
}

export function TabletSidebar({
  books,
  mode,
  currentBookId,
  currentChapter,
  onSelect,
}: TabletSidebarProps) {
  const [tab, setTab] = useState<'ALL' | Testament>('ALL');
  const [view, setView] = useState<'books' | 'chapters'>('books');
  const isMl = mode === 'ml';

  const filtered = tab === 'ALL' ? books : books.filter((b) => b.testament === tab);
  const currentBook = books.find((b) => b.id === currentBookId);
  const maxCh = currentBook ? (isMl ? currentBook.chaptersMl : currentBook.chaptersEn) : 1;

  return (
    <aside
      className="hidden tablet-split-sidebar flex-col w-[264px] shrink-0 sticky top-14 h-[calc(100dvh-3.5rem)] border-r blush-dot-surface matcha-linen-surface"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Clean Mode Switcher: Books vs Chapters */}
      <div className="p-2.5 border-b flex gap-1.5" style={{ borderColor: 'var(--border-subtle)' }}>
        <button
          onClick={() => setView('books')}
          className="flex-1 py-1.5 rounded-xl text-xs font-semibold transition"
          style={{
            backgroundColor: view === 'books' ? 'var(--accent)' : 'var(--bg-surface)',
            color: view === 'books' ? '#FFFFFF' : 'var(--text-secondary)',
          }}
        >
          {isMl ? 'പുസ്തകങ്ങൾ' : 'Books'}
        </button>
        <button
          onClick={() => setView('chapters')}
          className="flex-1 py-1.5 rounded-xl text-xs font-semibold transition truncate px-2"
          style={{
            backgroundColor: view === 'chapters' ? 'var(--accent)' : 'var(--bg-surface)',
            color: view === 'chapters' ? '#FFFFFF' : 'var(--text-secondary)',
          }}
        >
          {currentBook ? `${isMl ? currentBook.mlAbbr : currentBook.enAbbr} · Ch ${currentChapter}` : 'Chapters'}
        </button>
      </div>

      {view === 'chapters' && currentBook ? (
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          <div className="text-xs font-semibold px-0.5" style={{ color: 'var(--accent)' }}>
            {isMl ? currentBook.mlName : currentBook.enName}
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {Array.from({ length: maxCh }, (_, i) => i + 1).map((ch) => (
              <button
                key={ch}
                onClick={() => onSelect(currentBookId, ch)}
                className="h-9 rounded-lg text-xs font-medium transition hover:opacity-85"
                style={{
                  backgroundColor: ch === currentChapter ? 'var(--accent)' : 'var(--bg-surface)',
                  color: ch === currentChapter ? '#FFFFFF' : 'var(--text-primary)',
                }}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Testament Tabs */}
          <div className="px-2.5 py-2 border-b flex gap-1" style={{ borderColor: 'var(--border-subtle)' }}>
            {(
              [
                { id: 'ALL', label: 'All' },
                { id: 'OT', label: 'OT' },
                { id: 'DC', label: 'DC' },
                { id: 'NT', label: 'NT' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="flex-1 py-1.5 rounded-lg text-xs font-semibold transition"
                style={{
                  backgroundColor: tab === t.id ? 'var(--accent-soft)' : 'transparent',
                  color: tab === t.id ? 'var(--accent)' : 'var(--text-muted)',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* 73-Book List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
            {filtered.map((b) => {
              const active = b.id === currentBookId;
              return (
                <button
                  key={b.id}
                  onClick={() => {
                    onSelect(b.id, 1);
                    setView('chapters');
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs transition"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-primary)',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  <span className={`truncate pr-2 ${isMl ? 'font-ml-noto' : ''}`}>
                    {isMl ? b.mlName : b.enName}
                  </span>
                  <span className="text-[11px] shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {isMl ? b.chaptersMl : b.chaptersEn}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </aside>
  );
}
