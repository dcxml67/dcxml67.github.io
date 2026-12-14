import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };
const root = process.cwd();
const server = createServer(async (req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  const requested = normalize(pathname === '/' ? '/index.html' : pathname).replace(/^[/\\]+/, '');
  if (requested.startsWith('..')) { res.writeHead(403); res.end(); return; }
  try { const file = await readFile(join(root, requested)); res.writeHead(200, { 'content-type': types[extname(requested)] ?? 'application/octet-stream' }); res.end(file); }
  catch { res.writeHead(404); res.end('Not found'); }
});
server.listen(4321, '127.0.0.1', () => console.log('http://127.0.0.1:4321'));
