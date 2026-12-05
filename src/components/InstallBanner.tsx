import { CheckCircle2, Download, Loader2, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type InstallStatus = 'idle' | 'prompting' | 'installing' | 'installed';

export function InstallBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIos, setIsIos] = useState(false);
  const [isIosChrome, setIsIosChrome] = useState(false);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [status, setStatus] = useState<InstallStatus>('idle');
  const [elapsedSec, setElapsedSec] = useState(0);
  const [dismissed, setDismissed] = useState(
    () => localStorage.getItem('poc_bible_install_dismissed') === '1'
  );
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const isStandalone =
      window.matchMedia?.('(display-mode: standalone)').matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (isStandalone) {
      setDismissed(true);
      return;
    }

    const ua = navigator.userAgent;
    const iosDetected =
      /iphone|ipad|ipod/i.test(ua) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    setIsIos(iosDetected);
    setIsIosChrome(iosDetected && /CriOS/i.test(ua));

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const onAppInstalled = () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      setStatus('installed');
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  if (dismissed) return null;
  if (!deferredPrompt && !isIos && status === 'idle') return null;

  const dismiss = () => {
    setDismissed(true);
    localStorage.setItem('poc_bible_install_dismissed', '1');
  };

  const handleInstallClick = async () => {
    if (isIos && !deferredPrompt) {
      setShowIosGuide(true);
      return;
    }
    if (!deferredPrompt) return;

    setStatus('prompting');
    await deferredPrompt.prompt();
    const res = await deferredPrompt.userChoice;

    if (res.outcome === 'accepted') {
      setStatus('installing');
      setElapsedSec(0);
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = window.setInterval(() => {
        setElapsedSec((prev) => {
          const next = prev + 1;
          // Some Android browsers finish WebAPK install silently without firing appinstalled
          if (next >= 18) {
            if (timerRef.current) window.clearInterval(timerRef.current);
            setStatus('installed');
          }
          return next;
        });
      }, 1000);
    } else {
      setStatus('idle');
    }
  };

  const progressPct = Math.min(95, Math.round((elapsedSec / 15) * 100));

  return (
    <>
      <div
        className="mb-4 p-3.5 rounded-2xl border text-xs space-y-2.5"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: status === 'installed' ? '#1F7A4C' : 'var(--accent)',
        }}
      >
        <div className="flex items-center justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            {status === 'installed' ? (
              <div className="flex items-center gap-1.5 font-semibold" style={{ color: '#1F7A4C' }}>
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>POC Bible Installed!</span>
              </div>
            ) : status === 'installing' ? (
              <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent)' }}>
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                <span>Installing POC Bible... ({elapsedSec}s)</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--accent)' }}>
                <Smartphone className="w-4 h-4 shrink-0" />
                <span>Install POC Bible App</span>
              </div>
            )}

            <p className="text-[11px] mt-0.5 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {status === 'installed'
                ? 'Look for the POC Bible icon on your Home Screen or App Drawer to open it offline anytime.'
                : status === 'installing'
                  ? 'Android is packaging the app icon (usually 5 to 15 seconds). Keep this tab open until done.'
                  : isIos && !deferredPrompt
                    ? 'Works like a native iPhone app with full offline reading.'
                    : 'Install on your phone for instant offline reading & audio.'}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {status === 'idle' && (
              <button
                onClick={handleInstallClick}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full text-white font-semibold transition hover:opacity-90"
                style={{ backgroundColor: 'var(--accent)' }}
              >
                <Download className="w-3.5 h-3.5" />
                {isIos && !deferredPrompt ? 'Install on iPhone' : 'Install'}
              </button>
            )}
            <button onClick={dismiss} className="p-1 opacity-60 hover:opacity-100" title="Dismiss">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {status === 'installing' && (
          <div className="space-y-1">
            <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
              <div
                className="h-full transition-all duration-500 rounded-full"
                style={{ width: `${Math.max(12, progressPct)}%`, backgroundColor: 'var(--accent)' }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Step-by-Step iPhone / iPad Install Modal */}
      {showIosGuide && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4">
          <div
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border p-5 space-y-4 shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <img src="/apple-touch-icon.png" alt="POC Bible" className="w-8 h-8 rounded-lg" />
                <div>
                  <h3 className="font-semibold text-sm">Install on iPhone / iPad</h3>
                  <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Takes less than 10 seconds
                  </p>
                </div>
              </div>
              <button onClick={() => setShowIosGuide(false)} className="p-1.5 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIosChrome && (
              <div
                className="p-2.5 rounded-xl text-xs"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                Tip: In iPhone Chrome, tap the Share icon in the top-right address bar (or open pocbible.vercel.app in Safari).
              </div>
            )}

            <ol className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-3">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  1
                </span>
                <div className="pt-0.5">
                  Tap the <span className="inline-flex items-center gap-1 font-semibold"><Share className="w-3.5 h-3.5" /> Share</span> button at the {isIosChrome ? 'top-right' : 'bottom'} of your browser.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  2
                </span>
                <div className="pt-0.5">
                  Scroll down and tap <span className="inline-flex items-center gap-1 font-semibold"><PlusSquare className="w-3.5 h-3.5" /> Add to Home Screen</span>.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 text-white"
                  style={{ backgroundColor: 'var(--accent)' }}
                >
                  3
                </span>
                <div className="pt-0.5">
                  Tap <span className="font-semibold">Add</span> at the top-right. POC Bible will appear instantly on your Home Screen!
                </div>
              </li>
            </ol>

            <button
              onClick={() => {
                setShowIosGuide(false);
                setStatus('installed');
              }}
              className="w-full py-2.5 rounded-xl text-white text-sm font-semibold"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              Done, I Added It
            </button>
          </div>
        </div>
      )}
    </>
  );
}
