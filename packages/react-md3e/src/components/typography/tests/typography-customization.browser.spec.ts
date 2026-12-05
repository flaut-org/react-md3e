import { expect, test } from '@playwright/test';
import { typographyClasses, typographyTokens } from '@flaut-travel/react-md3e/typography';

test('TY-CSS-LAYER one ordinary class overrides every baseline/emphasized role in either stylesheet order', async ({
  page,
}) => {
  for (const order of ['before', 'after']) {
    await page.goto('/typography');

    const override = await page.addStyleTag({
      content: '.typography-single-override { font-size: 17px; line-height: 21px; font-weight: 800; }',
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    const examples = page.locator('[data-testid^="type-"]');

    await expect(examples).toHaveCount(30);
    await examples.evaluateAll((elements) => {
      for (const element of elements) {
        element.classList.add('typography-single-override');
      }
    });

    for (const example of await examples.all()) {
      await expect(example).toHaveClass(new RegExp(typographyClasses.root));
      await expect(example).toHaveCSS('font-size', '17px');
      await expect(example).toHaveCSS('line-height', '21px');
      await expect(example).toHaveCSS('font-weight', '800');
    }
  }
});

test('TY-CSS-TOKEN ancestor tokens override every role and inherit without shadowing system values', async ({
  page,
}) => {
  await page.goto('/typography');
  await page.addStyleTag({
    content: `
      .typography-token-scope {
        ${typographyTokens.fontFamily}: monospace;
        ${typographyTokens.fontSize}: 19px;
        ${typographyTokens.lineHeight}: 27px;
        ${typographyTokens.fontWeight}: 600;
        ${typographyTokens.letterSpacing}: 1px;
        ${typographyTokens.color}: #123456;
        ${typographyTokens.textAlign}: end;
      }
    `,
  });
  await page.locator('body').evaluate((element) => element.classList.add('typography-token-scope'));

  const examples = page.locator(
    '[data-testid^="type-"], [data-testid="inherited-text"], [data-testid="explicit-color"]',
  );

  await expect(examples).toHaveCount(32);

  for (const example of await examples.all()) {
    await expect(example).toHaveCSS('font-family', 'monospace');
    await expect(example).toHaveCSS('font-size', '19px');
    await expect(example).toHaveCSS('line-height', '27px');
    await expect(example).toHaveCSS('font-weight', '600');
    await expect(example).toHaveCSS('letter-spacing', '1px');
    await expect(example).toHaveCSS('color', 'rgb(18, 52, 86)');
    await expect(example).toHaveCSS('text-align', 'end');
  }

  await expect(page.getByTestId('semantic-em')).toHaveCSS('font-style', 'italic');
});
