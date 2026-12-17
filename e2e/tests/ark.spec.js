import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const projects = ['aaradhya-parkwood', 'oberoi-sky-city', 'salasar-kasturi-solitaire', 'godrej-reserve'];

test.use({ reducedMotion: 'reduce' });
for (const project of projects) {
  for (const suffix of ['', '-sell']) {
    const path = '/properties/' + project + suffix;
    test(path, async ({ page, isMobile }) => {
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      expect((await page.goto(path)).status()).toBe(200);
      const article = page.locator('article').first();
      await expect(article.getByText('Sample asking price')).toBeVisible();
      await expect(article.getByRole('heading', { name: 'Sample unit' })).toBeVisible();
      await expect(article).not.toContainText(/₹0\b|NaN|Infinity/);
      await expect(article.locator('img').first()).toHaveJSProperty('complete', true);
      expect(await article.locator('img').first().evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(article.locator('a[href*="squareyards.com"]')).toHaveCount(1);
      await expect(article.locator('a[href*="google.com/maps"]')).toHaveCount(project.startsWith('salasar') ? 0 : 1);
      await article.getByRole('button', {name:'Enlarge AI concept'}).click();
      await expect(page.getByRole('dialog')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toBeHidden();
      const buttons = article.locator('aside button');
      await expect(buttons).toHaveCount(3);
      for (const button of await buttons.all()) {
        await button.click({ timeout: 5000 });
        await expect(page.getByRole('dialog')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.getByRole('dialog')).toBeHidden();
      }
      if (!suffix && !isMobile) {
        const result = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).disableRules(['color-contrast']).analyze();
        expect(result.violations.filter(v => ['serious','critical'].includes(v.impact)).map(v => v.id)).toEqual([]);
      }
      expect(errors).toEqual([]);
    });
  }
}
test('current catalogue and sitemap', async ({page,request}) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  for (const slug of projects) {
    for (const suffix of ['', '-sell']) expect(xml).toContain('/properties/' + slug + suffix + '</loc>');
  }
  for (const path of ['/', '/buy','/sell','/properties','/rent','/map','/contact']) {
    expect((await page.goto(path)).status()).toBe(200);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),path).toBe(true);
    if (path === '/') await expect(page.locator('#projects img')).toHaveCount(4);
  }
});
