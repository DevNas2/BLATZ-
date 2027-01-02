const { test } = require('node:test');
const assert = require('node:assert/strict');
const { parseFavoriteExport } = require('../local-preferences.js');

test('les identifiants importés sont dédupliqués', () => {
  assert.deepEqual(parseFavoriteExport({ version: 1, ids: [42, '42', 'abc-123'] }), ['42', 'abc-123']);
});
test('les fichiers de favoris invalides sont refusés', () => {
  for (const value of [null, {}, { version: 2, ids: [] }, { version: 1, ids: [''] },
    { version: 1, ids: ['bad id'] }, { version: 1, ids: Array(1001).fill('1') }]) {
    assert.throws(() => parseFavoriteExport(value));
  }
});
