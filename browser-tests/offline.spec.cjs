const { test, expect } = require('@playwright/test');
test.use({ serviceWorkers: 'allow' });

test('le site et les favoris locaux restent disponibles hors connexion', async ({ page, context }) => {
  await context.route('https://*.supabase.co/**', route => route.abort());
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
    localStorage.setItem('blatz_favorites', JSON.stringify(['1']));
    localStorage.setItem('blatz_favorite_snapshots', JSON.stringify({
      '1': { id: '1', name: 'Lecture hors ligne', category: 'Groupe', description: 'Lectures',
        link: 'https://chat.whatsapp.com/example', clicks: 0 }
    }));
  });
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#offlineBanner')).toBeVisible();
  await page.locator('.bottom-nav [data-screen="profile"]').click();
  await page.getByRole('button', { name: 'Voir mes favoris enregistrés' }).click();
  await expect(page.locator('#favorite-groups')).toContainText('Lecture hors ligne');
  expect(await page.evaluate(() => typeof window.supabase?.createClient)).toBe('function');
});
