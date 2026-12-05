import { edgeTtsMiddleware } from '../server/edgeTtsMiddleware.mjs';

export default async function handler(req, res) {
  await edgeTtsMiddleware(req, res, () => {
    res.statusCode = 404;
    res.end('Not found');
  });
}
