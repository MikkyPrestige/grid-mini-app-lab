import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('layouts can be created, renamed, restored after reload and deleted', async ({ page }) => {
  await page.goto('/');
  const tabs = page.getByRole('navigation', { name: 'Saved layouts' });
  await tabs.getByRole('button', { name: 'New layout' }).click();
  await page.getByRole('button', { name: 'Rename' }).click();
  await page.getByRole('textbox', { name: 'Layout name' }).fill('Games');
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Add tile' }).click();

  await page.reload();
  await expect(tabs.getByRole('button', { name: 'Games' })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('button', { name: /^Tile 1/ })).toBeVisible();
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);

  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  await page.getByRole('button', { name: 'Delete layout' }).click();
  await expect(tabs.getByRole('button', { name: 'Games' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: /^Tile 4/ })).toBeVisible();
});

test('corrupted saved data does not break the app', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('grid-lab:layouts', '{broken'));
  await page.goto('/');
  await expect(page.getByRole('status')).toContainText('could not be read');
  await expect(page.getByRole('button', { name: /^Tile 1/ })).toBeVisible();
});
