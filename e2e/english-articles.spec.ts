import { test, expect } from '@playwright/test';

const articles = [
  ['kenapa-ojekku-dibangun', 'Why Ojekku Was Built'],
  ['koperasi-dan-bisnis-sosial', 'Cooperatives and Social Business'],
  ['infrastruktur-kepercayaan', 'Building Trust Infrastructure for Indonesia’s Local Economy'],
  ['ojekku-soft-launch', 'Ojekku Soft Launch'],
  ['ayam-dan-telur', 'The chicken and the egg'],
];

test('English articles are available by their direct URLs', async ({ page }) => {
  for (const [slug, title] of articles) {
    const response = await page.goto(`/en/blog/${slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.locator('article h1')).toHaveText(title);
    await expect(page.locator('article > p').first()).not.toBeEmpty();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  }
});

test('Indonesian blog listings do not link to English articles', async ({ page }) => {
  await page.goto('/id/blog/');
  await expect(page.locator('a[href^="/en/blog/"]')).toHaveCount(0);
});
