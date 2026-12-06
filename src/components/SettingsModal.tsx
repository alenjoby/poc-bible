import { Type, X } from 'lucide-react';
import type { MlFont, ReaderSettings, ReadingMode, ThemeId } from '../types';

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
