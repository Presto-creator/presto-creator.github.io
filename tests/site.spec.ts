import { test, expect } from '@playwright/test';

// Checks that hold for every design: content renders, nothing overflows
// sideways on a phone, old page links still land in the right place and the
// page throws no script errors.
test('home renders every section and all project titles', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Preston/i);
  for (const id of ['about', 'journey', 'work', 'skills', 'education', 'playground', 'archive', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.getByText('Asteroid Mayhem').first()).toBeAttached();
  await expect(page.getByText('Car Rental Store Simulator').first()).toBeAttached();
  expect(errors).toEqual([]);
});

test('recruiter sections come before the fun ones', async ({ page }) => {
  await page.goto('./');
  const order = await page.evaluate(() => [...document.querySelectorAll('main > section')].map(s => s.id));
  expect(order.slice(0, 5)).toEqual(['top', 'journey', 'work', 'skills', 'education']);
  await expect(page.locator('#top').getByRole('link', { name: /résumé/i })).toBeVisible();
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

test('project viewer steps through projects', async ({ page }) => {
  await page.goto('./#work');
  const viewer = page.locator('.viewer');
  await expect(viewer.getByRole('heading', { level: 3 })).toContainText('Self-Driving');
  await viewer.getByRole('button', { name: 'Next project' }).click();
  await expect(viewer.getByRole('heading', { level: 3 })).toContainText('Physical Therapy');
  await page.locator('#work').getByRole('button', { name: 'Games', exact: true }).click();
  await expect(viewer.getByRole('heading', { level: 3 })).toContainText('Asteroid Mayhem');
});

test('skills list the projects that used them', async ({ page }) => {
  await page.goto('./#skills');
  await page.locator('#skills').getByRole('button', { name: 'Lua', exact: true }).click();
  await expect(page.locator('#skills aside')).toContainText('Vent Escape');
});
