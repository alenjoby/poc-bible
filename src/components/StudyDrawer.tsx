import { Bookmark, Check, DownloadCloud, FileDown, FileUp, Highlighter, StickyNote, Trash2, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import type { BookMeta, BookmarkItem, HighlightColor, NoteItem, PhraseHighlight, ThemeId } from '../types';
import { BlushPlanNotebookSvg } from './BlushJournalSvgs';
import { MatchaHerbariumBookSvg } from './MatchaSageSvgs';
import { OxfordCodexBookSvg } from './OxfordNavySvgs';

interface StudyDrawerProps {
  theme?: ThemeId;
  books: BookMeta[];
  bookmarks: BookmarkItem[];
  notes: Record<string, NoteItem>;
  highlights: Record<string, HighlightColor>;
  phraseHighlights: PhraseHighlight[];
  streakCount: number;
  offlineStatus: { done: number; total: number; complete: boolean };
  onJump: (bookId: number, chapter: number, verse?: number) => void;
  onRemoveBookmark: (b: BookmarkItem) => void;
  onDeleteNote: (note: NoteItem) => void;
  onRemoveHighlight: (key: string) => void;
  onRemovePhraseHighlight: (id: string) => void;
  onDownloadOffline: (onProgress: (done: number, total: number) => void) => Promise<void>;
  onExportBackup: () => void;
  onImportBackup: (rawJson: string) => boolean;
  onClose: () => void;
}

const COLOR_DOTS: Record<HighlightColor, string> = {
  gold: '#EAB308',
  sage: '#22C55E',
  rose: '#F43F5E',
  sky: '#38BDF8',
};

export function StudyDrawer({
  theme = 'paper',
  books,
  bookmarks,
  notes,
  highlights,
  phraseHighlights,
  streakCount,
  offlineStatus,
  onJump,
  onRemoveBookmark,
  onDeleteNote,
  onRemoveHighlight,
  onRemovePhraseHighlight,
  onDownloadOffline,
  onExportBackup,
  onImportBackup,
  onClose,
}: StudyDrawerProps) {
  const [tab, setTab] = useState<'highlights' | 'bookmarks' | 'notes' | 'offline'>('highlights');
  const [colorFilter, setColorFilter] = useState<'all' | HighlightColor>('all');
  const [dlProgress, setDlProgress] = useState<{ done: number; total: number } | null>(null);
  const [importMsg, setImportMsg] = useState('');
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const notesList = Object.values(notes).sort((a, b) => b.updatedAt - a.updatedAt);

  const verseHighlightsList = useMemo(() => {
    return Object.entries(highlights).map(([key, color]) => {
      const [bId, ch, v] = key.split(':').map(Number);
      const book = books.find((b) => b.id === bId);
      return { key, bookId: bId, chapter: ch, verse: v, color, book };
    });
  }, [highlights, books]);

  const filteredPhrases = useMemo(
    () =>
      colorFilter === 'all'
        ? phraseHighlights
        : phraseHighlights.filter((p) => p.color === colorFilter),
    [phraseHighlights, colorFilter]
  );

  const filteredVerseHighlights = useMemo(
    () =>
      colorFilter === 'all'
        ? verseHighlightsList
        : verseHighlightsList.filter((h) => h.color === colorFilter),
    [verseHighlightsList, colorFilter]
  );

  const totalHighlightsCount = phraseHighlights.length + verseHighlightsList.length;

  const startOfflineDownload = async () => {
    setDlProgress({ done: 0, total: books.length || 73 });
    await onDownloadOffline((done, total) => setDlProgress({ done, total }));
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs modal-backdrop">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full border-l flex flex-col shadow-2xl drawer-slide-in"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2.5">
            {theme === 'blush' && <BlushPlanNotebookSvg className="w-7 h-7 shrink-0" />}
            {theme === 'matcha' && <MatchaHerbariumBookSvg className="w-7 h-7 shrink-0" />}
            {theme === 'oxford' && <OxfordCodexBookSvg className="w-7 h-7 shrink-0" />}
            <div>
              <h2
                className={`font-semibold text-base ${
                  theme === 'blush'
                    ? 'blush-heading-en text-2xl leading-none'
                    : theme === 'matcha'
                      ? 'matcha-heading-en text-lg leading-none'
                      : theme === 'oxford'
                        ? 'oxford-heading-en text-xl leading-none'
                        : ''
                }`}
              >
                {theme === 'blush'
                  ? 'My Bible Journal'
                  : theme === 'matcha'
                    ? 'Herbarium & Study'
                    : theme === 'oxford'
                      ? 'Codex & Archive'
                      : 'My Study & Offline'}
              </h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {streakCount} day streak · {totalHighlightsCount} highlights · {bookmarks.length} bookmarks
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-1.5 px-4 py-3 border-b overflow-x-auto" style={{ borderColor: 'var(--border-subtle)' }}>
          {(
            [
              { id: 'highlights', label: `Highlights (${totalHighlightsCount})` },
              { id: 'bookmarks', label: `Saved (${bookmarks.length})` },
              { id: 'notes', label: `Notes (${notesList.length})` },
              { id: 'offline', label: offlineStatus.complete ? 'Offline ✓' : 'Offline' },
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

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {tab === 'highlights' && (
            <>
              <div className="flex items-center gap-1.5 pb-1">
                <button
                  onClick={() => setColorFilter('all')}
                  className="px-2.5 py-1 rounded-full text-xs font-medium border"
                  style={{
                    backgroundColor: colorFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-surface)',
                    borderColor: colorFilter === 'all' ? 'var(--accent)' : 'var(--border-subtle)',
                    color: colorFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                  }}
                >
                  All
                </button>
                {(['gold', 'sage', 'rose', 'sky'] as HighlightColor[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => setColorFilter(c)}
                    className="w-6 h-6 rounded-full border-2 transition"
                    style={{
                      backgroundColor: COLOR_DOTS[c],
                      borderColor: colorFilter === c ? 'var(--text-primary)' : 'transparent',
                    }}
                    title={`Filter ${c}`}
                  />
                ))}
              </div>

              {filteredPhrases.length === 0 && filteredVerseHighlights.length === 0 ? (
                <div className="text-center py-12 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <Highlighter className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  Tap any verse or select specific words inside a verse to highlight them here.
                </div>
              ) : (
                <div className="space-y-2.5">
                  {filteredPhrases.map((p) => {
                    const book = books.find((b) => b.id === p.bookId);
                    return (
                      <div
                        key={p.id}
                        className="p-3.5 rounded-2xl border space-y-1.5"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          borderColor: 'var(--border-subtle)',
                          borderLeftWidth: '4px',
                          borderLeftColor: COLOR_DOTS[p.color],
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            onClick={() => {
                              onJump(p.bookId, p.chapter, p.verse);
                              onClose();
                            }}
                            className="text-xs font-semibold"
                            style={{ color: 'var(--accent)' }}
                          >
                            {p.lang === 'ml' ? book?.mlName : book?.enName} {p.chapter}:{p.verse}
                          </button>
                          <button
                            onClick={() => onRemovePhraseHighlight(p.id)}
                            className="p-1 opacity-60 hover:opacity-100"
                            title="Remove highlight"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => {
                            onJump(p.bookId, p.chapter, p.verse);
                            onClose();
                          }}
                          className="text-left w-full text-sm leading-relaxed"
                        >
                          "{p.phrase}"
                        </button>
                      </div>
                    );
                  })}

                  {filteredVerseHighlights.map((h) => (
                    <div
                      key={h.key}
                      className="flex items-center justify-between p-3.5 rounded-2xl border"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: 'var(--border-subtle)',
                        borderLeftWidth: '4px',
                        borderLeftColor: COLOR_DOTS[h.color],
                      }}
                    >
                      <button
                        onClick={() => {
                          onJump(h.bookId, h.chapter, h.verse);
                          onClose();
                        }}
                        className="text-left flex-1 min-w-0 pr-2"
                      >
                        <div className="font-medium text-sm truncate">
                          {h.book?.mlName} · {h.book?.enName} {h.chapter}:{h.verse}
                        </div>
                        <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                          Full verse highlight
                        </div>
                      </button>
                      <button
                        onClick={() => onRemoveHighlight(h.key)}
                        className="p-1.5 opacity-60 hover:opacity-100"
                        title="Remove highlight"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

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
                    <h3 className="font-semibold text-sm">Offline Bible Status</h3>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {offlineStatus.complete
                        ? 'All 73 Malayalam & English books are cached on your device for 100% offline reading.'
                        : 'POC Bible automatically downloads all 73 books in the background after install.'}
                    </p>
                  </div>
                </div>

                {(dlProgress || offlineStatus.done > 0) && (
                  <div className="space-y-1.5">
                    <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
                      <div
                        className="h-full transition-all"
                        style={{
                          width: `${Math.round(((dlProgress?.done ?? offlineStatus.done) / (dlProgress?.total ?? offlineStatus.total)) * 100)}%`,
                          backgroundColor: 'var(--accent)',
                        }}
                      />
                    </div>
                    <div className="text-xs text-right" style={{ color: 'var(--text-muted)' }}>
                      {dlProgress?.done ?? offlineStatus.done} / {dlProgress?.total ?? offlineStatus.total} books cached
                    </div>
                  </div>
                )}

                <button
                  onClick={startOfflineDownload}
                  className="w-full py-2.5 rounded-xl text-white text-sm font-medium flex items-center justify-center gap-2 transition hover:opacity-90"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  {offlineStatus.complete ? (
                    <>
                      <Check className="w-4 h-4" />
                      All 73 Books Ready Offline
                    </>
                  ) : (
                    <>
                      <DownloadCloud className="w-4 h-4" />
                      Download All Now
                    </>
                  )}
                </button>
              </div>

              <div
                className="p-4 rounded-2xl border space-y-3"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <h3 className="font-semibold text-sm">Backup & Restore Study Data</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  Export all your highlights, notes, bookmarks, and plan progress, or restore from a saved backup file.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={onExportBackup}
                    className="py-2.5 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition hover:opacity-85"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    <FileDown className="w-4 h-4" />
                    Export (.json)
                  </button>
                  <button
                    onClick={() => importInputRef.current?.click()}
                    className="py-2.5 px-3 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition hover:opacity-85"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    <FileUp className="w-4 h-4" />
                    Import (.json)
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json,.json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      file.text().then((txt) => {
                        const ok = onImportBackup(txt);
                        setImportMsg(ok ? 'Backup restored successfully!' : 'Invalid backup file.');
                      });
                    }}
                  />
                </div>
                {importMsg && (
                  <p className="text-xs font-medium" style={{ color: 'var(--accent)' }}>
                    {importMsg}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
