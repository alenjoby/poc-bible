import fs from 'node:fs';
import zlib from 'node:zlib';

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function generateIconPng(size, outPath) {
  const raw = Buffer.alloc((size * 4 + 1) * size);
  const cx = size / 2;
  const cy = size / 2;
  const borderPad = Math.round(size * 0.08);
  const borderW = Math.max(2, Math.round(size * 0.012));
  const crossArmW = Math.round(size * 0.095);
  const crossVTop = Math.round(size * 0.2);
  const crossVBot = Math.round(size * 0.8);
  const crossHLeft = Math.round(size * 0.28);
  const crossHRight = Math.round(size * 0.72);
  const crossHY = Math.round(size * 0.4);

  for (let y = 0; y < size; y++) {
    const rowStart = y * (size * 4 + 1);
    raw[rowStart] = 0; // filter none
    for (let x = 0; x < size; x++) {
      const idx = rowStart + 1 + x * 4;
      // Rich sacred burgundy gradient background (#8B2635 -> #5C1622)
      const t = y / size;
      let r = Math.round(139 * (1 - t) + 92 * t);
      let g = Math.round(38 * (1 - t) + 22 * t);
      let b = Math.round(53 * (1 - t) + 34 * t);

      // Subtle inner gold frame
      const inOuter = x >= borderPad && x < size - borderPad && y >= borderPad && y < size - borderPad;
      const inInner =
        x >= borderPad + borderW &&
        x < size - borderPad - borderW &&
        y >= borderPad + borderW &&
        y < size - borderPad - borderW;
      if (inOuter && !inInner) {
        r = 228;
        g = 193;
        b = 138;
      }

      // Crisp warm alabaster cross
      const inVert = Math.abs(x - cx) <= crossArmW / 2 && y >= crossVTop && y <= crossVBot;
      const inHoriz = Math.abs(y - crossHY) <= crossArmW / 2 && x >= crossHLeft && x <= crossHRight;
      if (inVert || inHoriz) {
        r = 250;
        g = 247;
        b = 242;
      }

      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
      raw[idx + 3] = 255;
    }
  }

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const idat = zlib.deflateSync(raw, { level: 9 });
  const png = Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
  fs.writeFileSync(outPath, png);
}

generateIconPng(180, 'public/apple-touch-icon.png');
generateIconPng(192, 'public/icon-192.png');
generateIconPng(512, 'public/icon-512.png');
console.log('Generated PNG icons: apple-touch-icon.png, icon-192.png, icon-512.png');
