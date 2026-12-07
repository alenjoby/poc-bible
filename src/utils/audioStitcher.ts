import type { Verse } from '../types';

export const AUDIO_CACHE_NAME = 'poc-bible-audio-v1';

export interface VerseTiming {
  verse: number;
  startSec: number;
  endSec: number;
}

export interface StitchedAudioSegment {
  bookId: number;
  chapter: number;
  startIdx: number;
  endIdx: number;
  blobUrl: string;
  totalDurationSec: number;
  timings: VerseTiming[];
}

export function buildTtsUrl(text: string, voice: string, rate: number): string {
  const params = new URLSearchParams({
    voice,
    rate: String(rate),
    text,
  });
  return `/api/tts?${params.toString()}`;
}

export async function fetchVerseAudioBuffer(
  url: string,
  signal?: AbortSignal
): Promise<ArrayBuffer> {
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      const hit = await cache.match(url);
      if (hit) {
        return await hit.arrayBuffer();
      }
    } catch {
      // Cache lookup failed; fall through to network
    }
  }

  const resp = await fetch(url, { signal });
  if (!resp.ok) {
    throw new Error(`TTS HTTP ${resp.status}`);
  }

  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      await cache.put(url, resp.clone());
    } catch {
      // Ignore cache quota write errors
    }
  }

  return await resp.arrayBuffer();
}

export async function isChapterAudioCached(urls: string[]): Promise<boolean> {
  if (typeof caches === 'undefined' || urls.length === 0) return false;
  try {
    const cache = await caches.open(AUDIO_CACHE_NAME);
    const checks = await Promise.all(urls.map((u) => cache.match(u)));
    return checks.every(Boolean);
  } catch {
    return false;
  }
}

const BITRATES_V1_L3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0];
const BITRATES_V2_L3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
const SAMPLE_RATES: Record<number, number[]> = {
  3: [44100, 48000, 32000], // MPEG 1
  2: [22050, 24000, 16000], // MPEG 2
  0: [11025, 12000, 8000], // MPEG 2.5
};

function hasTagAt(bytes: Uint8Array, pos: number, tag: string): boolean {
  if (pos + tag.length > bytes.length) return false;
  for (let i = 0; i < tag.length; i++) {
    if (bytes[pos + i] !== tag.charCodeAt(i)) return false;
  }
  return true;
}

export function parseMp3AudioData(buffer: ArrayBuffer): {
  frames: Uint8Array;
  durationSec: number;
} {
  const bytes = new Uint8Array(buffer);
  let start = 0;
  let end = bytes.length;

  // Skip leading ID3v2 header
  if (bytes.length >= 10 && bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) {
    const size =
      ((bytes[6] & 0x7f) << 21) |
      ((bytes[7] & 0x7f) << 14) |
      ((bytes[8] & 0x7f) << 7) |
      (bytes[9] & 0x7f);
    start = Math.min(bytes.length, 10 + size);
  }

  // Strip trailing ID3v1 tag ("TAG" 128 bytes)
  if (end - start >= 128 && hasTagAt(bytes, end - 128, 'TAG')) {
    end -= 128;
  }

  // Strip trailing Lyrics3 / APE if present or walk MPEG frames cleanly
  let pos = start;
  let firstAudioOffset = -1;
  let lastValidEnd = -1;
  let totalDurationSec = 0;

  while (pos + 4 <= end) {
    if (bytes[pos] !== 0xff || (bytes[pos + 1] & 0xe0) !== 0xe0) {
      pos++;
      continue;
    }

    const version = (bytes[pos + 1] >> 3) & 0x03; // 3=MPEG1, 2=MPEG2, 0=MPEG2.5
    const layer = (bytes[pos + 1] >> 1) & 0x03; // 1=Layer III
    const bitrateIdx = (bytes[pos + 2] >> 4) & 0x0f;
    const sampleIdx = (bytes[pos + 2] >> 2) & 0x03;
    const padding = (bytes[pos + 2] >> 1) & 0x01;

    const rates = SAMPLE_RATES[version];
    if (!rates || layer !== 1 || sampleIdx === 3 || bitrateIdx === 0 || bitrateIdx === 15) {
      pos++;
      continue;
    }

    const sampleRate = rates[sampleIdx];
    const bitrate = (version === 3 ? BITRATES_V1_L3[bitrateIdx] : BITRATES_V2_L3[bitrateIdx]) * 1000;
    const samplesPerFrame = version === 3 ? 1152 : 576;
    const frameLen = Math.floor(((samplesPerFrame / 8) * bitrate) / sampleRate) + padding;

    if (frameLen < 16 || pos + frameLen > end) {
      break;
    }

    // Skip Xing / Info header frames on first frame so stitched length is respected by Safari/Chrome
    const checkLimit = Math.min(pos + frameLen, pos + 44);
    let isHeaderFrame = false;
    if (firstAudioOffset === -1) {
      for (let scan = pos + 4; scan + 4 <= checkLimit; scan++) {
        if (hasTagAt(bytes, scan, 'Xing') || hasTagAt(bytes, scan, 'Info')) {
          isHeaderFrame = true;
          break;
        }
      }
    }

    if (!isHeaderFrame) {
      if (firstAudioOffset === -1) firstAudioOffset = pos;
      lastValidEnd = pos + frameLen;
      totalDurationSec += samplesPerFrame / sampleRate;
    }

    pos += frameLen;
  }

  if (firstAudioOffset !== -1 && lastValidEnd > firstAudioOffset && totalDurationSec > 0) {
    return {
      frames: bytes.subarray(firstAudioOffset, lastValidEnd),
      durationSec: totalDurationSec,
    };
  }

  // Safe fallback if stream lacked standard framing
  const fallbackSlice = bytes.subarray(start, end);
  return {
    frames: fallbackSlice,
    durationSec: Math.max(0.5, fallbackSlice.byteLength / 6000),
  };
}

export async function buildStitchedSegment(params: {
  bookId: number;
  chapter: number;
  verses: Verse[];
  startIdx: number;
  endIdx: number;
  voice: string;
  rate: number;
  signal?: AbortSignal;
}): Promise<StitchedAudioSegment | null> {
  const { bookId, chapter, verses, startIdx, endIdx, voice, rate, signal } = params;
  const safeStart = Math.max(0, startIdx);
  const safeEnd = Math.min(verses.length, endIdx);
  if (safeStart >= safeEnd) return null;

  const slice = verses.slice(safeStart, safeEnd);
  const parsed: ({ verse: number; frames: Uint8Array; durationSec: number } | null)[] = new Array(
    slice.length
  ).fill(null);

  const concurrency = 5;
  for (let i = 0; i < slice.length; i += concurrency) {
    if (signal?.aborted) return null;
    const batch = slice.slice(i, i + concurrency);
    await Promise.all(
      batch.map(async (v, offset) => {
        if (!v.text.trim() || signal?.aborted) return;
        const url = buildTtsUrl(v.text, voice, rate);
        const raw = await fetchVerseAudioBuffer(url, signal);
        if (signal?.aborted) return;
        const { frames, durationSec } = parseMp3AudioData(raw);
        parsed[i + offset] = { verse: v.v, frames, durationSec };
      })
    );
  }

  if (signal?.aborted) return null;

  const valid = parsed.filter((x): x is { verse: number; frames: Uint8Array; durationSec: number } =>
    Boolean(x && x.frames.byteLength > 0)
  );
  if (valid.length === 0) return null;

  const totalBytes = valid.reduce((sum, item) => sum + item.frames.byteLength, 0);
  const merged = new Uint8Array(totalBytes);
  const timings: VerseTiming[] = [];

  let byteOffset = 0;
  let timeCursor = 0;

  for (const item of valid) {
    merged.set(item.frames, byteOffset);
    byteOffset += item.frames.byteLength;
    const startSec = timeCursor;
    const endSec = timeCursor + item.durationSec;
    timings.push({ verse: item.verse, startSec, endSec });
    timeCursor = endSec;
  }

  const blob = new Blob([merged], { type: 'audio/mpeg' });
  const blobUrl = URL.createObjectURL(blob);

  return {
    bookId,
    chapter,
    startIdx: safeStart,
    endIdx: safeEnd,
    blobUrl,
    totalDurationSec: timeCursor,
    timings,
  };
}
