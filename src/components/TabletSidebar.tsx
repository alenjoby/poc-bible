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
  const isMl = mode === 'ml';

  const filtered = tab === 'ALL' ? books : books.filter((b) => b.testament === tab);
  const currentBook = books.find((b) => b.id === currentBookId);
  const maxCh = currentBook ? (isMl ? currentBook.chaptersMl : currentBook.chaptersEn) : 1;

  return (
    <aside
      className="hidden lg:flex flex-col w-[280px] shrink-0 sticky top-14 h-[calc(100dvh-3.5rem)] border-r blush-dot-surface matcha-linen-surface oxford-ruled-surface"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Testament Tabs */}
      <div className="p-3 border-b flex gap-1" style={{ borderColor: 'var(--border-subtle)' }}>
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
              backgroundColor: tab === t.id ? 'var(--accent)' : 'var(--bg-surface)',
              color: tab === t.id ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Active Book Chapters Strip */}
      {currentBook && (
        <div className="p-3 border-b space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center justify-between text-xs font-semibold" style={{ color: 'var(--accent)' }}>
            <span className="truncate">{isMl ? currentBook.mlName : currentBook.enName}</span>
            <span style={{ color: 'var(--text-muted)' }}>Ch {currentChapter}</span>
          </div>
          <div className="grid grid-cols-6 gap-1 max-h-28 overflow-y-auto pr-1">
            {Array.from({ length: maxCh }, (_, i) => i + 1).map((ch) => (
              <button
                key={ch}
                onClick={() => onSelect(currentBookId, ch)}
                className="py-1 rounded-md text-xs font-medium transition"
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
      )}

      {/* 73-Book List */}
      <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
        {filtered.map((b) => {
          const active = b.id === currentBookId;
          return (
            <button
              key={b.id}
              onClick={() => onSelect(b.id, 1)}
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
    </aside>
  );
}
