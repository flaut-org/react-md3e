import { expect, test } from '@playwright/test';
import { shapeClasses } from '../shape.classes';
import { shapeTokens } from '../shape.tokens';

// The consumer route uses the built package; these literal maps do not replace its extracted CSS.
test('SH-CSS-01/03/07 variant classes target all gallery roots and follow real morph selection', async ({ page }) => {
  await page.goto('/surfaces');

  const gallery = page.getByTestId('shape-gallery').locator(`.${shapeClasses.root}`);

  await expect(gallery).toHaveCount(35);

  const states = await gallery.evaluateAll((elements) =>
    elements.map((element) => ({ variant: element.getAttribute('data-variant')!, classes: [...element.classList] })),
  );

  for (const { variant, classes } of states) {
    expect(classes.filter((value) => value.startsWith('md3e-Shape-variant'))).toEqual([
      `md3e-Shape-variant${variant[0]!.toUpperCase()}${variant.slice(1)}`,
    ]);
    expect(classes).toContain(shapeClasses.sizeLarge);
    expect(classes).toContain(shapeClasses.colorPrimaryContainer);
    expect(classes).toContain(shapeClasses.morphDisabled);
  }

  const demo = page.getByTestId('shape-morph-demo');
  const changing = demo.getByTestId('morphing-shape');

  await expect(changing).toHaveClass(new RegExp(shapeClasses.variantCircle));
  await expect(changing).toHaveClass(new RegExp(shapeClasses.morphEnabled));
  await demo.getByRole('button', { name: 'Flower', exact: true }).click();
  await expect(changing).toHaveClass(new RegExp(shapeClasses.variantFlower));
  await expect(changing).not.toHaveClass(new RegExp(shapeClasses.variantCircle));
  await demo.getByRole('button', { name: 'Disable morphing', exact: true }).click();
  await expect(changing).toHaveClass(new RegExp(shapeClasses.morphDisabled));
  await expect(changing).not.toHaveClass(new RegExp(shapeClasses.morphEnabled));
  await expect(changing).toHaveCSS('mask-image', /data:image\/svg\+xml/);
  await expect(changing).toHaveCSS('clip-path', 'none');
  await expect(page.getByRole('img', { name: 'Favorite illustration', exact: true })).toHaveClass(
    new RegExp(shapeClasses.root),
  );
});

test('SH-CSS-02/04/09 inherited tokens apply to every size/color and direct media, with nested local scope', async ({
  page,
}) => {
  await page.goto('/surfaces');
  await page.locator('body').evaluate((element, tokens) => {
    element.style.setProperty(tokens.size, '96px');
    element.style.setProperty(tokens.containerColor, '#123456');
    element.style.setProperty(tokens.color, '#ffffff');
    element.style.setProperty(tokens.imageObjectFit, 'contain');
    element.style.setProperty(tokens.iconSize, '50%');
    element.style.setProperty(tokens.morphDuration, '700ms');
    element.style.setProperty(tokens.morphEasing, 'ease-in-out');
  }, shapeTokens);

  const named = page.getByRole('img', { name: 'Favorite illustration', exact: true });
  const image = page.getByRole('img', { name: 'Scenic illustration', exact: true });
  const dark = page.getByRole('img', { name: 'Dark heart', exact: true });
  const demo = page.getByTestId('shape-morph-demo');
  const changing = demo.getByTestId('morphing-shape');

  for (const root of [
    named,
    image,
    dark,
    changing,
    page.getByTestId('shape-gallery').locator(`.${shapeClasses.root}`).first(),
  ]) {
    await expect(root).toHaveCSS('width', '96px');
    await expect(root).toHaveCSS('height', '96px');
    await expect(root).toHaveCSS('background-color', 'rgb(18, 52, 86)');
    await expect(root).toHaveCSS('color', 'rgb(255, 255, 255)');
    await expect(root).toHaveCSS('overflow', 'hidden');
  }

  await expect(image.locator('img')).toHaveCSS('width', '96px');
  await expect(image.locator('img')).toHaveCSS('height', '96px');
  await expect(image.locator('img')).toHaveCSS('object-fit', 'contain');
  await expect(named.locator('svg')).toHaveCSS('width', '48px');
  await expect(named.locator('svg')).toHaveCSS('height', '48px');
  await expect(named.locator('svg')).toHaveCSS('fill', 'rgb(255, 255, 255)');
  await expect(changing).toHaveCSS('transition-duration', '0.7s');
  await expect(changing).toHaveCSS('transition-timing-function', 'ease-in-out');
  await demo.getByRole('button', { name: 'Toggle shape size', exact: true }).click();
  await expect(changing).toHaveClass(new RegExp(shapeClasses.sizeSmall));
  await expect(changing).toHaveCSS('width', '96px');
  await changing.evaluate((element, tokens) => {
    element.setAttribute('dir', 'rtl');
    element.style.setProperty(tokens.size, '48px');
    element.style.setProperty(tokens.containerColor, '#654321');
  }, shapeTokens);
  await expect(changing).toHaveCSS('width', '48px');
  await expect(changing).toHaveCSS('height', '48px');
  await expect(changing).toHaveCSS('background-color', 'rgb(101, 67, 33)');
  await expect(changing).toHaveCSS('transform', 'none');
  await expect(named).toHaveCSS('width', '96px');
  await expect(named).toHaveCSS('background-color', 'rgb(18, 52, 86)');
});

test('SH-CSS-05 one ordinary root class wins in either stylesheet order without contour loss', async ({ page }) => {
  for (const order of ['before', 'after']) {
    await page.goto('/surfaces');

    const override = await page.addStyleTag({
      content: '.shape-single-override { inline-size: 104px; background-color: #123456; color: white; }',
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    const named = page.getByRole('img', { name: 'Favorite illustration', exact: true });
    const exact = page.getByTestId('shape-gallery').locator(`.${shapeClasses.root}`).first();

    // The gallery figure is a grid container: CSS Display blockifies its inline-grid item.
    for (const [root, display] of [
      [named, 'inline-grid'],
      [exact, 'grid'],
    ] as const) {
      await root.evaluate((element) => element.classList.add('shape-single-override'));
      await expect(root).toHaveCSS('width', '104px');
      await expect(root).toHaveCSS('height', '104px');
      await expect(root).toHaveCSS('background-color', 'rgb(18, 52, 86)');
      await expect(root).toHaveCSS('color', 'rgb(255, 255, 255)');
      await expect(root).toHaveCSS('display', display);
    }

    await expect(named).toHaveCSS('clip-path', /^polygon\(/);
    await expect(exact).toHaveCSS('mask-image', /data:image\/svg\+xml/);
  }
});

test('SH-CSS-06/09 canonical and legacy motion tokens preserve reduced-motion and forced-color precedence', async ({
  page,
}) => {
  await page.goto('/surfaces');

  const shape = page.getByTestId('shape-morph-demo').getByTestId('morphing-shape');

  await page.locator('body').evaluate((element, tokens) => {
    element.style.setProperty('--md3e-shape-morph-duration', '2s');
    element.style.setProperty('--md3e-shape-morph-easing', 'ease-in');
    element.style.setProperty(tokens.containerColor, '#123456');
    element.style.setProperty(tokens.color, '#abcdef');
  }, shapeTokens);
  await expect(shape).toHaveCSS('transition-duration', '2s');
  await expect(shape).toHaveCSS('transition-timing-function', 'ease-in');
  await shape.evaluate((element, tokens) => {
    element.style.setProperty(tokens.morphDuration, '700ms');
    element.style.setProperty(tokens.morphEasing, 'ease-out');
  }, shapeTokens);
  await expect(shape).toHaveCSS('transition-duration', '0.7s');
  await expect(shape).toHaveCSS('transition-timing-function', 'ease-out');
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
  await expect(shape).toHaveCSS('transition-duration', '0s');
  await expect(shape).toHaveCSS('forced-color-adjust', 'none');
  await expect(shape).not.toHaveCSS('background-color', 'rgb(18, 52, 86)');
  await expect(shape).not.toHaveCSS('color', 'rgb(171, 205, 239)');
  await expect(shape).toHaveCSS('clip-path', /^polygon\(/);
  await page.getByTestId('shape-morph-demo').getByRole('button', { name: 'Heart', exact: true }).click();
  await expect(shape).toHaveClass(new RegExp(shapeClasses.variantHeart));
  expect(await shape.evaluate((element) => element.getAnimations().length)).toBe(0);
});
