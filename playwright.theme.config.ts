import { defineConfig, devices } from '@playwright/test';

// Select server React before fixture builds; the nonce browser bundle explicitly uses development.
process.env.NODE_ENV ??= 'production';

/** Focused production consumer checks without starting unrelated Storybook/Vite fixtures. */
export default defineConfig({
  testDir: '.',
  testMatch: ['**/init-color-scheme-script.browser.spec.ts', '**/nonce-hydration.browser.spec.ts'],
  testIgnore: ['**/node_modules/**', '**/dist/**', '**/.next/**'],
  outputDir: 'test-results/theme-initialization',
  forbidOnly: true,
  retries: 0,
  workers: 1,
  reporter: [['list']],
  use: {
    ...devices['Desktop Chrome'],
    baseURL: 'http://127.0.0.1:3115',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run start --workspace=@react-md3e/next-fixture -- --port 3115',
    url: 'http://127.0.0.1:3115',
    reuseExistingServer: false,
    timeout: 30000,
  },
});
