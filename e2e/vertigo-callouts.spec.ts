import { expect, test } from '@playwright/test';

test('Vertigo appears under callouts, with searchable names and both radar floors @mobile', async ({ page }) => {
  await page.goto('#/callouts');
  await page.getByRole('link', { name: 'Vertigo', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Коллауты Vertigo' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Названия · 23' })).toBeVisible();
  await page.getByRole('button', { name: 'English' }).click();
  const radar = page.locator('.nd-radar svg').last();
  await expect(radar.locator('image')).toHaveAttribute('href', /de_vertigo_radar_psd\.png$/);
  await expect(radar.locator('[data-callout-point]')).toHaveCount(17);
  await expect(radar.locator('[data-callout-point="ARamp"] text')).toHaveText('A Ramp');
  await page.getByRole('button', { name: 'Нижний уровень' }).click();
  await expect(radar.locator('image')).toHaveAttribute('href', /de_vertigo_lower_radar_psd\.png$/);
  await expect(radar.locator('[data-callout-point]')).toHaveCount(6);
  await page.getByRole('button', { name: 'Русские' }).click();
  await expect(radar.locator('[data-callout-point="Bridge"] text')).toHaveText('Мост');
  await page.getByPlaceholder(/Найти:/).fill('мост');
  await expect(page.getByRole('heading', { name: 'Названия · 1' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Раскидки Vertigo/ })).toHaveCount(0);
  await page.getByPlaceholder(/Найти:/).fill('');
  await page.getByRole('link', { name: 'Mirage', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Коллауты Mirage' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Раскидки Mirage/ })).toBeVisible();
});
