import { BookOpen, Calendar, Flame, Headphones, ShieldCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { BookMeta, ReadingMode, ThemeId } from '../types';
import { BlushPeaceDoveSvg } from './BlushJournalSvgs';
import { MatchaOliveMorningSvg } from './MatchaSageSvgs';

export type MassRite = 'roman' | 'syromalabar';

interface MassReadingItem {
  role: string;
  roleMl: string;
  bookId: number;
  chapter: number;
  verse: number;
  citation: string;
}

interface MassReadingsResponse {
  rite: MassRite;
  riteLabel: string;
  riteLabelMl: string;
  date: string;
  season: string;
  seasonMl: string;
  feast: string;
  source: string;
  readings: MassReadingItem[];
}

interface MassReadingsModalProps {
  mode: ReadingMode;
  theme?: ThemeId;
  books: BookMeta[];
  streakCount: number;
  graceSaved?: boolean;
  onOpenReading: (bookId: number, chapter: number, verse: number, autoListen?: boolean) => void;
  onClose: () => void;
}

const RITE_STORAGE_KEY = 'poc_bible_mass_rite_v1';

export function MassReadingsModal({
  mode,
  theme = 'paper',
  books,
  streakCount,
  graceSaved,
  onOpenReading,
  onClose,
}: MassReadingsModalProps) {
  const [rite, setRite] = useState<MassRite>(() => {
    try {
      return localStorage.getItem(RITE_STORAGE_KEY) === 'syromalabar' ? 'syromalabar' : 'roman';
    } catch {
      return 'roman';
    }
  });
  const [data, setData] = useState<MassReadingsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const isMl = mode === 'ml';
  const isBlush = theme === 'blush';
  const isMatcha = theme === 'matcha';

  useEffect(() => {
    try {
      localStorage.setItem(RITE_STORAGE_KEY, rite);
    } catch {
      // Ignore storage failures
    }
    let cancelled = false;
    setLoading(true);
    const today = new Date().toISOString().slice(0, 10);
    fetch(`/api/readings?rite=${rite}&date=${today}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((res: MassReadingsResponse | null) => {
        if (!cancelled && res) setData(res);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [rite]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4 modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl border overflow-hidden shadow-2xl modal-sheet"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {isBlush ? (
              <BlushPeaceDoveSvg className="w-7 h-5 shrink-0" />
            ) : isMatcha ? (
              <MatchaOliveMorningSvg className="w-7 h-5 shrink-0" />
            ) : (
              <Calendar className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
            )}
            <h2
              className={`font-semibold text-base truncate ${
                isBlush && !isMl
                  ? 'blush-heading-en text-2xl'
                  : isMatcha && !isMl
                    ? 'matcha-heading-en text-lg'
                    : ''
              }`}
            >
              {isMl ? 'ഇന്നത്തെ കുർബാന വായനകൾ' : "Today's Mass Readings"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full hover:opacity-80"
            aria-label="Close Mass readings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 max-h-[82dvh] overflow-y-auto">
          {/* Rite Toggle + Streak Pill */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className="inline-flex p-0.5 rounded-full border"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <button
                onClick={() => setRite('roman')}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition"
                style={{
                  backgroundColor: rite === 'roman' ? 'var(--accent)' : 'transparent',
                  color: rite === 'roman' ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {isMl ? 'ലത്തീൻ റീത്ത്' : 'Roman / Latin'}
              </button>
              <button
                onClick={() => setRite('syromalabar')}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition"
                style={{
                  backgroundColor: rite === 'syromalabar' ? 'var(--accent)' : 'transparent',
                  color: rite === 'syromalabar' ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {isMl ? 'സീറോ-മലബാർ' : 'Syro-Malabar'}
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent)',
                  color: 'var(--accent)',
                }}
              >
                <Flame className="w-3.5 h-3.5" />
                {streakCount}d streak
              </span>
              {graceSaved && (
                <span
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-medium border"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                  title="Missed 1 day safely protected by Grace Day"
                >
                  <ShieldCheck className="w-3 h-3" style={{ color: 'var(--accent)' }} />
                  Grace Kept
                </span>
              )}
            </div>
          </div>

          {loading ? (
            <div className="py-10 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              {isMl ? 'വായനകൾ ലോഡ് ചെയ്യുന്നു...' : 'Loading today’s lectionary...'}
            </div>
          ) : data ? (
            <>
              <div
                className="p-3.5 rounded-2xl border"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  {isMl ? data.seasonMl : data.season} · {data.date}
                </div>
                <div className="text-sm font-semibold mt-0.5">{data.feast}</div>
              </div>

              <div className="space-y-2.5">
                {data.readings.map((item, idx) => {
                  const meta = books.find((b) => b.id === item.bookId);
                  return (
                    <div
                      key={`${item.role}-${idx}`}
                      className="p-3.5 rounded-2xl border flex items-center justify-between gap-3"
                      style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                          {isMl ? item.roleMl : item.role}
                        </div>
                        <div className="text-sm font-semibold mt-0.5 truncate">
                          {isMl && meta ? `${meta.mlName} ${item.chapter}:${item.verse}` : item.citation}
                        </div>
                        {isMl && (
                          <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                            {item.citation}
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => {
                            onOpenReading(item.bookId, item.chapter, item.verse, false);
                            onClose();
                          }}
                          className="px-3 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5"
                          style={{ backgroundColor: 'var(--accent)' }}
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          {isMl ? 'വായിക്കുക' : 'Read'}
                        </button>
                        <button
                          onClick={() => {
                            onOpenReading(item.bookId, item.chapter, item.verse, true);
                            onClose();
                          }}
                          className="w-9 h-9 rounded-xl border flex items-center justify-center hover:opacity-80"
                          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                          title="Read & Listen"
                          aria-label={`Listen to ${item.citation}`}
                        >
                          <Headphones className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-[11px] text-center pt-1" style={{ color: 'var(--text-muted)' }}>
                {data.source} · Opens directly inside POC Bible
              </p>
            </>
          ) : (
            <div className="py-8 text-center text-xs" style={{ color: 'var(--text-muted)' }}>
              Unable to load readings right now.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
