import { expect, test, type Locator, type Page } from '@playwright/test';

/** Activates a control the way a keyboard user would: focus it, then press Enter. */
async function press(control: Locator) {
  await control.focus();
  await control.press('Enter');
}

const panel = (page: Page) => page.getByRole('complementary');

test('focus is not lost when a size or move button reaches its limit', async ({ page }) => {
  await page.goto('/');
  await press(page.getByRole('button', { name: /^Tile 2/ }));

  const wider = panel(page).getByRole('button', { name: 'Increase width' });
  await press(wider);
  await expect(wider).toHaveAttribute('aria-disabled', 'true');
  await expect(wider).toBeFocused();

  const earlier = panel(page).getByRole('button', { name: 'Move earlier' });
  await press(earlier);
  await expect(earlier).toHaveAttribute('aria-disabled', 'true');
  await expect(earlier).toBeFocused();
});

test('focus returns after renaming, cancelling and deleting a layout', async ({ page }) => {
  await page.goto('/');
  const rename = page.getByRole('button', { name: 'Rename' });
  await press(page.getByRole('button', { name: 'New layout' }));

  await press(rename);
  await page.getByRole('textbox', { name: 'Layout name' }).fill('Games');
  await page.keyboard.press('Enter');
  await expect(rename).toBeFocused();

  const remove = page.getByRole('button', { name: 'Delete', exact: true });
  await press(remove);
  await press(page.getByRole('button', { name: 'Cancel' }));
  await expect(remove).toBeFocused();

  await press(remove);
  await press(page.getByRole('button', { name: 'Delete layout' }));
  await expect(rename).toBeFocused();
});

test('data from a newer release is kept until reset', async ({ page }) => {
  await page.addInitScript(() => {
    if (!sessionStorage.getItem('seeded')) {
      localStorage.setItem('grid-lab:layouts', '{"version":99,"data":{}}');
      sessionStorage.setItem('seeded', 'yes');
    }
  });
  await page.goto('/');
  await press(page.getByRole('button', { name: 'Add tile' }));
  const stored = () => page.evaluate(() => localStorage.getItem('grid-lab:layouts'));
  expect(await stored()).toContain('"version":99');
  await press(page.getByRole('button', { name: 'Reset saved layouts' }));
  await expect(page.getByRole('button', { name: 'Reset saved layouts' })).toHaveCount(0);
  expect(await stored()).toContain('"version":1');
});
