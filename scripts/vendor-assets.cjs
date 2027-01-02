const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const modules = path.join(root, 'node_modules');
const files = [
  ['@supabase/supabase-js/dist/umd/supabase.js', 'vendor/supabase.js'],
  ['@supabase/supabase-js/LICENSE', 'vendor/supabase-LICENSE.txt'],
  ['@fortawesome/fontawesome-free/css/all.min.css', 'vendor/fontawesome/css/all.min.css'],
  ['@fortawesome/fontawesome-free/LICENSE.txt', 'vendor/fontawesome/LICENSE.txt'],
  ...['fa-solid-900', 'fa-regular-400', 'fa-brands-400'].map(name =>
    ['@fortawesome/fontawesome-free/webfonts/' + name + '.woff2', 'vendor/fontawesome/webfonts/' + name + '.woff2'])
];
for (const [source, destination] of files) {
  const output = path.join(root, destination);
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.copyFileSync(path.join(modules, source), output);
}
