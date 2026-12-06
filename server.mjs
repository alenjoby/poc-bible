import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { bibleBrainMiddleware } from './server/bibleBrainMiddleware.mjs';
import { edgeTtsMiddleware } from './server/edgeTtsMiddleware.mjs';

const DIST_DIR = path.resolve('dist');
const PORT = Number(process.env.PORT || 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webmanifest': 'application/manifest+json',
};

const server = http.createServer((req, res) => {
  edgeTtsMiddleware(req, res, () => {
    bibleBrainMiddleware(req, res, () => {
      const reqPath = (req.url || '/').split('?')[0];
      let filePath = path.join(DIST_DIR, reqPath === '/' ? 'index.html' : reqPath);
      if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST_DIR, 'index.html');
      }
      const ext = path.extname(filePath);
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream');
      fs.createReadStream(filePath).pipe(res);
    });
  });
});

server.listen(PORT, () => {
  console.log(`POC Bible server running at http://localhost:${PORT}`);
});
