import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('language gateway does not redirect automatically', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveURL('/');
  await expect(page.getByRole('link', { name: '日本語' })).toHaveAttribute(
    'href',
    '/ja/',
  );
  await expect(page.getByRole('link', { name: 'English' })).toHaveAttribute(
    'href',
    '/en/',
  );
});

test('draft pattern has localized metadata and noindex', async ({ page }) => {
  await page.goto('/ja/patterns/enter-is-not-always-submit/');

  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Enterは常に送信ではない',
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow',
  );
});

test('core pages have no automatically detectable accessibility violations', async ({
  page,
}) => {
  await page.goto('/ja/patterns/enter-is-not-always-submit/');

  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});
