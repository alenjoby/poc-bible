import { Bell, BellRing, Check, Smartphone, X } from 'lucide-react';
import { useState } from 'react';
import type { DailyReminderSettings } from '../types';

interface ReminderModalProps {
  reminder: DailyReminderSettings;
  onChange: (next: DailyReminderSettings) => void;
  onSendNow: () => Promise<boolean>;
  onClose: () => void;
}

export function ReminderModal({ reminder, onChange, onSendNow, onClose }: ReminderModalProps) {
  const [statusMsg, setStatusMsg] = useState('');
  const supported = typeof window !== 'undefined' && 'Notification' in window;
  const permission = supported ? Notification.permission : 'denied';

  const enableNotifications = async () => {
    if (!supported) {
      setStatusMsg('Notifications are not supported in this browser.');
      return;
    }
    const res = await Notification.requestPermission();
    if (res === 'granted') {
      onChange({ ...reminder, enabled: true });
      setStatusMsg('Daily Word notifications enabled!');
    } else {
      setStatusMsg('Permission denied. Allow notifications in browser/phone settings.');
    }
  };

  const handleTest = async () => {
    const ok = await onSendNow();
    setStatusMsg(
      ok
        ? 'Notification sent! Check your notification bar.'
        : 'Enable notification permission first (on iPhone, install to Home Screen first).'
    );
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border overflow-hidden shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <h2 className="font-semibold text-base">Daily Verse & Lock Screen</h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4 max-h-[82dvh] overflow-y-auto text-xs sm:text-sm">
          <div
            className="p-4 rounded-2xl border space-y-3"
            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="font-semibold text-sm">Daily Word Reminder</div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                  Show today’s Malayalam/English Bible verse in your notification tray.
                </p>
              </div>
              <input
                type="checkbox"
                checked={reminder.enabled && permission === 'granted'}
                onChange={(e) => {
                  if (e.target.checked) void enableNotifications();
                  else onChange({ ...reminder, enabled: false });
                }}
                className="w-4 h-4 accent-[var(--accent)]"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
                Preferred Time
              </span>
              <input
                type="time"
                value={reminder.time}
                onChange={(e) => onChange({ ...reminder, time: e.target.value })}
                className="px-2.5 py-1.5 rounded-lg border text-xs font-medium outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
              />
            </div>

            <div className="flex gap-2 pt-1">
              {permission !== 'granted' && (
                <button
                  onClick={enableNotifications}
                  className="flex-1 py-2 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  <BellRing className="w-3.5 h-3.5" />
                  Allow Notifications
                </button>
              )}
              <button
                onClick={handleTest}
                className="flex-1 py-2 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <Check className="w-3.5 h-3.5" />
                Send Today’s Verse Now
              </button>
            </div>

            {statusMsg && (
              <p className="text-[11px] font-medium" style={{ color: 'var(--accent)' }}>
                {statusMsg}
              </p>
            )}
          </div>

          <div
            className="p-3.5 rounded-2xl border space-y-2 text-xs leading-relaxed"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--text-primary)' }}>
              <Smartphone className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              Lock Screen, Shortcuts & Widgets Info
            </div>
            <p>
              <strong>Lock Screen Audio:</strong> Works automatically whenever Audio Bible is playing (shows verse title, artwork & Play/Pause/Next on Android & iPhone lock screens).
            </p>
            <p>
              <strong>Home Screen Quick Actions:</strong> Long-press the installed POC Bible icon on Android for 1-tap shortcuts to Today’s Word, Resume Audio, and Rosary.
            </p>
            <p>
              <strong>iPhone Notifications & Widgets:</strong> On iPhone, install POC Bible to your Home Screen first to enable notifications. True Home Screen wallpaper widgets (2x2 / 4x2) require a native Android/iOS app build (e.g., wrapping this project with Capacitor later).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
