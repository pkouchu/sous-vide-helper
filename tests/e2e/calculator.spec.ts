// tests/e2e/calculator.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Sous Vide Helper', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('page title and disclaimer render on load', async ({ page }) => {
    await expect(page.getByRole('heading', { name: /sous vide/i })).toBeVisible();
    await expect(page.getByText(/whole muscle cuts only/i)).toBeVisible();
    await expect(page.getByText(/baldwin/i)).toBeVisible();
  });

  test('all 4 protein buttons are present', async ({ page }) => {
    for (const protein of ['Beef', 'Pork', 'Chicken', 'Fish']) {
      await expect(page.getByRole('button', { name: protein })).toBeVisible();
    }
  });

  test('beef is selected by default and shows beef cuts', async ({ page }) => {
    const select = page.getByRole('combobox', { name: /cut/i });
    const options = await select.locator('option').allTextContents();
    expect(options).toContain('Steak');
    expect(options).toContain('Roast');
    expect(options).toContain('Short Ribs');
    expect(options).toContain('Brisket');
  });

  test('switching to chicken shows chicken cuts', async ({ page }) => {
    await page.getByRole('button', { name: 'Chicken' }).click();
    const select = page.getByRole('combobox', { name: /cut/i });
    const options = await select.locator('option').allTextContents();
    expect(options).toContain('Breast');
    expect(options).toContain('Thigh');
    expect(options).toContain('Leg');
    expect(options).not.toContain('Steak');
  });

  test('switching protein resets cut to first option', async ({ page }) => {
    const select = page.getByRole('combobox', { name: /cut/i });
    await select.selectOption('Roast');
    await page.getByRole('button', { name: 'Pork' }).click();
    await expect(select).toHaveValue('Chop');
  });

  test('time table shows 6 rows with all temperatures', async ({ page }) => {
    const table = page.getByRole('table');
    await expect(table).toBeVisible();
    for (const temp of ['125°F', '130°F', '135°F', '140°F', '145°F', '150°F']) {
      await expect(table.getByText(temp)).toBeVisible();
    }
  });

  test('time table shows non-zero times on load', async ({ page }) => {
    const rows = page.getByRole('table').getByRole('row');
    const count = await rows.count();
    // header row + 6 data rows
    expect(count).toBe(7);
    // spot-check the first data row has a time value
    const firstTime = rows.nth(1).getByRole('cell').nth(1);
    await expect(firstTime).not.toHaveText('');
  });

  test('time table updates when protein changes', async ({ page }) => {
    const firstRow = page.getByRole('table').getByRole('row').nth(1);
    const beefTime = await firstRow.getByRole('cell').nth(1).textContent();

    await page.getByRole('button', { name: 'Chicken' }).click();
    const chickenTime = await firstRow.getByRole('cell').nth(1).textContent();

    // chicken takes longer than beef at same thickness/temp
    expect(chickenTime).not.toBe(beefTime);
  });

  test('time table updates when thickness changes', async ({ page }) => {
    const firstRow = page.getByRole('table').getByRole('row').nth(1);
    const slider = page.getByRole('slider');

    const timeAt1 = await firstRow.getByRole('cell').nth(1).textContent();

    // move slider to max (3")
    await slider.fill('3');
    const timeAt3 = await firstRow.getByRole('cell').nth(1).textContent();

    expect(timeAt3).not.toBe(timeAt1);
  });

  test('thickness label updates as slider moves', async ({ page }) => {
    const slider = page.getByRole('slider');
    await slider.fill('2');
    await expect(page.getByText('2"')).toBeVisible();
  });

  test('parameterized: beef/steak/1.5" shows correct times', async ({ page }) => {
    // beef/steak/1.5": 125°F = 330min = 5h 30m
    await page.getByRole('slider').fill('1.5');
    const table = page.getByRole('table');
    await expect(table.getByText('5h 30m')).toBeVisible();
  });

  test('parameterized: chicken/breast/2" shows longer time than beef', async ({ page }) => {
    await page.getByRole('slider').fill('2');
    const select = page.getByRole('combobox', { name: /cut/i });

    const beefRow125 = page.getByRole('table').getByRole('row').nth(1);
    const beefTime = await beefRow125.getByRole('cell').nth(1).textContent();

    await page.getByRole('button', { name: 'Chicken' }).click();
    await select.selectOption('Breast');
    const chickenTime = await beefRow125.getByRole('cell').nth(1).textContent();

    // Parse "Xh Ym" format to compare
    const parseMinutes = (s: string | null) => {
      if (!s) return 0;
      const h = s.match(/(\d+)h/)?.[1] ?? '0';
      const m = s.match(/(\d+)m/)?.[1] ?? '0';
      return parseInt(h) * 60 + parseInt(m);
    };
    expect(parseMinutes(chickenTime)).toBeGreaterThan(parseMinutes(beefTime));
  });

  test('parameterized: fish/salmon/1" shows shortest times', async ({ page }) => {
    await page.getByRole('slider').fill('1');
    await page.getByRole('button', { name: 'Fish' }).click();
    // fish/salmon/1": 150°F = 27min
    const table = page.getByRole('table');
    await expect(table.getByText('27m')).toBeVisible();
  });
});
