import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import type { ReadingMode, ThemeId, Verse } from '../types';
import { BlushCrossHeartSvg, BlushPrayerCandleSvg, BlushSprigDividerSvg } from './BlushJournalSvgs';
import { MatchaBotanicalHeartSvg, MatchaBranchDividerSvg, MatchaSanctuaryLampSvg } from './MatchaSageSvgs';
import { OxfordRuleDividerSvg, OxfordSanctuaryLampSvg, OxfordShieldCrossSvg } from './OxfordNavySvgs';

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
  const isMatcha = theme === 'matcha';
  const isOxford = theme === 'oxford';

  if (!current) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-10 select-none modal-backdrop ${
        isBlush ? 'blush-dot-surface' : isMatcha ? 'matcha-linen-surface' : isOxford ? 'oxford-ruled-surface' : ''
      }`}
      style={
        isBlush
          ? { backgroundColor: '#FFFBF6', color: '#3A2D2E' }
          : isMatcha
            ? { backgroundColor: '#F3F6EF', color: '#1F2A22' }
            : isOxford
              ? { backgroundColor: '#0D1524', color: '#F1EFEA' }
              : { backgroundColor: '#0A0A0C', color: '#F5F2EB' }
      }
    >
      <div className="flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-2 text-xs sm:text-base font-semibold tracking-wide truncate"
          style={{ color: isBlush ? '#B84D6C' : isMatcha ? '#2B4F37' : isOxford ? '#E2C483' : '#D49B54' }}
        >
          {isBlush && <BlushCrossHeartSvg className="w-6 h-6 shrink-0" />}
          {isMatcha && <MatchaBotanicalHeartSvg className="w-6 h-6 shrink-0" />}
          {isOxford && <OxfordShieldCrossSvg className="w-6 h-6 shrink-0" />}
          <span
            className={
              isBlush && mode === 'en'
                ? 'blush-heading-en text-xl sm:text-2xl'
                : isMatcha && mode === 'en'
                  ? 'matcha-heading-en text-lg sm:text-xl'
                  : isOxford && mode === 'en'
                    ? 'oxford-heading-en text-xl sm:text-2xl'
                    : ''
            }
          >
            {mode === 'ml' ? 'ഫോക്കസ് · ' : 'Focus · '}
            {mode === 'ml' ? bookMl : bookEn} {chapter}:{current.v}
          </span>
        </div>
        <button
          onClick={onClose}
          className={`p-2 rounded-full transition shrink-0 ${
            isBlush
              ? 'bg-[#FFF0F3] text-[#B84D6C] border border-[#D96B8A]/30 hover:opacity-85'
              : isMatcha
                ? 'bg-[#E7EFE2] text-[#2B4F37] border border-[#3E6B4C]/30 hover:opacity-85'
                : isOxford
                  ? 'bg-[#162238] text-[#E2C483] border border-[#C5A059]/35 hover:opacity-85'
                  : 'bg-white/10 hover:bg-white/20'
          }`}
          title="Exit Focus Mode"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-3xl mx-auto text-center my-auto px-1 overflow-y-auto max-h-[70dvh] w-full">
        {isBlush || isMatcha || isOxford ? (
          <div
            className="relative mx-auto rounded-3xl border px-6 py-8 sm:px-10 sm:py-12 shadow-lg"
            style={{
              backgroundColor: isBlush ? '#FFFFFF' : isMatcha ? '#FCFDF9' : '#131D31',
              borderColor: isBlush
                ? 'rgba(217, 107, 138, 0.25)'
                : isMatcha
                  ? 'rgba(62, 107, 76, 0.25)'
                  : 'rgba(197, 160, 89, 0.28)',
              boxShadow: isBlush
                ? '0 16px 40px -14px rgba(184, 77, 108, 0.2)'
                : isMatcha
                  ? '0 16px 40px -14px rgba(43, 79, 55, 0.16)'
                  : '0 22px 48px -16px rgba(3, 7, 18, 0.7)',
            }}
          >
            {isBlush ? (
              <div className="blush-washi-tape" />
            ) : isMatcha ? (
              <div className="matcha-botanical-tab" />
            ) : (
              <div className="oxford-brass-tab" />
            )}
            <div className="flex justify-center mb-3">
              {isBlush ? (
                <BlushPrayerCandleSvg className="w-11 h-11" />
              ) : isMatcha ? (
                <MatchaSanctuaryLampSvg className="w-11 h-11" />
              ) : (
                <OxfordSanctuaryLampSvg className="w-11 h-11" />
              )}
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
              {isBlush ? (
                <BlushSprigDividerSvg className="w-36 h-4" />
              ) : isMatcha ? (
                <MatchaBranchDividerSvg className="w-40 h-4" />
              ) : (
                <OxfordRuleDividerSvg className="w-44 h-5" />
              )}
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
              : isMatcha
                ? 'bg-[#FCFDF9] text-[#2B4F37] border border-[#3E6B4C]/30 shadow-xs'
                : isOxford
                  ? 'bg-[#131D31] text-[#E2C483] border border-[#C5A059]/35 shadow-xs'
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
              : isMatcha
                ? { backgroundColor: '#E7EFE2', color: '#2B4F37' }
                : isOxford
                  ? { backgroundColor: '#162238', color: '#E2C483' }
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
              : isMatcha
                ? 'bg-[#3E6B4C] text-white shadow-sm'
                : isOxford
                  ? 'bg-[#C5A059] text-[#0D1524] shadow-sm'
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
