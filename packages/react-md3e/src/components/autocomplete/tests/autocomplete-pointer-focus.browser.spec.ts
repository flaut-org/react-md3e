import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { openStory } from '../../../../tests/browser/ui-quality/storybook';

test.use({ baseURL: process.env.AUTOCOMPLETE_STORYBOOK_URL ?? 'http://127.0.0.1:6106' });

async function finishPopupMotion(popup: Locator) {
  await expect(popup).not.toHaveAttribute('data-starting-style', '');
  await popup.evaluate((element) => element.getAnimations().forEach((animation) => animation.finish()));
}

async function stateLayerOpacity(option: Locator) {
  return option.evaluate((element) => getComputedStyle(element, '::before').opacity);
}

test('[ACP-001] pointer hover has a state layer without a keyboard focus frame in both color schemes', async ({
  page,
}, testInfo) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await openStory(page, 'components-autocomplete--playground', { colorScheme });

    const input = page.getByRole('combobox', { name: 'Destination', exact: true });

    await input.click();
    await finishPopupMotion(page.locator('[data-md3-autocomplete-popup]'));

    const option = page.getByRole('option', { name: 'Rome', exact: true });
    const initialBounds = await option.boundingBox();

    await option.hover();
    await expect(option).toHaveCSS('outline-style', 'none');
    await expect.poll(() => stateLayerOpacity(option)).toBe('0.08');
    await testInfo.attach(`pointer-hover-${colorScheme}.png`, {
      body: await page.screenshot(),
      contentType: 'image/png',
    });
    await expect(input).toBeFocused();
    await expect(input).toHaveValue('');
    expect(await option.boundingBox()).toEqual(initialBounds);
    await option.click();
    await expect(input).toHaveValue('Rome');
    await expect(input).toHaveAttribute('aria-expanded', 'false');
  }
});

test('[ACP-002] keyboard focus and independent pointer hover remain distinct before selecting', async ({
  page,
}, testInfo) => {
  await openStory(page, 'components-autocomplete--playground');

  const input = page.getByRole('combobox', { name: 'Destination', exact: true });

  await input.click();
  await finishPopupMotion(page.locator('[data-md3-autocomplete-popup]'));
  await input.press('ArrowDown');

  const keyboardOption = page.getByRole('option', { name: 'Paris', exact: true });
  const hoveredOption = page.getByRole('option', { name: 'Rome', exact: true });
  const keyboardId = (await keyboardOption.getAttribute('id'))!;
  const keyboardBounds = await keyboardOption.boundingBox();
  const hoveredBounds = await hoveredOption.boundingBox();

  await expect(input).toHaveAttribute('aria-activedescendant', keyboardId);
  await expect(keyboardOption).toHaveCSS('outline-width', '3px');
  await expect(keyboardOption).toHaveCSS('outline-style', 'solid');
  await hoveredOption.hover();
  await expect.poll(() => stateLayerOpacity(hoveredOption)).toBe('0.08');
  await expect(keyboardOption).toHaveCSS('outline-width', '3px');
  await expect(hoveredOption).toHaveCSS('outline-style', 'none');
  await expect(input).toHaveAttribute('aria-activedescendant', keyboardId);
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('');
  expect(await keyboardOption.boundingBox()).toEqual(keyboardBounds);
  expect(await hoveredOption.boundingBox()).toEqual(hoveredBounds);
  await testInfo.attach('keyboard-and-pointer.png', { body: await page.screenshot(), contentType: 'image/png' });
  await input.press('Enter');
  await expect(input).toHaveValue('Paris');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
});

test('[ACP-003] pointer selection accepts the hovered option while another option has keyboard focus', async ({
  page,
}) => {
  await openStory(page, 'components-autocomplete--playground');

  const input = page.getByRole('combobox', { name: 'Destination', exact: true });

  await input.click();
  await finishPopupMotion(page.locator('[data-md3-autocomplete-popup]'));
  await input.press('ArrowDown');
  await page.getByRole('option', { name: 'Rome', exact: true }).click();
  await expect(input).toHaveValue('Rome');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
});

test('[ACP-004] automatic keyboard highlight survives pointer hover in reduced motion and forced colors', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
  await openStory(page, 'components-autocomplete--auto-highlight');

  const input = page.getByRole('combobox', { name: 'Destination', exact: true });

  await input.click();
  await input.fill('i');

  const keyboardOption = page.getByRole('option', { name: 'Paris', exact: true });
  const hoveredOption = page.getByRole('option', { name: 'Kyiv', exact: true });

  await expect(keyboardOption).toHaveCSS('outline-width', '3px');
  await expect(keyboardOption).toHaveCSS('outline-style', 'solid');
  await hoveredOption.hover();
  await expect(hoveredOption).toHaveCSS('outline-style', 'none');
  await expect(keyboardOption).toHaveCSS('outline-width', '3px');
  await expect(input).toBeFocused();
  await expect(input).toHaveValue('i');
  await testInfo.attach('forced-colors-auto-highlight.png', {
    body: await page.screenshot(),
    contentType: 'image/png',
  });
  await input.press('Enter');
  await expect(input).toHaveValue('Paris');
});

test('[ACP-005] pointer opening a selected value does not frame it before keyboard navigation', async ({ page }) => {
  await openStory(page, 'components-autocomplete--with-value');

  const input = page.getByRole('combobox', { name: 'Destination', exact: true });

  await input.click();
  await finishPopupMotion(page.locator('[data-md3-autocomplete-popup]'));

  const selected = page.getByRole('option', { name: 'Paris', exact: true });

  await expect(selected).toHaveAttribute('aria-selected', 'true');
  await expect(selected).toHaveCSS('outline-style', 'none');
  await input.press('ArrowDown');

  const activeId = (await input.getAttribute('aria-activedescendant'))!;
  const active = page.locator(`[id="${activeId}"]`);

  await expect(active).toHaveCSS('outline-style', 'solid');
  await expect(active).toHaveCSS('outline-width', '3px');
  await expect(input).toBeFocused();
  await input.press('Escape');
  await input.click();
  await expect(selected).toHaveCSS('outline-style', 'none');
});
