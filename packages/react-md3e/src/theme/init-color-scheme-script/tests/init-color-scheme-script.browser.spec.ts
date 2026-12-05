import { expect, test } from '@playwright/test';
import type { Page, TestInfo } from '@playwright/test';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { readFile } from 'node:fs/promises';

const theme = createTheme();
const customTheme = createTheme({ sourceColor: '#386a20' });
const storageKey = 'md3e-fixture-mode';

function surface(mode: 'light' | 'dark', selectedTheme = theme) {
  const hex = selectedTheme.schemes[mode].surface;
  const channels = [1, 3, 5].map((offset) => parseInt(hex.slice(offset, offset + 2), 16));

  return `rgb(${channels.join(', ')})`;
}

async function seed(page: Page, mode: string | null, denied = false) {
  await page.addInitScript(
    ({ key, saved, blocked }) => {
      if (blocked) {
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw new DOMException('Storage denied', 'SecurityError');
          },
        });
      } else if (saved === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, saved);
      }
    },
    { key: storageKey, saved: mode, blocked: denied },
  );
}

async function savedBeforeHydration(page: Page, testInfo: TestInfo, saved: 'light' | 'dark') {
  const system = saved === 'light' ? 'dark' : 'light';
  const errors: string[] = [];
  const modeWrites: string[] = [];
  let releaseScripts = (): void => {};
  const gate = new Promise<void>((resolve) => {
    releaseScripts = resolve;
  });

  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text());
    }
  });
  await page.emulateMedia({ colorScheme: system });
  await seed(page, saved);
  await page.addInitScript(() => {
    const observations: { mode: string | null; background: string }[] = [];

    Object.assign(window, { themeInitializationSamples: observations });

    function observe() {
      const scope = document.querySelector('[data-testid="document-theme-scope"]');

      if (scope) {
        observations.push({
          mode: document.documentElement.getAttribute('data-color-scheme'),
          background: getComputedStyle(scope).backgroundColor,
        });
      }

      requestAnimationFrame(observe);
    }

    requestAnimationFrame(observe);
  });
  await page.route(/\/_next\/.*\.js(?:\?|$)/, async (route) => {
    await gate;
    await route.continue();
  });

  try {
    await page.goto('/theme-initialization', { waitUntil: 'commit' });
    await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface(saved));
    await expect(page.getByTestId('theme-preference')).toHaveText('Waiting for hydration');
    await page.evaluate(
      () =>
        new Promise<void>((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        }),
    );
    await page.screenshot({ path: testInfo.outputPath(`saved-${saved}-before-hydration.png`) });

    const samples = await page.evaluate(
      () =>
        (window as unknown as { themeInitializationSamples: { mode: string; background: string }[] })
          .themeInitializationSamples,
    );

    expect(samples.length).toBeGreaterThan(1);
    expect(samples.every((sample) => sample.mode === saved && sample.background === surface(saved))).toBe(true);
    await page.exposeFunction('recordThemeMode', (mode: string) => modeWrites.push(mode));
    await page.evaluate(() => {
      const observer = new MutationObserver(() => {
        const record = (window as unknown as { recordThemeMode: (mode: string | null) => void }).recordThemeMode;

        record(document.documentElement.getAttribute('data-color-scheme'));
      });

      observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-color-scheme'] });
    });
  } finally {
    releaseScripts();
  }

  await expect(page.getByTestId('theme-preference')).toHaveText(saved);
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface(saved));
  await expect(page.getByTestId('streamed-theme-scope')).toHaveCSS('background-color', surface(saved));
  expect(modeWrites).not.toContain('system');
  expect(errors).toEqual([]);
}

test('[TPI-001] saved light renders before hydration on a dark system', async ({ page }, testInfo) => {
  await savedBeforeHydration(page, testInfo, 'light');
});

test('[TPI-001] saved dark renders before hydration on a light system', async ({ page }, testInfo) => {
  await savedBeforeHydration(page, testInfo, 'dark');
});

test('[TPI-002] invalid and inaccessible storage fall back to a live CSS-only system scheme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await seed(page, 'inherit');
  await page.goto('/theme-initialization');
  await expect(page.locator('html')).toHaveAttribute('data-color-scheme', 'system');
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface('dark'));
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface('light'));
  await seed(page, null, true);
  await page.reload();
  await expect(page.getByTestId('theme-preference')).toHaveText('system');
  await page.getByRole('button', { name: 'Use dark', exact: true }).click();
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface('dark'));
});

test('[TPI-002] entirely disabled JavaScript retains readable system server content', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, colorScheme: 'dark' });
  const page = await context.newPage();

  await page.goto(`${baseURL}/theme-initialization`);
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface('dark'));
  await expect(page.getByRole('heading', { name: 'Saved theme before hydration' })).toBeVisible();
  await expect(page.getByTestId('theme-preference')).toHaveText('Waiting for hydration');
  await context.close();
});

test('[TPI-003] inherited and explicit nested scopes remain independent from document and OS choices', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await seed(page, 'dark');
  await page.goto('/theme-initialization');
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('color-scheme', 'dark');
  await expect(page.getByTestId('fixed-light-scope')).toHaveCSS('background-color', surface('light'));
  await expect(page.getByTestId('nested-inherit-scope')).toHaveCSS('background-color', surface('light'));
  await expect(page.getByTestId('fixed-dark-scope')).toHaveCSS('background-color', surface('dark'));
  await expect(page.getByTestId('custom-inherit-scope')).toHaveCSS('background-color', surface('dark', customTheme));
  await expect(page.getByTestId('independent-system-scope')).toHaveCSS('background-color', surface('light'));
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(page.getByTestId('independent-system-scope')).toHaveCSS('background-color', surface('dark'));
  await expect(page.getByTestId('fixed-light-scope')).toHaveCSS('background-color', surface('light'));
});

test('[TPI-004] consumer controls preserve bootstrap on mount and update appearance and storage without moving content', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await seed(page, 'light');
  await page.goto('/theme-initialization');
  await expect(page.getByTestId('theme-preference')).toHaveText('light');

  const before = await page.getByTestId('document-theme-scope').boundingBox();

  await page.getByRole('button', { name: 'Use dark', exact: true }).click();
  await expect(page.getByTestId('theme-preference')).toHaveText('dark');
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface('dark'));
  expect(await page.evaluate((key) => localStorage.getItem(key), storageKey)).toBe('dark');

  const after = await page.getByTestId('document-theme-scope').boundingBox();

  expect(before).not.toBeNull();
  expect(after).not.toBeNull();

  for (const dimension of ['x', 'y', 'width', 'height'] as const) {
    expect(Math.abs(before![dimension] - after![dimension])).toBeLessThanOrEqual(0.5);
  }

  // A new page has no test seeding script: both navigation and reload must read the real saved value.
  const revisit = await page.context().newPage();

  await revisit.goto('/theme-initialization');
  await expect(revisit.getByTestId('theme-preference')).toHaveText('dark');
  await revisit.reload();
  await expect(revisit.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface('dark'));
  await revisit.close();

  await page.getByRole('button', { name: 'Use system', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('theme-preference')).toHaveText('system');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface('light'));
  expect(await page.locator('script[data-md3-color-scheme-init]').count()).toBe(1);
});

test('[TPI-006] the early bootstrap works when CSP requires its nonce and hydration cannot load', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await seed(page, 'light');
  await page.route('**/theme-initialization', async (route) => {
    const response = await route.fetch();

    await route.fulfill({
      response,
      headers: {
        ...response.headers(),
        'content-security-policy': "script-src 'nonce-md3e-fixture-nonce'; style-src 'self' 'unsafe-inline'",
      },
    });
  });
  await page.goto('/theme-initialization');
  await expect(page.locator('script[data-md3-color-scheme-init]')).toHaveJSProperty('nonce', 'md3e-fixture-nonce');
  await expect(page.getByTestId('document-theme-scope')).toHaveCSS('background-color', surface('light'));
  await expect(page.getByTestId('theme-preference')).toHaveText('Waiting for hydration');
});

test('[TPI-007] bootstrap stylesheet remains inert without its script marker', async ({ page }) => {
  const wrapper = new URL('../../../../dist/init-color-scheme-script.css', import.meta.url);
  const imports = [...(await readFile(wrapper, 'utf8')).matchAll(/@import\s+"([^"]+)"/g)];
  const css = (
    await Promise.all(
      imports.map((match) => {
        const reference = match[1];

        if (!reference) {
          throw new Error('The emitted stylesheet import must have a reference.');
        }

        return readFile(new URL(reference, wrapper), 'utf8');
      }),
    )
  ).join('\n');

  expect(imports.length).toBeGreaterThan(0);
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.setContent(`<style>${css}</style><p>Only the stylesheet was imported.</p>`);
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'normal');
  await page.evaluate(() => {
    const marker = document.createElement('script');

    marker.type = 'application/json';
    marker.dataset.md3ColorSchemeInit = '';
    document.body.appendChild(marker);
  });
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light dark');
  await page.evaluate(() => {
    document.documentElement.dataset.colorScheme = 'light';
  });
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
  await page.locator('script[data-md3-color-scheme-init]').evaluate((marker) => marker.remove());
  await expect(page.locator('html')).toHaveCSS('color-scheme', 'normal');
});
