import { expect, test } from '@playwright/test';
import { avatarClasses } from '../avatar.classes';
import { avatarTokens } from '../avatar.tokens';

for (const order of ['before', 'after'] as const) {
  test(`AV-CSS-03/04: one ordinary class overrides Avatar size and shape ${order} library CSS`, async ({ page }) => {
    await page.goto('/selection-controls');

    for (const id of ['initial-avatar', 'small-avatar', 'large-avatar']) {
      const avatar = page.getByTestId(id);

      await expect(avatar).toHaveClass(new RegExp(avatarClasses.root));
      await avatar.evaluate((element) => element.classList.add('avatar-single-override'));
    }

    const override = await page.addStyleTag({
      content:
        '.avatar-single-override { inline-size: 47px; block-size: 47px; border-radius: 9px; background-color: rgb(221, 231, 241); color: rgb(21, 31, 41); font-size: 19px; }',
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    for (const id of ['initial-avatar', 'small-avatar', 'large-avatar']) {
      const avatar = page.getByTestId(id);

      await expect(avatar).toHaveCSS('width', '47px');
      await expect(avatar).toHaveCSS('height', '47px');
      await expect(avatar).toHaveCSS('border-radius', '9px');
      await expect(avatar).toHaveCSS('background-color', 'rgb(221, 231, 241)');
      await expect(avatar).toHaveCSS('color', 'rgb(21, 31, 41)');
      await expect(avatar).toHaveCSS('font-size', '19px');
    }
  });
}

test('AV-CSS-02/04/06: ancestor tokens survive every size, shape and native image lifecycle', async ({ page }) => {
  await page.goto('/selection-controls');
  await page.addStyleTag({
    content: `body {
      ${avatarTokens.containerSize}: 48px;
      ${avatarTokens.containerShape}: 11px;
      ${avatarTokens.containerColor}: rgb(221, 231, 241);
      ${avatarTokens.contentColor}: rgb(21, 31, 41);
      ${avatarTokens.fontFamily}: monospace;
      ${avatarTokens.fontSize}: 19px;
      ${avatarTokens.lineHeight}: 25px;
      ${avatarTokens.fontWeight}: 600;
      ${avatarTokens.letterSpacing}: 1px;
      ${avatarTokens.imageObjectFit}: contain;
    }`,
  });

  for (const id of ['initial-avatar', 'small-avatar', 'large-avatar', 'changing-avatar']) {
    const avatar = page.getByTestId(id);

    await expect(avatar).toHaveCSS('width', '48px');
    await expect(avatar).toHaveCSS('height', '48px');
    await expect(avatar).toHaveCSS('border-radius', '11px');
    await expect(avatar).toHaveCSS('background-color', 'rgb(221, 231, 241)');
    await expect(avatar).toHaveCSS('color', 'rgb(21, 31, 41)');
    await expect(avatar).toHaveCSS('font-family', 'monospace');
    await expect(avatar).toHaveCSS('font-size', '19px');
    await expect(avatar).toHaveCSS('line-height', '25px');
    await expect(avatar).toHaveCSS('font-weight', '600');
    await expect(avatar).toHaveCSS('letter-spacing', '1px');
    await expect(avatar).not.toHaveAttribute('style', /--md-comp-avatar-/);
  }

  const changing = page.getByTestId('changing-avatar');
  const image = changing.locator(`.${avatarClasses.img}`);
  const fallback = changing.locator(`.${avatarClasses.fallback}`);

  await changing.scrollIntoViewIfNeeded();
  await expect(changing).toHaveClass(new RegExp(avatarClasses.hasImage));
  await expect(image).toHaveAttribute('data-error', '');
  await expect(image).toHaveCSS('visibility', 'hidden');
  await expect(image).toHaveCSS('width', '48px');
  await expect(image).toHaveCSS('object-fit', 'contain');
  await expect(fallback).toHaveCSS('font-size', '19px');
  await expect(fallback).toHaveCSS('line-height', '25px');
  await expect(fallback).toHaveCSS('color', 'rgb(21, 31, 41)');
  await expect(fallback).not.toHaveAttribute('style', /--md-comp-avatar-/);
  await page.getByRole('button', { name: 'Load avatar image' }).click();
  await expect(image).toHaveCSS('visibility', 'visible');
  await expect(image).toHaveCSS('object-fit', 'contain');
  await expect(changing).toHaveCSS('width', '48px');
  await expect(changing).toHaveAccessibleName('Sam Rivers');
  await page.getByRole('button', { name: 'Break avatar image' }).click();
  await expect(image).toHaveCSS('visibility', 'hidden');
  await expect(fallback).toHaveText('SR');
  await expect(changing).toHaveCSS('height', '48px');
});
