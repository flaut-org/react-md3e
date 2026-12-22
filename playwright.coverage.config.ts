import { defineConfig } from '@playwright/test';
import browser from './playwright.config';

export default defineConfig(browser, {
  tsconfig: './scripts/e2e-coverage/tsconfig.json',
  outputDir: 'test-results/e2e-coverage',
  reporter: 'list',
  workers: 1,
  use: { trace: 'off', video: 'off' },
});
