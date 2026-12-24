import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Browser tests in apps/web/tests belong to Playwright.
  test: { include: ['{apps,packages}/*/src/**/*.test.{ts,tsx}'] },
});
