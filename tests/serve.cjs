const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const files = new Set(['index.html', 'icon.svg', 'manifest.webmanifest', 'sw.js',
  'local-preferences.js', 'local-preferences.css', 'local-language.js',
  'discovery.js', 'discovery.css', 'partners-admin.html', 'vendor/supabase.js',
  'vendor/fontawesome/css/all.min.css', 'vendor/fontawesome/webfonts/fa-solid-900.woff2',
  'vendor/fontawesome/webfonts/fa-regular-400.woff2', 'vendor/fontawesome/webfonts/fa-brands-400.woff2']);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2' };
http.createServer((request, response) => {
  const name = new URL(request.url, 'http://localhost').pathname.slice(1) || 'index.html';
  if (!files.has(name)) { response.writeHead(404); response.end(); return; }
  fs.readFile(path.join(__dirname, '..', name), (error, data) => {
    if (error) { response.writeHead(404); response.end(); return; }
    response.writeHead(200, { 'Content-Type': types[path.extname(name)] || 'application/octet-stream' });
    response.end(data);
  });
}).listen(4173, '127.0.0.1');
