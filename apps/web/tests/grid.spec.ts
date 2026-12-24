import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('a tile can be selected by keyboard and shows its sizes', async ({ page }) => {
  await page.goto('/');
  const tile = page.getByRole('button', { name: /^Tile 1\s*432 × 324/ });
  await tile.focus();
  await page.keyboard.press('Enter');
  await expect(tile).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('complementary')).toContainText('408 × 300 px');

  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations).toEqual([]);
});
