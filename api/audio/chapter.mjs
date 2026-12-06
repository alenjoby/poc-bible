import { bibleBrainMiddleware } from '../../server/bibleBrainMiddleware.mjs';

export default async function handler(req, res) {
  await bibleBrainMiddleware(req, res, () => {
    res.statusCode = 404;
    res.end('Not found');
  });
}
