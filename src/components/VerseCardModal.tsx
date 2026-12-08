import { Check, Download, Link2, MessageCircle, Share2, Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { GALLERY_ARTWORKS } from '../data/chapterArt';
import type { ReadingMode } from '../types';
import type { ParallelVerse } from '../utils/parallelVerses';

interface VerseCardModalProps {
  bookId: number;
  bookEn: string;
  bookMl: string;
  chapter: number;
  defaultMode: ReadingMode;
  characterImage: string;
  verseNum: number;
  verseText: string;
  parallelVerse?: ParallelVerse;
  onClose: () => void;
}

const SOLID_THEMES = [
  { id: 'alabaster', name: 'Alabaster', bg: '#FAF7F2', bg2: '#EFE8DC', text: '#1C1917', accent: '#8B2635' },
  { id: 'burgundy', name: 'Burgundy', bg: '#5C1622', bg2: '#2E0A11', text: '#FAF7F2', accent: '#E8C58E' },
  { id: 'midnight', name: 'Midnight', bg: '#12151C', bg2: '#07080C', text: '#F4F1EA', accent: '#D49B54' },
  { id: 'forest', name: 'Olive', bg: '#1E2D24', bg2: '#101A14', text: '#F4F3EE', accent: '#C8B273' },
  { id: 'galilee', name: 'Galilee', bg: '#1C2B3A', bg2: '#0E1722', text: '#F3F6FA', accent: '#E2B46D' },
] as const;

const RATIOS = [
  { id: 'story', label: 'Story 9:16', w: 1080, h: 1920, aspect: 'aspect-[9/16] max-w-[185px]' },
  { id: 'portrait', label: 'Post 4:5', w: 1080, h: 1350, aspect: 'aspect-[4/5] max-w-[225px]' },
  { id: 'square', label: 'Square 1:1', w: 1080, h: 1080, aspect: 'aspect-square max-w-[225px]' },
] as const;

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function VerseCardModal({
  bookId,
  bookEn,
  bookMl,
  chapter: sourceChapter,
  defaultMode,
  characterImage,
  verseNum: sourceVerse,
  verseText,
  parallelVerse,
  onClose,
}: VerseCardModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [bgType, setBgType] = useState<'art' | 'solid'>('art');
  const [selectedArtUrl, setSelectedArtUrl] = useState<string>(characterImage);
  const [solidTheme, setSolidTheme] = useState<(typeof SOLID_THEMES)[number]>(SOLID_THEMES[0]);
  const [ratio, setRatio] = useState<(typeof RATIOS)[number]>(RATIOS[0]);
  const [requestedMode, setLangMode] = useState<ReadingMode>(defaultMode);
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareStatus, setShareStatus] = useState('');

  const other = requestedMode !== defaultMode ? parallelVerse : undefined;
  const langMode = other ? requestedMode : defaultMode;
  const chapter = other?.chapter ?? sourceChapter;
  const verseNum = other?.verse ?? sourceVerse;
  const text = other?.text ?? verseText;
  const bookLabel = langMode === 'ml' ? bookMl : bookEn;
  const deepLink = `${window.location.origin}/?book=${bookId}&ch=${chapter}&v=${verseNum}&lang=${langMode}`;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = ratio.w;
    const H = ratio.h;
    canvas.width = W;
    canvas.height = H;

    const textColor = bgType === 'art' ? '#FAF7F2' : solidTheme.text;
    const accentColor = bgType === 'art' ? '#E8C58E' : solidTheme.accent;

    const drawContent = (artImg?: HTMLImageElement) => {
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, bgType === 'art' ? '#141210' : solidTheme.bg);
      grad.addColorStop(1, bgType === 'art' ? '#2A1D16' : solidTheme.bg2);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      if (artImg) {
        const scale = Math.max(W / artImg.width, H / artImg.height);
        const dw = artImg.width * scale;
        const dh = artImg.height * scale;
        ctx.drawImage(artImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
        const overlay = ctx.createLinearGradient(0, 0, 0, H);
        overlay.addColorStop(0, 'rgba(10, 8, 6, 0.5)');
        overlay.addColorStop(0.5, 'rgba(10, 8, 6, 0.65)');
        overlay.addColorStop(1, 'rgba(10, 8, 6, 0.84)');
        ctx.fillStyle = overlay;
        ctx.fillRect(0, 0, W, H);
      }

      ctx.strokeStyle = accentColor;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 3;
      ctx.strokeRect(52, 52, W - 104, H - 104);
      ctx.globalAlpha = 1;

      ctx.fillStyle = accentColor;
      ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('POC BIBLE · HOLY SCRIPTURE', W / 2, 138);
      ctx.fillRect(W / 2 - 26, 170, 52, 3);

      const maxW = W - 180;
      const fontSize = ratio.id === 'square' ? 36 : 42;
      ctx.fillStyle = textColor;
      ctx.font =
        langMode === 'ml'
          ? `500 ${fontSize}px "Noto Sans Malayalam", sans-serif`
          : `italic 400 ${fontSize + 2}px "Newsreader", Georgia, serif`;

      const lines =
        langMode === 'ml'
          ? wrapText(ctx, text, maxW)
          : wrapText(ctx, `"${text}"`, maxW);

      const lineGap = Math.round(fontSize * 1.55);
      const blockHeight = lines.length * lineGap;
      let y = Math.max(270, (H - blockHeight) / 2 + 24);

      for (const line of lines) {
        ctx.fillText(line, W / 2, y);
        y += lineGap;
      }

      ctx.fillStyle = accentColor;
      ctx.font = '600 32px "Noto Sans Malayalam", "Plus Jakarta Sans", sans-serif';
      const refLabel =
        langMode === 'ml' ? `${bookMl} ${chapter}:${verseNum}` : `${bookEn} ${chapter}:${verseNum}`;
      ctx.fillText(refLabel, W / 2, H - 125);
    };

    if (bgType === 'art' && selectedArtUrl) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => drawContent(img);
      img.onerror = () => drawContent();
      img.src = selectedArtUrl;
    } else {
      drawContent();
    }
  }, [bgType, selectedArtUrl, solidTheme, ratio, langMode, bookEn, bookMl, chapter, verseNum, text]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setBgType('art');
    setSelectedArtUrl(url);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `${bookEn.replace(/\s+/g, '-')}-${chapter}-${verseNum}-${ratio.id}.png`;
    a.click();
  };

  const getCanvasBlob = (): Promise<Blob | null> => {
    const canvas = canvasRef.current;
    if (!canvas) return Promise.resolve(null);
    return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'));
  };

  const shareImageFile = async (fallbackToWhatsAppWeb = false) => {
    const blob = await getCanvasBlob();
    if (!blob) return;

    const fileName = `${bookEn.replace(/\s+/g, '-')}-${chapter}-${verseNum}.png`;
    const file = new File([blob], fileName, { type: 'image/png' });

    // 1. Mobile / supported browsers: share the actual PNG image file directly
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({
          files: [file],
          title: `${bookLabel} ${chapter}:${verseNum}`,
        });
        return;
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') return;
      }
    }

    // 2. Desktop fallback: copy PNG to clipboard + download PNG so user can paste straight into WhatsApp Web / IG
    let copiedImg = false;
    try {
      if (navigator.clipboard && 'ClipboardItem' in window) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        copiedImg = true;
      }
    } catch {
      // clipboard image write not supported
    }

    handleDownload();
    setShareStatus(
      copiedImg
        ? 'Image copied & downloaded! Paste (Ctrl+V) in WhatsApp / IG.'
        : 'Image saved! Attach the downloaded PNG in WhatsApp / IG.'
    );
    window.setTimeout(() => setShareStatus(''), 4000);

    if (fallbackToWhatsAppWeb && !copiedImg) {
      window.open('https://web.whatsapp.com/', '_blank', 'noopener,noreferrer');
    }
  };

  const handleNativeShare = () => void shareImageFile(false);
  const handleWhatsAppShare = () => void shareImageFile(true);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(deepLink);
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-xs p-0 sm:p-4 modal-backdrop">
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border overflow-hidden shadow-2xl flex flex-col max-h-[94dvh] modal-sheet"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <h3 className="font-semibold text-sm">Share Verse Studio</h3>
          <button onClick={onClose} className="p-1.5 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 sm:p-4 overflow-y-auto space-y-3">
          {/* Preview Canvas */}
          <div className="flex justify-center">
            <canvas
              ref={canvasRef}
              className={`w-full ${ratio.aspect} rounded-2xl shadow-lg border`}
              style={{ borderColor: 'var(--border-subtle)' }}
            />
          </div>

          {/* Aspect Ratio + Language */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {RATIOS.map((r) => (
              <button
                key={r.id}
                onClick={() => setRatio(r)}
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold transition"
                style={{
                  backgroundColor: ratio.id === r.id ? 'var(--accent)' : 'var(--bg-surface)',
                  color: ratio.id === r.id ? '#FFFFFF' : 'var(--text-secondary)',
                }}
              >
                {r.label}
              </button>
            ))}
            <span className="opacity-30">|</span>
            {(['ml', 'en'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setLangMode(m)}
                disabled={m !== defaultMode && !parallelVerse}
                title={m !== defaultMode && !parallelVerse ? 'No verified parallel verse available' : undefined}
                className="px-2.5 py-1 rounded-full text-[11px] font-semibold transition disabled:opacity-40"
                style={{
                  backgroundColor: langMode === m ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  color: langMode === m ? 'var(--accent)' : 'var(--text-secondary)',
                }}
              >
                {m === 'ml' ? 'മല' : 'EN'}
              </button>
            ))}
          </div>

          {/* 12 Sacred Art Backgrounds + Upload Own Photo */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                Sacred Art Gallery (12 Free)
              </span>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <Upload className="w-3 h-3" />
                My Photo
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1.5">
              {GALLERY_ARTWORKS.map((art) => {
                const active = bgType === 'art' && selectedArtUrl === art.image;
                return (
                  <button
                    key={art.id}
                    onClick={() => {
                      setBgType('art');
                      setSelectedArtUrl(art.image);
                    }}
                    className="shrink-0 w-14 flex flex-col items-center gap-1"
                  >
                    <img
                      src={art.image}
                      alt={art.label}
                      className="w-14 h-10 object-cover rounded-lg border-2 transition"
                      style={{
                        borderColor: active ? 'var(--accent)' : 'transparent',
                      }}
                    />
                    <span className="text-[10px] truncate w-full text-center" style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}>
                      {art.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimal Solid Themes */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {SOLID_THEMES.map((t) => {
              const active = bgType === 'solid' && solidTheme.id === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setBgType('solid');
                    setSolidTheme(t);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium border transition"
                  style={{
                    backgroundColor: t.bg,
                    color: t.text,
                    borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                    boxShadow: active ? '0 0 0 2px var(--accent)' : 'none',
                  }}
                >
                  {t.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Share Actions */}
        <div className="p-3 sm:p-4 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
          {shareStatus && (
            <div
              className="text-[11px] font-medium text-center px-2.5 py-1.5 rounded-lg"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              {shareStatus}
            </div>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleNativeShare}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-xs font-semibold transition hover:opacity-90"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Image
            </button>
            <button
              onClick={handleWhatsAppShare}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-white text-xs font-semibold transition hover:opacity-90"
              style={{ backgroundColor: '#1F7A4C' }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp Image
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-medium transition hover:opacity-85"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <Download className="w-3.5 h-3.5" />
              Save PNG
            </button>
            <button
              onClick={handleCopyLink}
              className="flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-medium transition hover:opacity-85"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
              {copiedLink ? 'Link Copied' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
