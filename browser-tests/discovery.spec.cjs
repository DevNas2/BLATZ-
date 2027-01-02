const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const rows = {
      groups: [{ id: '1', name: 'Café des lecteurs', category: 'Groupe', description: 'Lectures', link: 'https://chat.whatsapp.com/example', clicks: 8 }],
      partners: [{ id: 'p1', name: 'Librairie partenaire', description: 'Livres', app_url: 'https://example.org' }],
      publications: [{ id: 'a1', title: 'Annonce de test', description: 'Une nouvelle', created_at: '2026-12-01T12:00:00Z' }]
    };
    window.supabase = { createClient() {
      return { from(table) {
        const query = new Proxy({}, { get(_, property) {
          if (property === 'then') return (resolve, reject) => Promise.resolve({ data: rows[table] || [], error: null }).then(resolve, reject);
          return () => query;
        } });
        return query;
      }, rpc: async () => ({ data: null, error: null }) };
    } };
  });
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.pathname.endsWith('/vendor/supabase.js')) return route.fulfill({ contentType: 'text/javascript', body: '' });
    return url.origin === 'http://127.0.0.1:4173' ? route.continue() : route.abort();
  });
  await page.goto('/');
});

for (const width of [360, 390, 430, 768, 1024, 1366]) {
  test('navigation et largeur ' + width, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });
    await expect(page.locator('#home-partners')).toBeVisible();
    await expect(page.locator('#home-announcements')).toBeVisible();
    if ([360, 1366].includes(width)) {
      await page.screenshot({ path: testInfo.outputPath('accueil.png'), fullPage: true });
    }
    await expect(page.locator('.bottom-nav button')).toHaveCount(4);
    for (const screen of ['explore', 'partners', 'profile', 'home']) {
      await page.locator('.bottom-nav [data-screen="' + screen + '"]').click();
      await expect(page.locator('#screen-' + screen)).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  });
}

test('partenaires, actualités et catégories', async ({ page }) => {
  await expect(page.locator('#partner-preview a')).toHaveAttribute('href', 'https://example.org');
  await page.locator('#home-announcements button').click();
  await expect(page.locator('#announcement-list')).toContainText('Annonce de test');
  await page.locator('#screen-announcements button').first().click();
  await page.locator('#category-chips button').first().click();
  await expect(page.locator('#searchInput')).toHaveValue('Groupe');
  await expect(page.locator('#explore-groups')).toContainText('Café des lecteurs');
});

test('favoris et préférences locales', async ({ page }) => {
  await page.locator('.bottom-nav [data-screen="explore"]').click();
  await page.locator('#explore-groups [aria-label="Favori"]').first().click();
  await page.locator('.bottom-nav [data-screen="profile"]').click();
  await page.locator('#blatz-theme').selectOption('light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.locator('#blatz-language').selectOption('en');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.locator('#screen-profile button').filter({ hasText: 'View saved favorites' }).click();
  await expect(page.locator('#favorite-groups')).toContainText('Café des lecteurs');
});
