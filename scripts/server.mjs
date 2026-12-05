import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';

const MIME_TYPES = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

export function createStaticServer(rootDir) {
  const root = resolve(rootDir);

  return createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      let filePath = resolve(join(root, normalize(pathname)));

      if (filePath !== root && !filePath.startsWith(`${root}${sep}`)) {
        response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Forbidden');
        return;
      }

      let fileStat = await stat(filePath);

      if (fileStat.isDirectory()) {
        filePath = join(filePath, 'index.html');
        fileStat = await stat(filePath);
      }

      if (!fileStat.isFile()) throw Object.assign(new Error('Not found'), { code: 'ENOENT' });

      const type = MIME_TYPES[extname(filePath).toLowerCase()] || 'application/octet-stream';
      const content = await readFile(filePath);
      response.writeHead(200, {
        'Content-Type': type,
        'Content-Length': content.length,
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
      });
      response.end(content);
    } catch (error) {
      const notFoundPath = join(root, '404.html');
      try {
        const content = await readFile(notFoundPath);
        response.writeHead(404, {
          'Content-Type': 'text/html; charset=utf-8',
          'Content-Length': content.length,
          'Cache-Control': 'no-cache',
          'X-Content-Type-Options': 'nosniff',
        });
        response.end(content);
      } catch {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Not found');
      }
    }
  });
}
