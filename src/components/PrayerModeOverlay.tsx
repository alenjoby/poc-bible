import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import type { ReadingMode, Verse } from '../types';

interface PrayerModeOverlayProps {
  bookMl: string;
  bookEn: string;
  chapter: number;
  mode: ReadingMode;
  verses: Verse[];
  initialIndex?: number;
  onClose: () => void;
}

export function PrayerModeOverlay({
  bookMl,
  bookEn,
  chapter,
  mode,
  verses,
  initialIndex = 0,
  onClose,
}: PrayerModeOverlayProps) {
  const [idx, setIdx] = useState(initialIndex);
  const current = verses[idx];

  if (!current) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-10 select-none modal-backdrop"
      style={{ backgroundColor: '#0A0A0C', color: '#F5F2EB' }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="text-xs sm:text-base font-medium tracking-wide truncate" style={{ color: '#D49B54' }}>
          {mode === 'ml' ? 'ഫോക്കസ് · ' : 'Focus · '}{mode === 'ml' ? bookMl : bookEn} {chapter}:{current.v}
        </div>
        <button
          onClick={onClose}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition shrink-0"
          title="Exit Focus Mode"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-4xl mx-auto text-center my-auto px-1 overflow-y-auto max-h-[68dvh]">
        {mode === 'ml' ? (
          <p className="font-ml-noto text-[clamp(1.25rem,4.5vw,2.35rem)] leading-relaxed font-medium">
            {current.text}
          </p>
        ) : (
          <p className="font-en-serif text-[clamp(1.2rem,4.2vw,2.25rem)] leading-relaxed italic">
            "{current.text}"
          </p>
        )}
      </div>

      <div className="flex items-center justify-between max-w-md mx-auto w-full pt-3 gap-2">
        <button
          disabled={idx <= 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          className="flex items-center gap-1 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/10 disabled:opacity-30 hover:bg-white/20 transition text-xs sm:text-sm font-medium"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          Prev
        </button>
        <span className="text-xs opacity-60">
          {idx + 1} / {verses.length}
        </span>
        <button
          disabled={idx >= verses.length - 1}
          onClick={() => setIdx((i) => Math.min(verses.length - 1, i + 1))}
          className="flex items-center gap-1 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-2xl bg-white/10 disabled:opacity-30 hover:bg-white/20 transition text-xs sm:text-sm font-medium"
        >
          Next
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </div>
  );
}
