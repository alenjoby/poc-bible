import { Bookmark, Check, DownloadCloud, FileDown, StickyNote, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import type { BookMeta, BookmarkItem, NoteItem } from '../types';

interface StudyDrawerProps {
  books: BookMeta[];
  bookmarks: BookmarkItem[];
  notes: Record<string, NoteItem>;
  highlightCount: number;
  streakCount: number;
  onJump: (bookId: number, chapter: number, verse?: number) => void;
  onRemoveBookmark: (b: BookmarkItem) => void;
  onDeleteNote: (note: NoteItem) => void;
  onDownloadOffline: (onProgress: (done: number, total: number) => void) => Promise<void>;
  onExportBackup: () => void;
  onClose: () => void;
}

export function StudyDrawer({
  books,
  bookmarks,
  notes,
  highlightCount,
  streakCount,
  onJump,
  onRemoveBookmark,
  onDeleteNote,
  onDownloadOffline,
  onExportBackup,
  onClose,
}: StudyDrawerProps) {
  const [tab, setTab] = useState<'bookmarks' | 'notes' | 'offline'>('bookmarks');
  const [dlProgress, setDlProgress] = useState<{ done: number; total: number } | null>(null);
  const [dlComplete, setDlComplete] = useState(false);

  const notesList = Object.values(notes).sort((a, b) => b.updatedAt - a.updatedAt);

  const startOfflineDownload = async () => {
    setDlComplete(false);
    setDlProgress({ done: 0, total: books.length || 73 });
    await onDownloadOffline((done, total) => setDlProgress({ done, total }));
    setDlComplete(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div
        className="w-full max-w-md h-full border-l flex flex-col shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <h2 className="font-semibold text-base">My Study & Offline</h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {streakCount} day streak · {highlightCount} highlights · {bookmarks.length} bookmarks
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-1.5 px-5 py-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          {(
            [
              { id: 'bookmarks', label: `Bookmarks (${bookmarks.length})` },
              { id: 'notes', label: `Notes (${notesList.length})` },
              { id: 'offline', label: 'Offline & Backup' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition"
              style={{
                backgroundColor: tab === t.id ? 'var(--accent)' : 'var(--bg-surface)',
                color: tab === t.id ? '#FFFFFF' : 'var(--text-secondary)',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {tab === 'bookmarks' && (
            <>
              {bookmarks.length === 0 ? (
                <div className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <Bookmark className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  Tap any verse while reading to bookmark it here.
                </div>
              ) : (
                bookmarks.map((b) => (
                  <div
                    key={b.key}
                    className="flex items-center justify-between p-3.5 rounded-2xl border"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    <button
                      onClick={() => {
                        onJump(b.bookId, b.chapter, b.verse);
                        onClose();
                      }}
                      className="text-left flex-1 min-w-0 pr-2"
                    >
                      <div className="font-medium text-sm truncate">{b.label}</div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        Saved {new Date(b.createdAt).toLocaleDateString()}
                      </div>
                    </button>
                    <button
                      onClick={() => onRemoveBookmark(b)}
                      className="p-2 rounded-full opacity-60 hover:opacity-100"
                      title="Remove bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </>
          )}

          {tab === 'notes' && (
            <>
              {notesList.length === 0 ? (
                <div className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <StickyNote className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  Tap any verse and select "Note" to write personal reflections.
                </div>
              ) : (
                notesList.map((n) => {
                  const book = books.find((b) => b.id === n.bookId);
                  return (
                    <div
                      key={n.key}
                      className="p-3.5 rounded-2xl border space-y-2"
                      style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => {
                            onJump(n.bookId, n.chapter, n.verse);
                            onClose();
                          }}
                          className="text-xs font-semibold"
                          style={{ color: 'var(--accent)' }}
                        >
                          {book?.mlName} · {book?.enName} {n.chapter}:{n.verse}
                        </button>
                        <button
                          onClick={() => onDeleteNote(n)}
                          className="p-1 opacity-60 hover:opacity-100"
                          title="Delete note"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-sm leading-relaxed">{n.text}</p>
                    </div>
                  );
                })
              )}
            </>
          )}

          {tab === 'offline' && (
            <div className="space-y-4">
              <div
                className="p-4 rounded-2xl border space-y-3"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-start gap-3">
                  <DownloadCloud className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <div>
                    <h3 className="font-semibold text-sm">Download All 73 Books Offline</h3>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      Pre-cache every Malayalam & English chapter on your device so it works anywhere with zero internet.
                    </p>
                  </div>
                </div>

                {dlProgress && (
                  <div className="space-y-1.5">
                    <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${Math.round((dlProgress.done / dlProgress.total) * 100)}%`,
                          backgroundColor: 'var(--accent)',
                        }}
                      />
                    </div>
                    <div className="text-xs text-right" style={{ color: 'var(--text-muted)' }}>
                      {dlProgress.done} / {dlProgress.total} books cached
                    </div>
                  </div>
                )}

                <button
                  onClick={startOfflineDownload}
                  className="w-full py-2.5 rounded-xl text-white text-sm font-medium flex items-center justify-center gap-2 transition hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  {dlComplete ? (
                    <>
                      <Check className="w-4 h-4" />
                      All 73 Books Cached Offline
                    </>
                  ) : (
                    <>
                      <DownloadCloud className="w-4 h-4" />
                      Download All Books
                    </>
                  )}
                </button>
              </div>

              <div
                className="p-4 rounded-2xl border space-y-3"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <h3 className="font-semibold text-sm">Backup Highlights & Notes</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Export all your personal highlights, notes, and bookmarks as a portable JSON file.
                </p>
                <button
                  onClick={onExportBackup}
                  className="w-full py-2.5 rounded-xl border text-sm font-medium flex items-center justify-center gap-2 transition hover:opacity-85"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <FileDown className="w-4 h-4" />
                  Export Study Backup (.json)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
