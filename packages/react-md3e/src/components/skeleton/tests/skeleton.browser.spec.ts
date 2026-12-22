import { expect, test } from '@playwright/test';
import { skeletonClasses } from '../skeleton.classes';
import { skeletonTokens } from '../skeleton.tokens';

test('[SKL-001] Skeleton conceals text nodes and reserves their wrapped height', async ({ page }) => {
  for (const enlarged of [false, true]) {
    await page.emulateMedia({
      reducedMotion: enlarged ? 'reduce' : 'no-preference',
      forcedColors: enlarged ? 'active' : 'none',
    });
    await page.goto('/essentials');
    await page.evaluate((large) => {
      document.documentElement.dir = large ? 'rtl' : 'ltr';
      document.documentElement.style.fontSize = large ? '32px' : '16px';
    }, enlarged);

    const content = page.getByTestId('skeleton-content');
    const reference = await page.getByTestId('itinerary').evaluate((node) => node.getBoundingClientRect().height);
    const roots = content.locator('[data-md3-skeleton]');

    expect(reference).toBeGreaterThan(enlarged ? 48 : 24);
    expect(await roots.evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().height))).toEqual([
      reference,
      reference,
      reference,
      48,
    ]);
    await expect(roots.last()).toHaveCSS('width', '48px');
    await expect(roots.last()).toHaveText('0');

    for (const root of await roots.all()) {
      const visibility = await root.evaluate((node) => {
        const text = document.createTreeWalker(node, NodeFilter.SHOW_TEXT).nextNode();

        return text?.parentElement && getComputedStyle(text.parentElement).visibility;
      });

      expect(visibility).toBe('hidden');
    }

    const original = await content.screenshot();

    await roots.evaluateAll((nodes) => {
      for (const node of nodes) {
        const hidden = document.createElement('span');

        hidden.style.visibility = 'hidden';
        hidden.append(...node.childNodes);
        node.append(hidden);
      }
    });
    expect((await content.screenshot()).equals(original)).toBe(true);
  }
});

test('placeholders are decorative, size preserving and remove descendants from focus', async ({ page }) => {
  await page.goto('/essentials');

  const all = page.getByTestId('skeletons').locator('[data-md3-skeleton]');

  await expect(all).toHaveCount(4);
  await expect(all.nth(0)).toHaveCSS('width', '200px');
  await expect(all.nth(1)).toHaveCSS('border-radius', '12px');
  await expect(all.nth(2)).toHaveCSS('border-radius', '50%');
  await expect(all.nth(2)).toHaveCSS('animation-name', 'none');

  for (const skeleton of await all.all()) {
    await expect(skeleton).toHaveAttribute('aria-hidden', 'true');
  }

  await expect(page.getByTestId('inert-skeleton')).toHaveAttribute('inert', '');
  await page
    .getByTestId('inert-skeleton')
    .locator('button')
    .evaluate((node) => node.focus());
  await expect(page.getByTestId('inert-skeleton').locator('button')).not.toBeFocused();
});

test('Skeleton arrives styled without JavaScript and honors reduced motion and forced colors', async ({
  browser,
  page,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });

  try {
    const server = await context.newPage();

    await server.goto('http://127.0.0.1:3100/essentials');
    await expect(server.getByTestId('skeletons').locator('[data-variant="rounded"]')).toHaveCSS('height', '80px');
  } finally {
    await context.close();
  }

  await page.goto('/essentials');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.getByTestId('skeletons').locator('[data-animation="pulse"]').first()).toHaveCSS(
    'animation-name',
    'none',
  );
  expect(
    await page
      .getByTestId('skeletons')
      .locator('[data-animation="wave"]')
      .evaluate((node) => getComputedStyle(node, '::after').animationName),
  ).toBe('none');
  await page.emulateMedia({ forcedColors: 'active' });
  await expect(page.getByTestId('skeletons').locator('[data-md3-skeleton]').first()).toHaveCSS('outline-width', '1px');
});

test('SK-CSS-04 ancestor controls reach every root and child-sized roots retain local token precedence', async ({
  page,
}) => {
  await page.goto('/essentials');

  const region = page.getByTestId('skeletons');
  const roots = region.locator(`.${skeletonClasses.root}`);

  await expect(roots).toHaveCount(4);
  await region.evaluate((node, tokens) => {
    node.style.setProperty(tokens.containerColor, 'rgb(20, 30, 40)');
    node.style.setProperty(tokens.borderRadius, '19px');
    node.style.setProperty(tokens.blockSize, '72px');
  }, skeletonTokens);

  for (const root of await roots.all()) {
    await expect(root).toHaveCSS('background-color', 'rgb(20, 30, 40)');
    await expect(root).toHaveCSS('border-radius', '19px');
    expect(
      await root.evaluate((node, token) => node.style.getPropertyValue(token), skeletonTokens.containerColor),
    ).toBe('');
  }

  await expect(roots.nth(0)).toHaveCSS('height', '24px');
  await expect(roots.nth(1)).toHaveCSS('height', '80px');
  await expect(roots.nth(2)).toHaveCSS('height', '48px');

  const childSized = page.getByTestId('inert-skeleton');

  await expect(childSized).toHaveCSS('height', '72px');
  await expect(childSized.locator('button')).toHaveCSS('visibility', 'hidden');
  await childSized.evaluate((node, tokens) => {
    node.style.setProperty(tokens.containerColor, 'rgb(80, 90, 100)');
    node.style.setProperty(tokens.borderRadius, '23px');
    node.style.setProperty(tokens.blockSize, '96px');
  }, skeletonTokens);
  await expect(childSized).toHaveCSS('background-color', 'rgb(80, 90, 100)');
  await expect(childSized).toHaveCSS('border-radius', '23px');
  await expect(childSized).toHaveCSS('height', '96px');
  await expect(roots.nth(0)).toHaveCSS('background-color', 'rgb(20, 30, 40)');
});

test('SK-CSS-04/06 wave tint and cycle controls inherit without enabling false or reduced animation', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/essentials');

  const region = page.getByTestId('skeletons');
  const pulse = region.locator(`.${skeletonClasses.pulse}`).first();
  const wave = region.locator(`.${skeletonClasses.wave}`);
  const unanimated = region.locator(`.${skeletonClasses.circular}`);

  await region.evaluate((node, tokens) => {
    node.style.setProperty(tokens.waveColor, 'rgb(30, 60, 90)');
    node.style.setProperty(tokens.animationDuration, '3s');
  }, skeletonTokens);
  await expect(pulse).toHaveCSS('animation-duration', '3s');
  await expect(unanimated).toHaveCSS('animation-name', 'none');

  const waveStyle = await wave.evaluate((node) => {
    const style = getComputedStyle(node, '::after');

    return { background: style.backgroundImage, duration: style.animationDuration, animation: style.animationName };
  });

  expect(waveStyle.background).toContain('rgb(30, 60, 90)');
  expect(waveStyle.duration).toBe('3s');
  expect(waveStyle.animation).not.toBe('none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(pulse).toHaveCSS('animation-name', 'none');
  expect(await wave.evaluate((node) => getComputedStyle(node, '::after').animationName)).toBe('none');
});

test('SK-CSS-07 one ordinary consumer class wins before or after library styles', async ({ page }) => {
  await page.goto('/essentials');

  const roots = page.getByTestId('skeletons').locator(`.${skeletonClasses.root}`);

  await roots.evaluateAll((nodes) => {
    for (const node of nodes) {
      node.classList.add('skeleton-consumer');
    }
  });

  for (const before of [true, false]) {
    await page.evaluate((prepend) => {
      const style = document.createElement('style');

      style.dataset.skeletonConsumer = '';
      style.textContent = '.skeleton-consumer { background-color: rgb(120, 30, 80); border-radius: 27px; }';

      if (prepend) {
        document.head.prepend(style);
      } else {
        document.head.append(style);
      }
    }, before);

    for (const root of await roots.all()) {
      await expect(root).toHaveCSS('background-color', 'rgb(120, 30, 80)');
      await expect(root).toHaveCSS('border-radius', '27px');
    }

    await page.locator('style[data-skeleton-consumer]').evaluate((node) => node.remove());
  }
});
