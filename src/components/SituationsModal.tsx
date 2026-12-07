import { ArrowRight, Compass, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITUATIONS } from '../data/situations';
import type { BookData, ReadingMode, ThemeId } from '../types';
import { BlushCrossHeartSvg } from './BlushJournalSvgs';
import { MatchaBotanicalHeartSvg } from './MatchaSageSvgs';
import { OxfordShieldCrossSvg } from './OxfordNavySvgs';

interface SituationsModalProps {
  mode: ReadingMode;
  theme?: ThemeId;
  getBook: (id: number) => Promise<BookData>;
  onJump: (bookId: number, chapter: number, verse?: number) => void;
  onClose: () => void;
}

export function SituationsModal({ mode, theme = 'paper', getBook, onJump, onClose }: SituationsModalProps) {
  const isBlush = theme === 'blush';
  const isMatcha = theme === 'matcha';
  const isOxford = theme === 'oxford';
  const [selectedTopicId, setSelectedTopicId] = useState(SITUATIONS[0].id);
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const isMl = mode === 'ml';

  const topic = SITUATIONS.find((s) => s.id === selectedTopicId) ?? SITUATIONS[0];

  useEffect(() => {
    let active = true;
    topic.verses.forEach((v) => {
      const k = `${v.bookId}:${v.chapter}:${v.verse}:${mode}`;
      if (previews[k]) return;
      getBook(v.bookId)
        .then((b) => {
          if (!active) return;
          const list = isMl ? b.mlChapters : b.enChapters;
          const ch = list.find((c) => c.chapter === v.chapter);
          const found = ch?.verses.find((x) => x.v === v.verse);
          if (found) {
            setPreviews((prev) => ({ ...prev, [k]: found.text }));
          }
        })
        .catch(() => {});
    });
    return () => {
      active = false;
    };
  }, [topic, mode, isMl, getBook, previews]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4 modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl h-[90dvh] sm:h-[82dvh] rounded-t-3xl sm:rounded-3xl border flex flex-col overflow-hidden shadow-2xl modal-sheet"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            {isBlush ? (
              <BlushCrossHeartSvg className="w-6 h-6 shrink-0" />
            ) : isMatcha ? (
              <MatchaBotanicalHeartSvg className="w-6 h-6 shrink-0" />
            ) : isOxford ? (
              <OxfordShieldCrossSvg className="w-6 h-6 shrink-0" />
            ) : (
              <Compass className="w-5 h-5" style={{ color: 'var(--accent)' }} />
            )}
            <h2
              className={`font-semibold text-base ${
                isBlush && !isMl
                  ? 'blush-heading-en text-2xl'
                  : isMatcha && !isMl
                    ? 'matcha-heading-en text-lg'
                    : isOxford && !isMl
                      ? 'oxford-heading-en text-xl'
                      : ''
              }`}
            >
              {isMl ? 'സാഹചര്യങ്ങൾക്കുള്ള വചനങ്ങൾ' : 'Verses for Every Moment'}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-1.5 px-4 sm:px-5 py-3 border-b overflow-x-auto" style={{ borderColor: 'var(--border-subtle)' }}>
          {SITUATIONS.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedTopicId(s.id)}
              className="px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition"
              style={{
                backgroundColor: selectedTopicId === s.id ? 'var(--accent)' : 'var(--bg-surface)',
                color: selectedTopicId === s.id ? '#FFFFFF' : 'var(--text-secondary)',
              }}
            >
              {isMl ? s.titleMl : s.titleEn}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {topic.verses.map((v) => {
            const k = `${v.bookId}:${v.chapter}:${v.verse}:${mode}`;
            const text = previews[k];
            return (
              <button
                key={k}
                onClick={() => {
                  onJump(v.bookId, v.chapter, v.verse);
                  onClose();
                }}
                className="w-full text-left p-4 rounded-2xl border space-y-1.5 transition hover:opacity-90"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                    {isMl ? v.refMl : v.refEn}
                  </span>
                  <ArrowRight className="w-4 h-4 opacity-60" />
                </div>
                <p className={`${isMl ? 'font-ml-noto' : 'font-en-serif'} text-sm leading-relaxed`}>
                  {text || 'Loading verse...'}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
