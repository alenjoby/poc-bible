import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import type { ReadingMode, ThemeId, Verse } from '../types';
import { BlushCrossHeartSvg, BlushPrayerCandleSvg, BlushSprigDividerSvg } from './BlushJournalSvgs';

interface PrayerModeOverlayProps {
  bookMl: string;
  bookEn: string;
  chapter: number;
  mode: ReadingMode;
  theme?: ThemeId;
  verses: Verse[];
  initialIndex?: number;
  onClose: () => void;
}

export function PrayerModeOverlay({
  bookMl,
  bookEn,
  chapter,
  mode,
  theme = 'paper',
  verses,
  initialIndex = 0,
  onClose,
}: PrayerModeOverlayProps) {
  const [idx, setIdx] = useState(initialIndex);
  const current = verses[idx];
  const isBlush = theme === 'blush';

  if (!current) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-10 select-none modal-backdrop ${
        isBlush ? 'blush-dot-surface' : ''
      }`}
      style={
        isBlush
          ? { backgroundColor: '#FFFBF6', color: '#3A2D2E' }
          : { backgroundColor: '#0A0A0C', color: '#F5F2EB' }
      }
    >
      <div className="flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-2 text-xs sm:text-base font-semibold tracking-wide truncate"
          style={{ color: isBlush ? '#B84D6C' : '#D49B54' }}
        >
          {isBlush && <BlushCrossHeartSvg className="w-6 h-6 shrink-0" />}
          <span className={isBlush && mode === 'en' ? 'blush-heading-en text-xl sm:text-2xl' : ''}>
            {mode === 'ml' ? 'ഫോക്കസ് · ' : 'Focus · '}
            {mode === 'ml' ? bookMl : bookEn} {chapter}:{current.v}
          </span>
        </div>
        <button
          onClick={onClose}
          className={`p-2 rounded-full transition shrink-0 ${
            isBlush
              ? 'bg-[#FFF0F3] text-[#B84D6C] border border-[#D96B8A]/30 hover:opacity-85'
              : 'bg-white/10 hover:bg-white/20'
          }`}
          title="Exit Focus Mode"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto text-center my-auto px-1 overflow-y-auto max-h-[70dvh] w-full">
        {isBlush ? (
          <div
            className="relative mx-auto rounded-3xl border px-6 py-8 sm:px-10 sm:py-12 shadow-lg"
            style={{
              backgroundColor: '#FFFFFF',
              borderColor: 'rgba(217, 107, 138, 0.25)',
              boxShadow: '0 16px 40px -14px rgba(184, 77, 108, 0.2)',
            }}
          >
            <div className="blush-washi-tape" />
            <div className="flex justify-center mb-3">
              <BlushPrayerCandleSvg className="w-11 h-11" />
            </div>
            {mode === 'ml' ? (
              <p className="font-ml-noto text-[clamp(1.2rem,4.2vw,2.1rem)] leading-relaxed font-medium">
                {current.text}
              </p>
            ) : (
              <p className="font-en-serif text-[clamp(1.2rem,4vw,2.1rem)] leading-relaxed">
                &ldquo;{current.text}&rdquo;
              </p>
            )}
            <div className="flex justify-center mt-5">
              <BlushSprigDividerSvg className="w-36 h-4" />
            </div>
          </div>
        ) : mode === 'ml' ? (
          <p className="font-ml-noto text-[clamp(1.25rem,4.5vw,2.35rem)] leading-relaxed font-medium">
            {current.text}
          </p>
        ) : (
          <p className="font-en-serif text-[clamp(1.2rem,4.2vw,2.25rem)] leading-relaxed italic">
            &ldquo;{current.text}&rdquo;
          </p>
        )}
      </div>

      <div className="flex items-center justify-between max-w-md mx-auto w-full pt-3 gap-2">
        <button
          disabled={idx <= 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          className={`flex items-center gap-1 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-2xl disabled:opacity-30 transition text-xs sm:text-sm font-semibold ${
            isBlush
              ? 'bg-[#FFFFFF] text-[#B84D6C] border border-[#D96B8A]/30 shadow-xs'
              : 'bg-white/10 hover:bg-white/20'
          }`}
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          Prev
        </button>
        <span
          className="text-xs font-semibold px-3 py-1 rounded-full"
          style={
            isBlush
              ? { backgroundColor: '#FFF0F3', color: '#B84D6C' }
              : { opacity: 0.65 }
          }
        >
          {idx + 1} / {verses.length}
        </span>
        <button
          disabled={idx >= verses.length - 1}
          onClick={() => setIdx((i) => Math.min(verses.length - 1, i + 1))}
          className={`flex items-center gap-1 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-2xl disabled:opacity-30 transition text-xs sm:text-sm font-semibold ${
            isBlush
              ? 'bg-[#D96B8A] text-white shadow-sm'
              : 'bg-white/10 hover:bg-white/20'
          }`}
        >
          Next
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
    </div>
  );
}
