import { test, expect } from '@playwright/test';

// Checks that hold for every design: content renders, nothing overflows
// sideways on a phone, old page links still land in the right place and the
// page throws no script errors.
test('home renders every section and all project titles', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('./');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Preston/i);
  for (const id of ['about', 'journey', 'work', 'skills', 'education', 'contact']) {
    await expect(page.locator(`#${id}`)).toHaveCount(1);
  }
  await expect(page.locator('#top')).toContainText('Claude Code');
  await expect(page.locator('#top')).toContainText('Glean');
  await expect(page.locator('#work')).toContainText('Release automation');
  await expect(page.locator('#work')).toContainText('IEEE UEMCON 2022');
  await expect(page.locator('#work')).not.toContainText('Car Rental Store Simulator');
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

test('older projects live on their own page', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('./');
  await page
    .locator('#work')
    .getByRole('link', { name: /Older projects/ })
    .click();
  await expect(page).toHaveURL(/projects\.html/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Older projects');
  await expect(page.getByText('Car Rental Store Simulator').first()).toBeAttached();
  await expect(page.getByText('Asteroid Mayhem').first()).toBeAttached();
  expect(errors).toEqual([]);
});

test('archive tabs switch categories', async ({ page }) => {
  await page.goto('./projects.html#first');
  await expect(page.getByText('Vent Escape').first()).toBeVisible({ timeout: 10_000 });
  await page
    .locator('#archive')
    .getByRole('tab', { name: /Non-Coding/i })
    .click();
  await expect(page.getByText('The Knuckle Ball').first()).toBeVisible();
});

test('old page links redirect', async ({ page }) => {
  await page.goto('./ages1216.html');
  await expect(page).toHaveURL(/projects\.html#first$/);
  await page.goto('./#other');
  await expect(page).toHaveURL(/projects\.html#other$/);
});

test('contact QR code renders', async ({ page }) => {
  await page.goto('./#contact');
  await expect(page.locator('[data-qr] svg, [data-qr] canvas').first()).toBeAttached({ timeout: 10_000 });
});

test('older project viewer steps through projects', async ({ page }) => {
  await page.goto('./projects.html#highlights');
  const viewer = page.locator('.viewer');
  await expect(viewer.getByRole('heading', { level: 3 })).toContainText('Phoenix');
  await viewer.getByRole('button', { name: 'Next project' }).click();
  await expect(viewer.getByRole('heading', { level: 3 })).toContainText('Car Rental');
  await page.locator('#highlights').getByRole('button', { name: 'Games', exact: true }).click();
  await expect(viewer.getByRole('heading', { level: 3 })).toContainText('Asteroid Mayhem');
});

test('skills list the projects that used them', async ({ page }) => {
  await page.goto('./#skills');
  await page.locator('#skills').getByRole('button', { name: 'Lua', exact: true }).click();
  await expect(page.locator('#skills aside')).toContainText('Vent Escape');
  await page.locator('#skills').getByRole('button', { name: 'Azure DevOps', exact: true }).click();
  await expect(page.locator('#skills aside')).toContainText('Release automation');
});

test('pages carry security policies and break none of their rules', async ({ page }) => {
  const violations: string[] = [];
  page.on('console', m => {
    if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text());
  });
  for (const url of ['./', './projects.html#first', './PhoenixAZBrochure/index.html']) {
    await page.goto(url);
    await page.waitForLoadState('networkidle').catch(() => {});
    await page.mouse.wheel(0, 4000);
    await page.waitForTimeout(400);
    await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveCount(1);
  }
  expect(violations).toEqual([]);
});
