import { CheckCircle2, HeartHandshake, RotateCcw, Volume2, X } from 'lucide-react';
import { useRef, useState } from 'react';
import {
  COMMON_PRAYERS,
  FATIMA_PRAYER,
  getTodaysMystery,
  ROSARY_CONCLUDING,
  ROSARY_CREED,
  ROSARY_MYSTERIES,
  STATIONS_OF_THE_CROSS,
  type RosaryMystery,
} from '../data/prayers';
import type { ReadingMode, ThemeId } from '../types';
import { BlushPrayerCandleSvg, BlushRosaryMiniSvg } from './BlushJournalSvgs';
import { MatchaRosaryMiniSvg, MatchaSanctuaryLampSvg } from './MatchaSageSvgs';
import { OxfordRosaryMiniSvg, OxfordSanctuaryLampSvg } from './OxfordNavySvgs';

interface PrayersModalProps {
  mode: ReadingMode;
  theme?: ThemeId;
  narratorMl: string;
  narratorEn: string;
  onClose: () => void;
}

export function PrayersModal({ mode, theme = 'paper', narratorMl, narratorEn, onClose }: PrayersModalProps) {
  const isBlush = theme === 'blush';
  const isMatcha = theme === 'matcha';
  const isOxford = theme === 'oxford';
  const [tab, setTab] = useState<'rosary' | 'prayers' | 'stations'>('rosary');
  const [mystery, setMystery] = useState<RosaryMystery>(() => getTodaysMystery());
  // decadeIdx: -1 = Introductory Prayers (Creed + 1 Our Father + 3 Hail Marys + Glory Be), 0..4 = 5 Decades, 5 = Closing (Hail Holy Queen + Concluding)
  const [decadeIdx, setDecadeIdx] = useState(0);
  const [bead, setBead] = useState(0); // 0 = Mystery + Our Father, 1..10 = Hail Mary, 11 = Glory Be + Fatima Prayer
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const isMl = mode === 'ml';
  const currentDecade = decadeIdx >= 0 && decadeIdx <= 4 ? mystery.decades[decadeIdx] : null;
  const hailHolyQueen = COMMON_PRAYERS.find((p) => p.id === 'hail-holy-queen')!;

  const speakPrayer = async (id: string, text: string) => {
    if (speakingId === id) {
      audioRef.current?.pause();
      setSpeakingId(null);
      return;
    }
    audioRef.current?.pause();
    setSpeakingId(id);
    const voice = isMl ? narratorMl : narratorEn;
    const sarvamKey = localStorage.getItem('poc_bible_sarvam_key_v1') || '';
    const params = new URLSearchParams({ voice, rate: '1', text: text.slice(0, 1100) });
    try {
      const headers: Record<string, string> = {};
      if (voice.startsWith('sarvam:') && sarvamKey) headers['x-sarvam-key'] = sarvamKey;
      const resp = await fetch(`/api/tts?${params.toString()}`, { headers });
      if (!resp.ok) throw new Error('tts failed');
      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => {
        URL.revokeObjectURL(url);
        setSpeakingId(null);
      };
      audio.play().catch(() => setSpeakingId(null));
    } catch {
      setSpeakingId(null);
    }
  };

  const advanceBead = () => {
    navigator.vibrate?.(10);
    if (decadeIdx === -1) {
      setDecadeIdx(0);
      setBead(0);
      return;
    }
    if (decadeIdx === 5) {
      setDecadeIdx(0);
      setBead(0);
      return;
    }
    if (bead < 11) {
      setBead((b) => b + 1);
    } else if (decadeIdx < 4) {
      setDecadeIdx((d) => d + 1);
      setBead(0);
    } else {
      setDecadeIdx(5);
    }
  };

  const beadLabel =
    bead === 0
      ? isMl
        ? 'രഹസ്യധ്യാനം & സ്വർഗ്ഗസ്ഥനായ പിതാവേ (1)'
        : 'Mystery Meditation & Our Father'
      : bead <= 10
        ? isMl
          ? `നന്മ നിറഞ്ഞ മറിയമേ (${bead} / 10)`
          : `Hail Mary (${bead} of 10)`
        : isMl
          ? 'ത്രിത്വസ്തുതി & ഫാത്തിമാ പ്രാർത്ഥന'
          : 'Glory Be & Fatima Prayer';

  const beadPrayerText =
    bead === 0
      ? isMl
        ? `${currentDecade?.meditationMl ?? ''}\n\n${COMMON_PRAYERS[0].textMl}`
        : `${currentDecade?.meditationEn ?? ''}\n\n${COMMON_PRAYERS[0].textEn}`
      : bead <= 10
        ? isMl
          ? COMMON_PRAYERS[1].textMl
          : COMMON_PRAYERS[1].textEn
        : isMl
          ? `${COMMON_PRAYERS[2].textMl}\n\n${FATIMA_PRAYER.textMl}`
          : `${COMMON_PRAYERS[2].textEn}\n\n${FATIMA_PRAYER.textEn}`;

  return (
    <div
      onClick={() => {
        audioRef.current?.pause();
        onClose();
      }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4 modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl h-[92dvh] sm:h-[84dvh] rounded-t-3xl sm:rounded-3xl border flex flex-col overflow-hidden shadow-2xl modal-sheet"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            {isBlush ? (
              <BlushRosaryMiniSvg className="w-6 h-6 shrink-0" />
            ) : isMatcha ? (
              <MatchaRosaryMiniSvg className="w-6 h-6 shrink-0" />
            ) : isOxford ? (
              <OxfordRosaryMiniSvg className="w-6 h-6 shrink-0" />
            ) : (
              <HeartHandshake className="w-5 h-5" style={{ color: 'var(--accent)' }} />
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
              {isMl ? 'പ്രാർത്ഥനകളും ജപമാലയും' : 'Catholic Prayers & Rosary'}
            </h2>
            {isBlush && <BlushPrayerCandleSvg className="w-6 h-6 shrink-0 opacity-90" />}
            {isMatcha && <MatchaSanctuaryLampSvg className="w-6 h-6 shrink-0 opacity-90" />}
            {isOxford && <OxfordSanctuaryLampSvg className="w-6 h-6 shrink-0 opacity-90" />}
          </div>
          <button
            onClick={() => {
              audioRef.current?.pause();
              onClose();
            }}
            className="p-2 rounded-full hover:opacity-80"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1.5 px-4 sm:px-5 py-2.5 border-b overflow-x-auto" style={{ borderColor: 'var(--border-subtle)' }}>
          {(
            [
              { id: 'rosary', label: isMl ? 'ജപമാല (Rosary)' : 'Interactive Rosary' },
              { id: 'prayers', label: isMl ? 'നിത്യപ്രാർത്ഥനകൾ' : 'Daily Prayers' },
              { id: 'stations', label: isMl ? 'കുരിശിന്റെ വഴി' : 'Stations (14)' },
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

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {tab === 'rosary' && (
            <>
              {/* Virgin Mary Header Banner */}
              <div className="relative rounded-2xl overflow-hidden border h-28 sm:h-32" style={{ borderColor: 'var(--border-subtle)' }}>
                <img
                  src="/art/devotion-mary.jpg"
                  alt="Blessed Virgin Mary"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent flex flex-col justify-end p-3.5 text-white">
                  <div className="text-[11px] uppercase tracking-wider opacity-85">
                    {isMl ? mystery.daysMl : mystery.daysEn}
                  </div>
                  <div className="font-semibold text-base sm:text-lg">
                    {isMl ? mystery.nameMl : mystery.nameEn}
                  </div>
                </div>
              </div>

              {/* Mystery Set Selector */}
              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {ROSARY_MYSTERIES.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setMystery(m);
                      setDecadeIdx(0);
                      setBead(0);
                    }}
                    className="px-2.5 py-1.5 rounded-xl border text-xs font-medium whitespace-nowrap transition"
                    style={{
                      backgroundColor: mystery.id === m.id ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      borderColor: mystery.id === m.id ? 'var(--accent)' : 'var(--border-subtle)',
                      color: mystery.id === m.id ? 'var(--accent)' : 'var(--text-secondary)',
                    }}
                  >
                    {isMl ? m.nameMl : m.nameEn}
                  </button>
                ))}
              </div>

              {/* Quick Step Tabs: Intro | 1 | 2 | 3 | 4 | 5 | Closing */}
              <div className="flex gap-1 overflow-x-auto pb-1">
                <button
                  onClick={() => setDecadeIdx(-1)}
                  className="px-2.5 py-1 rounded-lg border text-xs font-semibold shrink-0"
                  style={{
                    backgroundColor: decadeIdx === -1 ? 'var(--accent)' : 'var(--bg-surface)',
                    color: decadeIdx === -1 ? '#FFFFFF' : 'var(--text-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {isMl ? 'പ്രാരംഭം' : 'Intro'}
                </button>
                {[0, 1, 2, 3, 4].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setDecadeIdx(idx);
                      setBead(0);
                    }}
                    className="px-2.5 py-1 rounded-lg border text-xs font-semibold shrink-0"
                    style={{
                      backgroundColor: decadeIdx === idx ? 'var(--accent)' : 'var(--bg-surface)',
                      color: decadeIdx === idx ? '#FFFFFF' : 'var(--text-secondary)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    {idx + 1}
                  </button>
                ))}
                <button
                  onClick={() => setDecadeIdx(5)}
                  className="px-2.5 py-1 rounded-lg border text-xs font-semibold shrink-0"
                  style={{
                    backgroundColor: decadeIdx === 5 ? 'var(--accent)' : 'var(--bg-surface)',
                    color: decadeIdx === 5 ? '#FFFFFF' : 'var(--text-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  {isMl ? 'സമാപനം' : 'Closing'}
                </button>
              </div>

              {/* Introductory Prayers */}
              {decadeIdx === -1 && (
                <div
                  className="p-4 rounded-2xl border space-y-3"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-sm" style={{ color: 'var(--accent)' }}>
                      {isMl ? 'പ്രാരംഭ പ്രാർത്ഥനകൾ (വിശ്വാസപ്രമാണം + 1 സ്വർഗ്ഗ + 3 നന്മ + 1 ത്രിത്വ)' : 'Introductory Prayers (Creed, 1 Our Father, 3 Hail Marys, Glory Be)'}
                    </h3>
                    <button
                      onClick={() => speakPrayer('creed', isMl ? ROSARY_CREED.textMl : ROSARY_CREED.textEn)}
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0"
                      style={{
                        backgroundColor: speakingId === 'creed' ? 'var(--accent)' : 'var(--bg-surface)',
                        color: speakingId === 'creed' ? '#FFFFFF' : 'var(--text-primary)',
                      }}
                    >
                      <Volume2 className="w-3 h-3" />
                      {speakingId === 'creed' ? 'Stop' : 'Listen'}
                    </button>
                  </div>
                  <p className={`${isMl ? 'font-ml-noto' : 'font-en-serif'} text-sm leading-relaxed`}>
                    {isMl ? ROSARY_CREED.textMl : ROSARY_CREED.textEn}
                  </p>
                  <button
                    onClick={advanceBead}
                    className="w-full py-2.5 rounded-xl text-white text-sm font-medium"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    {isMl ? 'ഒന്നാം രഹസ്യത്തിലേക്ക് കടക്കുക' : 'Begin First Mystery'}
                  </button>
                </div>
              )}

              {/* Active Decade Card */}
              {currentDecade && (
                <div
                  className="p-4 rounded-2xl border space-y-3"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        {isMl ? `രഹസ്യം ${currentDecade.num} / 5` : `Mystery ${currentDecade.num} of 5`} · {currentDecade.ref}
                      </div>
                      <h3 className="font-semibold text-base mt-0.5">
                        {isMl ? currentDecade.titleMl : currentDecade.titleEn}
                      </h3>
                      <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                        {isMl ? `ഫലം: ${currentDecade.fruitMl}` : `Fruit: ${currentDecade.fruitEn}`}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setDecadeIdx(0);
                        setBead(0);
                      }}
                      className="p-1.5 rounded-lg opacity-70 hover:opacity-100"
                      title="Reset Rosary"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Full Mystery Announcement & Meditation */}
                  <div
                    className="p-3 rounded-xl border space-y-1.5"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                        {isMl ? 'രഹസ്യ ധ്യാനം' : 'Mystery Meditation'}
                      </span>
                      <button
                        onClick={() =>
                          speakPrayer(
                            `med-${currentDecade.num}`,
                            isMl ? currentDecade.meditationMl : currentDecade.meditationEn
                          )
                        }
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium"
                        style={{
                          backgroundColor: speakingId === `med-${currentDecade.num}` ? 'var(--accent)' : 'var(--bg-surface)',
                          color: speakingId === `med-${currentDecade.num}` ? '#FFFFFF' : 'var(--text-primary)',
                        }}
                      >
                        <Volume2 className="w-3 h-3" />
                        {speakingId === `med-${currentDecade.num}` ? 'Stop' : 'Listen'}
                      </button>
                    </div>
                    <p className={`${isMl ? 'font-ml-noto' : 'font-en-serif'} text-xs sm:text-sm leading-relaxed`}>
                      {isMl ? currentDecade.meditationMl : currentDecade.meditationEn}
                    </p>
                  </div>

                  {/* Interactive Beads Row */}
                  <div className="flex flex-wrap items-center gap-1.5 py-1">
                    {Array.from({ length: 12 }, (_, idx) => {
                      const done = idx < bead;
                      const active = idx === bead;
                      const isLarge = idx === 0 || idx === 11;
                      return (
                        <button
                          key={idx}
                          onClick={() => setBead(idx)}
                          className="rounded-full transition"
                          style={{
                            width: isLarge ? 18 : 13,
                            height: isLarge ? 18 : 13,
                            backgroundColor: active
                              ? 'var(--accent)'
                              : done
                                ? 'color-mix(in srgb, var(--accent) 55%, transparent)'
                                : 'var(--bg-surface)',
                            border: `2px solid ${active || done ? 'var(--accent)' : 'var(--border-subtle)'}`,
                            transform: active ? 'scale(1.2)' : 'scale(1)',
                          }}
                          title={`Bead ${idx + 1}`}
                        />
                      );
                    })}
                  </div>

                  <div className="p-3 rounded-xl space-y-2" style={{ backgroundColor: 'var(--bg-surface)' }}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        {beadLabel}
                      </span>
                      <button
                        onClick={() => speakPrayer('rosary-bead', beadPrayerText)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium"
                        style={{
                          backgroundColor: speakingId === 'rosary-bead' ? 'var(--accent)' : 'var(--bg-elevated)',
                          color: speakingId === 'rosary-bead' ? '#FFFFFF' : 'var(--text-primary)',
                        }}
                      >
                        <Volume2 className="w-3 h-3" />
                        {speakingId === 'rosary-bead' ? 'Stop' : 'Listen'}
                      </button>
                    </div>
                    <p className={`${isMl ? 'font-ml-noto' : 'font-en-serif'} text-sm leading-relaxed whitespace-pre-line`}>
                      {beadPrayerText}
                    </p>
                  </div>

                  <button
                    onClick={advanceBead}
                    className="w-full py-2.5 rounded-xl text-white text-sm font-medium flex items-center justify-center gap-2 transition hover:opacity-90"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {decadeIdx === 4 && bead === 11
                      ? isMl
                        ? 'സമാപന പ്രാർത്ഥനയിലേക്കു പോകുക'
                        : 'Go to Closing Prayers'
                      : isMl
                        ? 'അടുത്ത മണി (Next Bead)'
                        : 'Next Bead'}
                  </button>
                </div>
              )}

              {/* Closing Prayers */}
              {decadeIdx === 5 && (
                <div
                  className="p-4 rounded-2xl border space-y-3"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-sm" style={{ color: 'var(--accent)' }}>
                      {isMl ? `${hailHolyQueen.titleMl} & ${ROSARY_CONCLUDING.titleMl}` : `${hailHolyQueen.titleEn} & ${ROSARY_CONCLUDING.titleEn}`}
                    </h3>
                    <button
                      onClick={() =>
                        speakPrayer(
                          'closing',
                          isMl
                            ? `${hailHolyQueen.textMl}\n\n${ROSARY_CONCLUDING.textMl}`
                            : `${hailHolyQueen.textEn}\n\n${ROSARY_CONCLUDING.textEn}`
                        )
                      }
                      className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium shrink-0"
                      style={{
                        backgroundColor: speakingId === 'closing' ? 'var(--accent)' : 'var(--bg-surface)',
                        color: speakingId === 'closing' ? '#FFFFFF' : 'var(--text-primary)',
                      }}
                    >
                      <Volume2 className="w-3 h-3" />
                      {speakingId === 'closing' ? 'Stop' : 'Listen'}
                    </button>
                  </div>
                  <p className={`${isMl ? 'font-ml-noto' : 'font-en-serif'} text-sm leading-relaxed whitespace-pre-line`}>
                    {isMl
                      ? `${hailHolyQueen.textMl}\n\n${ROSARY_CONCLUDING.textMl}`
                      : `${hailHolyQueen.textEn}\n\n${ROSARY_CONCLUDING.textEn}`}
                  </p>
                  <button
                    onClick={advanceBead}
                    className="w-full py-2.5 rounded-xl text-white text-sm font-medium"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    {isMl ? 'ജപമാല വീണ്ടും ആരംഭിക്കുക' : 'Start Rosary Again'}
                  </button>
                </div>
              )}
            </>
          )}

          {tab === 'prayers' && (
            <div className="space-y-3">
              {COMMON_PRAYERS.map((p) => {
                const text = isMl ? p.textMl : p.textEn;
                return (
                  <div
                    key={p.id}
                    className="p-4 rounded-2xl border space-y-2"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-sm" style={{ color: 'var(--accent)' }}>
                        {isMl ? p.titleMl : p.titleEn}
                      </h3>
                      <button
                        onClick={() => speakPrayer(p.id, text)}
                        className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium"
                        style={{
                          backgroundColor: speakingId === p.id ? 'var(--accent)' : 'var(--bg-surface)',
                          color: speakingId === p.id ? '#FFFFFF' : 'var(--text-secondary)',
                        }}
                      >
                        <Volume2 className="w-3 h-3" />
                        {speakingId === p.id ? 'Stop' : 'Audio'}
                      </button>
                    </div>
                    <p className={`${isMl ? 'font-ml-noto' : 'font-en-serif'} text-sm leading-relaxed whitespace-pre-line`}>
                      {text}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'stations' && (
            <div className="space-y-2">
              {STATIONS_OF_THE_CROSS.map((s) => (
                <div
                  key={s.num}
                  className="flex items-center gap-3 p-3.5 rounded-2xl border"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {s.num}
                  </span>
                  <div className={`${isMl ? 'font-ml-noto' : 'font-en-serif'} text-sm font-medium`}>
                    {isMl ? s.ml : s.en}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
