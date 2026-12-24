import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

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

async function dragCorner(page: Page, id: string, corner: string, x: number, y: number) {
  const handle = page.getByTestId(`resize-${corner}-${id}`);
  await page.getByRole('button', { name: new RegExp(`^Tile ${id}`) }).click();
  const box = await handle.boundingBox();
  if (!box) throw new Error('Handle is not visible');
  const tile = await page.getByRole('button', { name: new RegExp(`^Tile ${id}`) }).boundingBox();
  if (!tile) throw new Error('Tile is not visible');
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(
    box.x + box.width / 2 + x * tile.width,
    box.y + box.height / 2 + y * tile.height,
    {
      steps: 8,
    },
  );
}

// Tile, corner, drag distance as a fraction of the tile, expected size after release.
for (const [id, corner, x, y, size] of [
  ['1', 'se', 0, 1, '432 × 664'],
  ['2', 'sw', -0.8, 0, '880 × 664'],
  ['3', 'ne', 0, -1, '432 × 664'],
  ['4', 'nw', 0, -1, '880 × 664'],
] as const) {
  test(`the ${corner} corner resizes on release`, async ({ page }) => {
    const width = page.viewportSize()?.width ?? 1280;
    await page.setViewportSize({ width, height: 1600 });
    await page.goto('/');
    await dragCorner(page, id, corner, x, y);
    const tile = page.getByRole('button', { name: new RegExp(`^Tile ${id}`) });
    await expect(page.getByTestId('resize-outline')).toBeVisible();
    await expect(tile).not.toContainText(size);
    await page.mouse.up();
    await expect(tile).toContainText(size);
  });
}

test('Escape cancels a resize', async ({ page }) => {
  await page.goto('/');
  await dragCorner(page, '1', 'se', 0, 1);
  await page.keyboard.press('Escape');
  await expect(page.getByTestId('resize-outline')).toHaveCount(0);
  await page.mouse.up();
  await expect(page.getByRole('button', { name: /^Tile 1/ })).toContainText('432 × 324');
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

test('a dragged tile makes the others move before it is dropped', async ({ page }) => {
  await page.setViewportSize({ width: page.viewportSize()?.width ?? 1280, height: 1600 });
  await page.goto('/');
  const first = page.getByRole('button', { name: /^Tile 1/ });
  const third = page.getByRole('button', { name: /^Tile 3/ });
  const from = await third.boundingBox();
  const to = await first.boundingBox();
  if (!from || !to) throw new Error('Tiles are not visible');

  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
  await page.mouse.down();
  await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 8 });
  await expect(page.getByTestId('move-outline')).toBeVisible();
  await expect.poll(async () => (await first.boundingBox())?.x).toBeGreaterThan(to.x + 20);
  await page.mouse.up();

  await expect(page.getByTestId('move-outline')).toHaveCount(0);
  await expect(third).toHaveAttribute('aria-pressed', 'true');
  await expect.poll(async () => (await third.boundingBox())?.x).toBeCloseTo(to.x, 0);
});
