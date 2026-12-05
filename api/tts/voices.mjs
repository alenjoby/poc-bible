import { EDGE_VOICES } from '../server/edgeTtsMiddleware.mjs';

export default function handler(_req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.status(200).json(EDGE_VOICES);
}
