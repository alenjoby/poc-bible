import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

export const EDGE_VOICES = [
  { id: 'ml-IN-SobhanaNeural', name: 'Sobhana (Edge Free)', lang: 'ml', gender: 'Female', region: 'Kerala', provider: 'edge' },
  { id: 'ml-IN-MidhunNeural', name: 'Midhun (Edge Free)', lang: 'ml', gender: 'Male', region: 'Kerala', provider: 'edge' },
  { id: 'sarvam:ritu', name: 'Ritu (Sarvam Bulbul V3 - Best ML)', lang: 'ml', gender: 'Female', region: 'India', provider: 'sarvam' },
  { id: 'sarvam:shubh', name: 'Shubh (Sarvam Bulbul V3 - Best ML)', lang: 'ml', gender: 'Male', region: 'India', provider: 'sarvam' },
  { id: 'sarvam:simran', name: 'Simran (Sarvam Bulbul V3)', lang: 'ml', gender: 'Female', region: 'India', provider: 'sarvam' },
  { id: 'en-US-AriaNeural', name: 'Aria', lang: 'en', gender: 'Female', region: 'US', provider: 'edge' },
  { id: 'en-US-GuyNeural', name: 'Guy', lang: 'en', gender: 'Male', region: 'US', provider: 'edge' },
  { id: 'en-GB-SoniaNeural', name: 'Sonia', lang: 'en', gender: 'Female', region: 'UK', provider: 'edge' },
  { id: 'en-GB-RyanNeural', name: 'Ryan', lang: 'en', gender: 'Male', region: 'UK', provider: 'edge' },
  { id: 'en-IN-NeerjaNeural', name: 'Neerja', lang: 'en', gender: 'Female', region: 'India', provider: 'edge' },
  { id: 'en-IN-PrabhatNeural', name: 'Prabhat', lang: 'en', gender: 'Male', region: 'India', provider: 'edge' },
];

const VALID_VOICE_IDS = new Set(EDGE_VOICES.map((v) => v.id));
const audioCache = new Map();
const MAX_CACHE = 180;

/**
 * Converts legacy Malayalam ZWJ chillu sequences (from older scraped Unicode texts)
 * to modern atomic chillu characters so TTS engines pronounce them naturally.
 */
function normalizeMalayalamForTts(text) {
  return text
    .replace(/ണ്‍/g, 'ൺ')
    .replace(/ന്‍/g, 'ൻ')
    .replace(/ര്‍/g, 'ർ')
    .replace(/ല്‍/g, 'ൽ')
    .replace(/ള്‍/g, 'ൾ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function formatRate(speed) {
  const num = Number(speed);
  if (!Number.isFinite(num) || num === 1) return '+0%';
  const pct = Math.round((num - 1) * 100);
  return pct >= 0 ? `+${pct}%` : `${pct}%`;
}

async function synthesizeSarvam(text, speaker, speed, apiKey) {
  const pace = Math.min(2.0, Math.max(0.5, Number(speed) || 1.0));
  const resp = await fetch('https://api.sarvam.ai/text-to-speech', {
    method: 'POST',
    headers: {
      'api-subscription-key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      inputs: [text],
      target_language_code: 'ml-IN',
      model: 'bulbul:v3',
      speaker,
      pace,
      speech_sample_rate: 24000,
      enable_preprocessing: true,
      output_audio_codec: 'mp3',
    }),
  });

  if (!resp.ok) {
    const errText = await resp.text();
    throw new Error(`Sarvam TTS error ${resp.status}: ${errText}`);
  }

  const data = await resp.json();
  const base64 = data?.audios?.[0];
  if (!base64) throw new Error('Sarvam TTS returned no audio');
  return Buffer.from(base64, 'base64');
}

export async function edgeTtsMiddleware(req, res, next) {
  if (!req.url) return next();
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/api/tts/voices') {
    const hasSarvam = Boolean(process.env.SARVAM_API_KEY);
    const available = EDGE_VOICES.filter((v) => v.provider !== 'sarvam' || hasSarvam);
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(available));
    return;
  }

  if (url.pathname !== '/api/tts') {
    return next();
  }

  const rawText = (url.searchParams.get('text') || '').trim().slice(0, 1200);
  const voice = url.searchParams.get('voice') || 'ml-IN-SobhanaNeural';
  const speed = url.searchParams.get('rate') || '1';
  const rate = formatRate(speed);

  if (!rawText || !VALID_VOICE_IDS.has(voice)) {
    res.statusCode = 400;
    res.end('Invalid text or voice');
    return;
  }

  const text = normalizeMalayalamForTts(rawText);
  const cacheKey = `${voice}|${rate}|${text}`;
  const cached = audioCache.get(cacheKey);
  if (cached) {
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end(cached);
    return;
  }

  try {
    if (voice.startsWith('sarvam:')) {
      const sarvamKey = req.headers['x-sarvam-key'] || process.env.SARVAM_API_KEY || '';
      if (!sarvamKey) {
        res.statusCode = 401;
        res.end('SARVAM_KEY_REQUIRED');
        return;
      }
      const speaker = voice.split(':')[1] || 'ritu';
      const buf = await synthesizeSarvam(text, speaker, speed, String(sarvamKey));
      if (audioCache.size >= MAX_CACHE) {
        audioCache.delete(audioCache.keys().next().value);
      }
      audioCache.set(cacheKey, buf);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.end(buf);
      return;
    }

    const tts = new MsEdgeTTS();
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(text, { rate });

    const chunks = [];
    audioStream.on('data', (chunk) => chunks.push(chunk));
    audioStream.on('end', () => {
      const buf = Buffer.concat(chunks);
      if (audioCache.size >= MAX_CACHE) {
        audioCache.delete(audioCache.keys().next().value);
      }
      audioCache.set(cacheKey, buf);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.end(buf);
    });
    audioStream.on('error', (err) => {
      if (!res.headersSent) {
        res.statusCode = 500;
        res.end(String(err));
      }
    });
  } catch (err) {
    res.statusCode = 500;
    res.end(String(err));
  }
}
