import { Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem('poc_bible_install_dismissed') === '1'
  );

  useEffect(() => {
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) return;

    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);

    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos) setShowIosHint(true);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  if (dismissed || (!deferredPrompt && !showIosHint)) return null;

  const dismiss = () => {
    setDismissed(true);
    localStorage.setItem('poc_bible_install_dismissed', '1');
  };

  const install = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const res = await deferredPrompt.userChoice;
    if (res.outcome === 'accepted') setDeferredPrompt(null);
  };

  return (
    <div
      className="mb-4 p-3 rounded-2xl border flex items-center justify-between gap-2.5 text-xs"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        borderColor: 'var(--accent)',
      }}
    >
      <div className="min-w-0">
        <div className="font-semibold" style={{ color: 'var(--accent)' }}>
          Install POC Bible App
        </div>
        <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
          {showIosHint && !deferredPrompt
            ? 'Tap Share and choose "Add to Home Screen" for offline reading.'
            : 'Add to your home screen for instant offline access.'}
        </p>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        {deferredPrompt && (
          <button
            onClick={install}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-white font-semibold"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            <Download className="w-3.5 h-3.5" />
            Install
          </button>
        )}
        <button onClick={dismiss} className="p-1 opacity-60 hover:opacity-100" title="Dismiss">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
