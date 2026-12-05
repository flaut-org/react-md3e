import { expect, test } from '@playwright/test';
import { surfaceClasses, surfaceTokens } from '@flaut-travel/react-md3e/surface';

for (const order of ['before', 'after'] as const) {
  test(`SF-CSS-1/3: one ordinary Surface class overrides layered states ${order} library CSS`, async ({ page }) => {
    await page.goto('/surfaces');

    const surface = page.getByTestId('outlined-surface');

    await expect(surface).toHaveClass(new RegExp(surfaceClasses.root));
    await expect(surface).toHaveClass(new RegExp(surfaceClasses.outlined));
    await surface.evaluate((element) => element.classList.add('surface-customization-override'));
    await page.evaluate((position) => {
      const style = document.createElement('style');

      style.textContent =
        '.surface-customization-override { border-radius: 19px; border-width: 3px; background-color: rgb(221, 231, 241); color: rgb(21, 31, 41); box-shadow: none; }';

      if (position === 'before') {
        document.head.prepend(style);
      } else {
        document.head.append(style);
      }
    }, order);

    await expect(surface).toHaveCSS('border-radius', '19px');
    await expect(surface).toHaveCSS('border-top-width', '3px');
    await expect(surface).toHaveCSS('background-color', 'rgb(221, 231, 241)');
    await expect(surface).toHaveCSS('color', 'rgb(21, 31, 41)');
    await expect(surface).toHaveCSS('box-shadow', 'none');
  });
}

test('SF-CSS-3: ancestor tokens remain effective for every shape and elevation, with specific precedence', async ({
  page,
}) => {
  await page.goto('/surfaces');
  await page.addStyleTag({
    content: `body {
      ${surfaceTokens.containerColor}: rgb(221, 231, 241);
      ${surfaceTokens.color}: rgb(21, 31, 41);
      ${surfaceTokens.borderRadius}: 19px;
      ${surfaceTokens.outlineWidth}: 3px;
      ${surfaceTokens.outlineColor}: rgb(51, 61, 71);
      ${surfaceTokens.boxShadow}: rgb(1, 2, 3) 0px 1px 2px 0px;
      ${surfaceTokens.elevation2Shadow}: rgb(7, 8, 9) 0px 3px 4px 0px;
      ${surfaceTokens.outlinedContainerColor}: rgb(201, 211, 221);
      ${surfaceTokens.outlinedColor}: rgb(41, 51, 61);
    }`,
  });

  for (const shape of [
    'none',
    'extraSmall',
    'small',
    'medium',
    'large',
    'largeIncreased',
    'extraLarge',
    'extraLargeIncreased',
    'extraExtraLarge',
    'full',
  ]) {
    const surface = page.getByTestId(`surface-${shape}`);

    await expect(surface).toHaveCSS('border-radius', '19px');
    await expect(surface).toHaveCSS('background-color', 'rgb(221, 231, 241)');
    await expect(surface).toHaveCSS('color', 'rgb(21, 31, 41)');
    await expect(surface).not.toHaveAttribute('style', /--md-comp-surface-/);
  }

  for (const level of [0, 1, 2, 3, 4, 5]) {
    await expect(page.getByTestId(`elevation-${level}`)).toHaveCSS(
      'box-shadow',
      level === 2 ? 'rgb(7, 8, 9) 0px 3px 4px 0px' : 'rgb(1, 2, 3) 0px 1px 2px 0px',
    );
  }

  const outlined = page.getByTestId('outlined-surface');

  await expect(outlined).toHaveCSS('background-color', 'rgb(201, 211, 221)');
  await expect(outlined).toHaveCSS('color', 'rgb(41, 51, 61)');
  await expect(outlined).toHaveCSS('border-top-width', '3px');
  await expect(outlined).toHaveCSS('border-top-color', 'rgb(51, 61, 71)');

  await page.emulateMedia({ forcedColors: 'active' });
  await expect(page.getByTestId('elevation-2')).toHaveCSS('box-shadow', 'none');
  await expect(outlined).toHaveCSS('border-top-width', '1px');
});
