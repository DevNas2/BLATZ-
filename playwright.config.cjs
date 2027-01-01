const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './browser-tests',
  timeout: 120000,
  use: { baseURL: 'http://127.0.0.1:4173', channel: 'chrome', serviceWorkers: 'block', reducedMotion: 'reduce' },
  webServer: { command: 'node tests/serve.cjs', url: 'http://127.0.0.1:4173', reuseExistingServer: false, timeout: 60000 }
});
