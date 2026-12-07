import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const SIZE = 192;

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  const crc = crc32(Buffer.concat([typeBuf, data]));
  crcBuf.writeUInt32BE(crc, 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    const rowOff = y * (width * 4 + 1);
    raw[rowOff] = 0;
    rgba.copy(raw, rowOff + 1, y * width * 4, (y + 1) * width * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function blend(dst, idx, r, g, b, a) {
  if (a <= 0) return;
  const sa = a;
  const da = dst[idx + 3] / 255;
  const outA = sa + da * (1 - sa);
  if (outA <= 0) return;
  dst[idx] = Math.round((r * sa + dst[idx] * da * (1 - sa)) / outA);
  dst[idx + 1] = Math.round((g * sa + dst[idx + 1] * da * (1 - sa)) / outA);
  dst[idx + 2] = Math.round((b * sa + dst[idx + 2] * da * (1 - sa)) / outA);
  dst[idx + 3] = Math.round(outA * 255);
}

function sdRoundedBox(px, py, cx, cy, hw, hh, r) {
  const qx = Math.abs(px - cx) - hw + r;
  const qy = Math.abs(py - cy) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function drawRoundedRect(buf, cx, cy, w, h, r, hex, alpha = 1) {
  const [cr, cg, cb] = hexToRgb(hex);
  const hw = w / 2;
  const hh = h / 2;
  const minX = Math.max(0, Math.floor(cx - hw - 2));
  const maxX = Math.min(SIZE - 1, Math.ceil(cx + hw + 2));
  const minY = Math.max(0, Math.floor(cy - hh - 2));
  const maxY = Math.min(SIZE - 1, Math.ceil(cy + hh + 2));
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const d = sdRoundedBox(x + 0.5, y + 0.5, cx, cy, hw, hh, r);
      const cov = Math.max(0, Math.min(1, 0.5 - d));
      if (cov > 0) blend(buf, (y * SIZE + x) * 4, cr, cg, cb, cov * alpha);
    }
  }
}

function drawCircle(buf, cx, cy, rad, hex, alpha = 1) {
  const [cr, cg, cb] = hexToRgb(hex);
  const minX = Math.max(0, Math.floor(cx - rad - 2));
  const maxX = Math.min(SIZE - 1, Math.ceil(cx + rad + 2));
  const minY = Math.max(0, Math.floor(cy - rad - 2));
  const maxY = Math.min(SIZE - 1, Math.ceil(cy + rad + 2));
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) - rad;
      const cov = Math.max(0, Math.min(1, 0.5 - d));
      if (cov > 0) blend(buf, (y * SIZE + x) * 4, cr, cg, cb, cov * alpha);
    }
  }
}

function renderIcon(cfg) {
  const buf = Buffer.alloc(SIZE * SIZE * 4);

  // Outer squircle canvas
  drawRoundedRect(buf, 96, 96, 184, 184, 42, cfg.bg, 1);

  // Subtle pattern for Blush (dot grid) or Matcha (linen grid)
  if (cfg.pattern === 'dots') {
    for (let y = 26; y <= 166; y += 20) {
      for (let x = 26; x <= 166; x += 20) {
        drawCircle(buf, x, y, 2.2, cfg.accent, 0.2);
      }
    }
  } else if (cfg.pattern === 'grid') {
    for (let g = 24; g <= 168; g += 24) {
      drawRoundedRect(buf, 96, g, 164, 1.2, 0, cfg.accent, 0.12);
      drawRoundedRect(buf, g, 96, 1.2, 164, 0, cfg.accent, 0.12);
    }
  }

  // Subtle outer hairline border
  drawRoundedRect(buf, 96, 96, 174, 174, 38, cfg.border, 0.22);
  drawRoundedRect(buf, 96, 96, 168, 168, 35, cfg.bg, 1);

  if (cfg.pattern === 'dots') {
    for (let y = 28; y <= 164; y += 20) {
      for (let x = 28; x <= 164; x += 20) {
        drawCircle(buf, x, y, 2.0, cfg.accent, 0.18);
      }
    }
  }

  // Bible book shadow
  drawRoundedRect(buf, 100, 101, 98, 122, 16, '#000000', 0.12);
  // Book cover
  drawRoundedRect(buf, 96, 96, 98, 122, 16, cfg.book, 1);
  // Spine stripe
  drawRoundedRect(buf, 60, 96, 16, 122, 8, cfg.spine, 1);
  // Pages right edge
  drawRoundedRect(buf, 138, 96, 8, 106, 4, cfg.pages, 0.92);

  // Cross emblem on cover
  drawRoundedRect(buf, 101, 96, 10, 56, 5, cfg.cross, 1);
  drawRoundedRect(buf, 101, 86, 38, 10, 5, cfg.cross, 1);

  // Ribbon tail at bottom
  drawRoundedRect(buf, 118, 159, 14, 20, 4, cfg.ribbon, 1);

  // Theme-specific tiny charm badge at top-right
  if (cfg.charm) {
    drawCircle(buf, 142, 46, 16, cfg.charmBg, 1);
    drawCircle(buf, 142, 46, 8, cfg.charmDot, 1);
  }

  return encodePng(SIZE, SIZE, buf);
}

const THEMES = {
  paper: {
    bg: '#FAF7F2',
    border: '#8B2635',
    accent: '#8B2635',
    book: '#8B2635',
    spine: '#661A25',
    pages: '#F6EFE4',
    cross: '#F3D299',
    ribbon: '#D49B54',
  },
  sepia: {
    bg: '#F4ECD8',
    border: '#7A2E1D',
    accent: '#7A2E1D',
    book: '#7A2E1D',
    spine: '#5A2013',
    pages: '#FAF2E1',
    cross: '#F0CFA0',
    ribbon: '#C28532',
  },
  slate: {
    bg: '#141619',
    border: '#D49B54',
    accent: '#D49B54',
    book: '#232830',
    spine: '#181C22',
    pages: '#E7E2D8',
    cross: '#D49B54',
    ribbon: '#D49B54',
  },
  amoled: {
    bg: '#060607',
    border: '#D49B54',
    accent: '#D49B54',
    book: '#141418',
    spine: '#0B0B0E',
    pages: '#E5E0D5',
    cross: '#E6B86A',
    ribbon: '#D49B54',
  },
  blush: {
    bg: '#FFFBF6',
    border: '#D96B8A',
    accent: '#D96B8A',
    pattern: 'dots',
    book: '#E57A98',
    spine: '#C65476',
    pages: '#FFF8F0',
    cross: '#FFFFFF',
    ribbon: '#F6B8C8',
    charm: true,
    charmBg: '#FFF0F3',
    charmDot: '#D96B8A',
  },
  matcha: {
    bg: '#F3F6EF',
    border: '#3E6B4C',
    accent: '#3E6B4C',
    pattern: 'grid',
    book: '#3E6B4C',
    spine: '#2B4F37',
    pages: '#FCFDF9',
    cross: '#E7D5A3',
    ribbon: '#C28532',
    charm: true,
    charmBg: '#E7EFE2',
    charmDot: '#C28532',
  },
};

const outDir = path.join(process.cwd(), 'public', 'icons');
fs.mkdirSync(outDir, { recursive: true });

for (const [id, cfg] of Object.entries(THEMES)) {
  const png = renderIcon(cfg);
  const outPath = path.join(outDir, `notif-${id}.png`);
  fs.writeFileSync(outPath, png);
  console.log(`Generated ${outPath} (${png.length} bytes)`);
}
