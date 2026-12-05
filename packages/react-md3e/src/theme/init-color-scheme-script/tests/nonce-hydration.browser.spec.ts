import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { build } from 'vite';
import { NonceHydrationFixture } from './nonce-hydration.fixture';

const nonceValue = 'md3e-review-nonce';
let script = '';

test.beforeAll(async () => {
  const previousNodeEnv = process.env.NODE_ENV;

  try {
    const bundle = await build({
      configFile: false,
      logLevel: 'error',
      define: { 'process.env.NODE_ENV': JSON.stringify('development') },
      build: {
        write: false,
        emptyOutDir: false,
        minify: false,
        lib: {
          entry: fileURLToPath(new URL('./nonce-hydration.client.tsx', import.meta.url)),
          formats: ['iife'],
          name: 'NonceHydrationFixture',
        },
      },
    });
    const outputs = (Array.isArray(bundle) ? bundle : [bundle]).flatMap((entry) =>
      'output' in entry ? entry.output : [],
    );

    for (const output of outputs) {
      if (output.type === 'chunk' && output.isEntry) {
        script = output.code;
      }
    }
  } finally {
    // Vite's default build mode must not change other tests' server React runtime selection.
    if (previousNodeEnv === undefined) {
      delete process.env.NODE_ENV;
    } else {
      process.env.NODE_ENV = previousNodeEnv;
    }
  }

  expect(script).toContain('hydrated but some attributes');
});

async function hydrate(
  page: Page,
  {
    nonce,
    mismatchedScript = false,
    mismatchedSibling = false,
  }: { readonly nonce?: string; readonly mismatchedScript?: boolean; readonly mismatchedSibling?: boolean },
) {
  const errors: string[] = [];
  const pageErrors: string[] = [];
  const markup = renderToString(createElement(NonceHydrationFixture, { nonce, storageKey: 'nonce-review-mode' }));
  const html = `<!doctype html><html lang="en"><head><title>Nonce hydration</title></head><body data-mismatched-script="${String(mismatchedScript)}" data-mismatched-sibling="${String(mismatchedSibling)}"><div id="hydration-root">${markup}</div><script src="/__nonce-review/client.js" defer></script></body></html>`;

  page.on('pageerror', (error) => pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });
  await page.addInitScript(() => {
    localStorage.setItem('nonce-review-mode', 'light');

    const writes: (string | null)[] = [];
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.target === document.documentElement) {
          writes.push(document.documentElement.getAttribute('data-color-scheme'));
        }
      }
    });

    Object.assign(window, { nonceHydrationWrites: writes });
    observer.observe(document, { subtree: true, attributes: true, attributeFilter: ['data-color-scheme'] });
  });
  await page.route('**/__nonce-review/client.js', (route) =>
    route.fulfill({ status: 200, contentType: 'application/javascript', body: script }),
  );
  await page.route('**/__nonce-review/hydration', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: html,
      headers: nonce ? { 'content-security-policy': `script-src 'self' 'nonce-${nonce}'; object-src 'none'` } : {},
    }),
  );
  await page.goto('/__nonce-review/hydration');
  await expect(page.locator('body')).toHaveAttribute('data-hydrated', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-color-scheme', 'light');
  await expect(page.getByRole('button', { name: 'Count 0', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Count 0', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Count 1', exact: true })).toBeVisible();
  await expect(page.locator('script[data-md3-color-scheme-init]')).toHaveCount(1);
  await expect(page.locator('script[data-md3-color-scheme-init]')).toHaveCSS('display', 'none');
  expect(await page.evaluate(() => Reflect.get(window, 'nonceHydrationWrites'))).toEqual(['light']);
  expect(pageErrors).toEqual([]);

  return errors;
}

test('[TPI-008] nonce-hidden bootstrap hydrates under CSP without warnings or a second initialization', async ({
  page,
}, testInfo) => {
  const errors = await hydrate(page, { nonce: nonceValue });
  const bootstrap = page.locator('script[data-md3-color-scheme-init]');

  await expect(bootstrap).toHaveAttribute('nonce', '');
  await expect(bootstrap).toHaveJSProperty('nonce', nonceValue);
  expect(errors).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath('nonce-csp-hydrated.png') });
});

test('[TPI-008] non-nonced bootstrap still reports a real configuration mismatch', async ({ page }) => {
  const errors = await hydrate(page, { mismatchedScript: true });

  expect(errors.some((message) => /hydrat/i.test(message))).toBe(true);
  expect(errors.join('\n')).toContain('changed-client-key');
});

test('[TPI-008] nonced bootstrap does not suppress an unrelated sibling mismatch', async ({ page }) => {
  const errors = await hydrate(page, { nonce: nonceValue, mismatchedSibling: true });

  expect(errors.some((message) => /hydrat/i.test(message))).toBe(true);
  expect(errors.join('\n')).toContain('changed-client-label');
});
