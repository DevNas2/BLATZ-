const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html', 'utf8');
function section(start, end) {
  const a = html.indexOf(start), b = html.indexOf(end, a);
  assert.ok(a >= 0 && b > a);
  return html.slice(a, b);
}
test('une invitation demande deux actions', () => {
  let opened = 0, clicks = 0;
  const ctx = {
    findGroup: () => ({ id: '1', link: 'https://chat.whatsapp.com/example' }),
    showToast() {}, window: { open() { opened++; } }, trackClick() { clicks++; }
  };
  vm.runInNewContext(section('    function prepareInvite(', '    /* 10-H.'), ctx);
  const button = { dataset: { id: '1' }, textContent: 'Rejoindre' };
  ctx.prepareInvite(button);
  assert.equal(opened, 0);
  assert.equal(button.textContent, 'Ouvrir WhatsApp');
  ctx.prepareInvite(button);
  assert.equal(opened, 1);
  assert.equal(clicks, 1);
});
test('la recherche demande une page de 20', async () => {
  let range, filter, category;
  const req = {
    select() { return this; }, order() { return this; },
    range(a, b) { range = [a, b]; return this; },
    eq(k, v) { category = [k, v]; return this; },
    or(v) { filter = v; return this; },
    then(resolve) { resolve({ data: Array.from({ length: 20 }, (_, id) => ({ id })), error: null }); }
  };
  const ctx = { PAGE_SIZE: 20, exploreRequest: 1, exploreRows: [], exploreLoading: false,
    exploreMore: false, exploreError: '', _supabase: { from: () => req }, renderExplorer() {} };
  vm.runInNewContext(section('    async function fetchExplore(', '    /* 10-I.'), ctx);
  await ctx.fetchExplore(20, 'musique', 'Groupe', 1);
  assert.deepEqual(range, [20, 39]);
  assert.deepEqual(category, ['category', 'Groupe']);
  assert.match(filter, /musique/);
  assert.equal(ctx.exploreMore, true);
});
