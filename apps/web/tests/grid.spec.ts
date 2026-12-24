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

test('tiles can be added, resized, reordered and removed', async ({ page }) => {
  await page.goto('/');
  const panel = page.getByRole('complementary');
  await page.getByRole('button', { name: 'Add tile' }).click();
  await panel.getByRole('button', { name: 'Increase width' }).click();
  await expect(panel).toContainText('880 × 324 px');
  await panel.getByRole('button', { name: 'Move earlier' }).click();
  await panel.getByRole('button', { name: 'Remove tile' }).click();
  await expect(page.getByRole('button', { name: /^Tile 5/ })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Add tile' })).toBeFocused();
});

test('dragging the corner resizes a tile', async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1280;
  await page.setViewportSize({ width, height: 1200 }); // Keep the whole drag on screen.
  await page.goto('/');
  const tile = page.getByRole('button', { name: /^Tile 1/ });
  await tile.click();
  const handle = await page.getByTestId('resize-right').boundingBox();
  const size = await tile.boundingBox();
  if (!handle || !size) throw new Error('Tile is not visible');
  await page.mouse.move(handle.x + 10, handle.y + 10);
  await page.mouse.down();
  await page.mouse.move(handle.x + 10, handle.y + size.height, { steps: 8 });
  await page.mouse.up();
  await expect(tile).toContainText('432 × 664');
});

test('a right-column tile can be widened from its left corner', async ({ page }) => {
  const width = page.viewportSize()?.width ?? 1280;
  await page.setViewportSize({ width, height: 1200 });
  await page.goto('/');
  const tile = page.getByRole('button', { name: /^Tile 2/ });
  await tile.click();
  const handle = await page.getByTestId('resize-left').boundingBox();
  const size = await tile.boundingBox();
  if (!handle || !size) throw new Error('Tile is not visible');
  await page.mouse.move(handle.x + 10, handle.y + 10);
  await page.mouse.down();
  await page.mouse.move(handle.x + 10 - size.width * 0.8, handle.y + 10, { steps: 8 });
  await page.mouse.up();
  await expect(tile).toContainText('880 × 664');
});

test('phone viewports stack tiles at the observed size', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Phone, 412' }).check();
  await expect(page.getByRole('button', { name: /^Tile 1/ })).toContainText('380 × 213');
  await expect(page.getByRole('button', { name: /^Tile 2/ })).toContainText('380 × 442');
});

test('controls fit a 320 px screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  await page.getByRole('button', { name: /^Tile 1/ }).click();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
