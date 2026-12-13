import { test, expect } from '@playwright/test';

// Checks that hold for every design: content renders, nothing overflows
// sideways on a phone, old page links still land in the right place and the
// page throws no script errors.
test('home renders every section and all project titles', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Preston/i);
  for (const id of ['about', 'journey', 'work', 'archive', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.getByText('Asteroid Mayhem').first()).toBeAttached();
  await expect(page.getByText('Car Rental Store Simulator').first()).toBeAttached();
  expect(errors).toEqual([]);
});

test('no sideways scroll', async ({ page }) => {
  await page.goto('./');
  await page.waitForTimeout(800);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test('archive tabs switch categories', async ({ page }) => {
  await page.goto('./#first');
  await expect(page.getByText('Vent Escape').first()).toBeVisible({ timeout: 10_000 });
  await page
    .locator('#archive')
    .getByRole('tab', { name: /Non-Coding/i })
    .click();
  await expect(page.getByText('The Knuckle Ball').first()).toBeVisible();
});

test('old page links redirect', async ({ page }) => {
  await page.goto('./ages1216.html');
  await expect(page).toHaveURL(/#first$/);
});

test('contact QR code renders', async ({ page }) => {
  await page.goto('./#contact');
  await expect(page.locator('[data-qr] svg, [data-qr] canvas').first()).toBeAttached({ timeout: 10_000 });
});
