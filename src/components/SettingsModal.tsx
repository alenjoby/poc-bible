import { Sparkles, Type, X } from 'lucide-react';
import type { MlFont, ReaderSettings, ReadingMode, ThemeId } from '../types';
import { BlushBibleLogoSvg } from './BlushJournalSvgs';
import { MatchaBibleLogoSvg } from './MatchaSageSvgs';
import { OxfordBibleLogoSvg } from './OxfordNavySvgs';

interface SettingsModalProps {
  settings: ReaderSettings;
  onChange: (next: ReaderSettings) => void;
  onClose: () => void;
}

const THEMES: { id: ThemeId; name: string; bg: string; fg: string }[] = [
  { id: 'paper', name: 'Alabaster', bg: '#FAF7F2', fg: '#1C1917' },
  { id: 'sepia', name: 'Sepia', bg: '#F4ECD8', fg: '#2C221E' },
  { id: 'slate', name: 'Slate', bg: '#141619', fg: '#EAE6DF' },
  { id: 'amoled', name: 'AMOLED', bg: '#060607', fg: '#E7E5E4' },
];

export function SettingsModal({ settings, onChange, onClose }: SettingsModalProps) {
  const update = (patch: Partial<ReaderSettings>) => onChange({ ...settings, ...patch });

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs p-0 sm:p-4 modal-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border overflow-hidden shadow-2xl modal-sheet"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            <Type className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <h2 className="font-semibold text-base">Reading Studio</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-5 max-h-[78dvh] overflow-y-auto">
          {/* Themes */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Reading Theme
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => update({ theme: t.id })}
                  className="py-2.5 rounded-xl border text-xs font-semibold transition"
                  style={{
                    backgroundColor: t.bg,
                    color: t.fg,
                    borderColor: settings.theme === t.id ? 'var(--accent)' : 'var(--border-subtle)',
                    boxShadow: settings.theme === t.id ? '0 0 0 2px var(--accent)' : 'none',
                  }}
                >
                  {t.name}
                </button>
              ))}
            </div>

            {/* Designer Journal Themes */}
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-muted)' }}>
                <Sparkles className="w-3 h-3" style={{ color: 'var(--accent)' }} />
                Journal Editions
              </div>
              <button
                onClick={() => update({ theme: 'blush' })}
                className="w-full p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition"
                style={{
                  backgroundColor: '#FFFBF6',
                  backgroundImage: 'radial-gradient(rgba(217, 107, 138, 0.2) 1.15px, transparent 1.15px)',
                  backgroundSize: '14px 14px',
                  color: '#3A2D2E',
                  borderColor: settings.theme === 'blush' ? '#D96B8A' : 'rgba(217, 107, 138, 0.28)',
                  boxShadow: settings.theme === 'blush' ? '0 0 0 2px #D96B8A' : 'none',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <BlushBibleLogoSvg className="w-8 h-8 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold leading-tight" style={{ color: '#B84D6C' }}>
                      Blush Dot Journal
                    </div>
                    <div className="text-[11px] truncate" style={{ color: '#6E585B' }}>
                      Cute dot-grid paper, handwritten fonts, sticky notes & stickers
                    </div>
                  </div>
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0"
                  style={{
                    backgroundColor: settings.theme === 'blush' ? '#D96B8A' : '#FFF0F3',
                    color: settings.theme === 'blush' ? '#FFFFFF' : '#B84D6C',
                  }}
                >
                  {settings.theme === 'blush' ? 'Active' : 'Try'}
                </span>
              </button>

              <button
                onClick={() => update({ theme: 'matcha' })}
                className="w-full p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition"
                style={{
                  backgroundColor: '#F3F6EF',
                  backgroundImage:
                    'linear-gradient(rgba(62, 107, 76, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(62, 107, 76, 0.045) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                  color: '#1F2A22',
                  borderColor: settings.theme === 'matcha' ? '#3E6B4C' : 'rgba(62, 107, 76, 0.26)',
                  boxShadow: settings.theme === 'matcha' ? '0 0 0 2px #3E6B4C' : 'none',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <MatchaBibleLogoSvg className="w-8 h-8 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold leading-tight" style={{ color: '#2B4F37' }}>
                      Matcha Sage
                    </div>
                    <div className="text-[11px] truncate" style={{ color: '#4C5E50' }}>
                      Botanical linen paper, Fraunces serif & herbarium margin notes
                    </div>
                  </div>
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0"
                  style={{
                    backgroundColor: settings.theme === 'matcha' ? '#3E6B4C' : '#E7EFE2',
                    color: settings.theme === 'matcha' ? '#FFFFFF' : '#2B4F37',
                  }}
                >
                  {settings.theme === 'matcha' ? 'Active' : 'Try'}
                </span>
              </button>

              <button
                onClick={() => update({ theme: 'oxford' })}
                className="w-full p-3 rounded-2xl border text-left flex items-center justify-between gap-3 transition"
                style={{
                  backgroundColor: '#0D1524',
                  backgroundImage:
                    'linear-gradient(rgba(197, 160, 89, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(197, 160, 89, 0.03) 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                  color: '#F1EFEA',
                  borderColor: settings.theme === 'oxford' ? '#C5A059' : 'rgba(197, 160, 89, 0.28)',
                  boxShadow: settings.theme === 'oxford' ? '0 0 0 2px #C5A059' : 'none',
                }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <OxfordBibleLogoSvg className="w-8 h-8 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold leading-tight" style={{ color: '#E2C483' }}>
                      Oxford Navy
                    </div>
                    <div className="text-[11px] truncate" style={{ color: '#94A3B8' }}>
                      Archival midnight navy, antique brass rule & Cormorant editorial serif
                    </div>
                  </div>
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0"
                  style={{
                    backgroundColor: settings.theme === 'oxford' ? '#C5A059' : '#162238',
                    color: settings.theme === 'oxford' ? '#0D1524' : '#E2C483',
                  }}
                >
                  {settings.theme === 'oxford' ? 'Active' : 'Try'}
                </span>
              </button>
            </div>
          </div>

          {/* Language Mode */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Bible Language Mode
            </label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {(
                [
                  { id: 'ml', label: 'മലയാളം (POC)' },
                  { id: 'en', label: 'English (CPDV)' },
                ] as { id: ReadingMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => update({ mode: m.id })}
                  className="py-2.5 px-3 rounded-xl border text-xs font-medium transition"
                  style={{
                    backgroundColor: settings.mode === m.id ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                    borderColor: settings.mode === m.id ? 'var(--accent)' : 'var(--border-subtle)',
                    color: settings.mode === m.id ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Malayalam Font */}
          {settings.mode === 'ml' && (
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Malayalam Typeface
              </label>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {(
                  [
                    { id: 'noto', label: 'Noto Sans', cls: 'font-ml-noto' },
                    { id: 'manjari', label: 'Manjari', cls: 'font-ml-manjari' },
                  ] as { id: MlFont; label: string; cls: string }[]
                ).map((f) => (
                  <button
                    key={f.id}
                    onClick={() => update({ mlFont: f.id })}
                    className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition ${f.cls}`}
                    style={{
                      backgroundColor: settings.mlFont === f.id ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                      borderColor: settings.mlFont === f.id ? 'var(--accent)' : 'var(--border-subtle)',
                      color: settings.mlFont === f.id ? 'var(--accent)' : 'var(--text-primary)',
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Font Size */}
          <div>
            <div className="flex justify-between text-xs font-medium mb-1.5">
              <span style={{ color: 'var(--text-muted)' }}>FONT SIZE</span>
              <span>{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min={14}
              max={26}
              step={1}
              value={settings.fontSize}
              onChange={(e) => update({ fontSize: Number(e.target.value) })}
              className="w-full accent-[var(--accent)]"
            />
          </div>

          {/* Line Height */}
          <div>
            <div className="flex justify-between text-xs font-medium mb-1.5">
              <span style={{ color: 'var(--text-muted)' }}>LINE SPACING</span>
              <span>{settings.lineHeight.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={1.55}
              max={2.1}
              step={0.05}
              value={settings.lineHeight}
              onChange={(e) => update({ lineHeight: Number(e.target.value) })}
              className="w-full accent-[var(--accent)]"
            />
          </div>

          {/* Section Headings Toggle */}
          {settings.mode === 'ml' && (
            <label className="flex items-center justify-between py-1 cursor-pointer">
              <span className="text-sm font-medium">Show Section Headings</span>
              <input
                type="checkbox"
                checked={settings.showSectionTitles}
                onChange={(e) => update({ showSectionTitles: e.target.checked })}
                className="w-4 h-4 accent-[var(--accent)]"
              />
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
