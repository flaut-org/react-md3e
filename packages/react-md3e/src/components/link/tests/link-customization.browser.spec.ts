import { expect, test } from '@playwright/test';
import { linkClasses, linkTokens } from '@flaut-travel/react-md3e/link';
import { typographyTokens } from '@flaut-travel/react-md3e/typography';

test('LK-CSS-1/5: one ordinary class overrides underline, color and focus in either stylesheet order', async ({
  page,
}) => {
  for (const order of ['before', 'after']) {
    await page.goto('/links');

    const override = await page.addStyleTag({
      content: `
        .link-local-override {
          color: #123456;
          text-decoration-line: overline;
          outline: 6px solid #654321;
          outline-offset: 8px;
        }
      `,
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    const link = page.getByTestId('link-hover');

    await link.evaluate((element) => element.classList.add('link-local-override'));
    await expect(link).toHaveClass(new RegExp(linkClasses.root));
    await expect(link).toHaveClass(new RegExp(linkClasses.underlineHover));
    await expect(link).toHaveCSS('color', 'rgb(18, 52, 86)');
    await expect(link).toHaveCSS('text-decoration-line', 'overline');
    await link.hover();
    await expect(link).toHaveCSS('text-decoration-line', 'overline');
    await page.keyboard.press('Tab');
    await link.focus();
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-width', '6px');
    await expect(link).toHaveCSS('outline-color', 'rgb(101, 67, 33)');
    await expect(link).toHaveCSS('outline-offset', '8px');
  }
});

test('LK-CSS-2/3/4: ancestor tokens reach inherited, named-role, hover and disabled roots without shadowing', async ({
  page,
}, testInfo) => {
  await page.goto('/links');
  await page.addStyleTag({
    content: `
      .link-token-scope {
        ${typographyTokens.color}: #abcdef;
        ${linkTokens.color}: #123456;
        ${linkTokens.underlineColor}: #345678;
        ${linkTokens.underlineThickness}: 2px;
        ${linkTokens.underlineOffset}: 5px;
        ${linkTokens.focusOutlineColor}: #654321;
        ${linkTokens.focusOutlineWidth}: 4px;
        ${linkTokens.focusOutlineOffset}: 7px;
        ${linkTokens.disabledOpacity}: 0.6;
      }
    `,
  });
  await page.locator('.link-fixture').evaluate((element) => element.classList.add('link-token-scope'));

  for (const id of ['link-primary', 'link-inherit', 'link-role', 'link-dark', 'link-button', 'link-variant-button']) {
    const link = page.getByTestId(id);

    await expect(link).toHaveClass(new RegExp(linkClasses.root));
    await expect(link).toHaveCSS('color', 'rgb(18, 52, 86)');
    await expect(link).toHaveCSS('text-decoration-color', 'rgb(52, 86, 120)');
    await expect(link).toHaveCSS('text-decoration-thickness', '2px');
    await expect(link).toHaveCSS('text-underline-offset', '5px');
  }

  const hover = page.getByTestId('link-hover');
  const disabled = page.getByRole('button', { name: 'Unavailable action' });

  await expect(hover).toHaveCSS('text-decoration-line', 'none');
  await hover.hover();
  await expect(hover).toHaveCSS('text-decoration-line', 'underline');
  await expect(hover).toHaveCSS('text-decoration-thickness', '2px');
  await page.keyboard.press('Tab');
  await hover.focus();
  await expect(hover).toHaveCSS('outline-width', '4px');
  await expect(hover).toHaveCSS('outline-offset', '7px');
  await expect(hover).toHaveCSS('outline-color', 'rgb(101, 67, 33)');
  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveCSS('color', 'rgb(18, 52, 86)');
  await expect(disabled).toHaveCSS('opacity', '0.6');
  await disabled.evaluate((element, token) => element.style.setProperty(token, '#765432'), linkTokens.disabledColor);
  await expect(disabled).toHaveCSS('color', 'rgb(118, 84, 50)');

  await page.getByTestId('link-dark-scope').evaluate((element, token) => {
    element.style.setProperty(token, '#fedcba');
  }, linkTokens.color);
  await expect(page.getByTestId('link-dark')).toHaveCSS('color', 'rgb(254, 220, 186)');
  await expect(page.getByTestId('link-primary')).toHaveCSS('color', 'rgb(18, 52, 86)');
  await page.screenshot({ path: testInfo.outputPath('link-token-scopes-keyboard.png'), fullPage: true });

  await page
    .locator('.link-fixture')
    .evaluate((element, token) => element.style.setProperty(token, 'initial'), linkTokens.color);

  for (const id of ['link-primary', 'link-inherit', 'link-role']) {
    await expect(page.getByTestId(id)).toHaveCSS('color', 'rgb(171, 205, 239)');
  }
});

test('LK-CSS-4/8: forced colors preserve native contrast and reduced motion with author tokens present', async ({
  page,
}) => {
  await page.goto('/links');
  await page.locator('.link-fixture').evaluate((element, tokens) => {
    element.style.setProperty(tokens.color, '#123456');
    element.style.setProperty(tokens.disabledColor, '#234567');
    element.style.setProperty(tokens.focusOutlineColor, '#345678');
    element.style.setProperty(tokens.disabledOpacity, '0.2');
  }, linkTokens);
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });

  const colors = await page.evaluate(() => {
    const values: Record<string, string> = {};

    for (const color of ['LinkText', 'ButtonText', 'GrayText', 'Highlight']) {
      const sample = document.createElement('span');

      sample.style.color = color;
      document.body.append(sample);
      values[color] = getComputedStyle(sample).color;
      sample.remove();
    }

    return values;
  });
  const link = page.getByTestId('link-role');
  const button = page.getByTestId('link-variant-button');
  const disabled = page.getByRole('button', { name: 'Unavailable action' });

  await expect(link).toHaveCSS('color', colors.LinkText!);
  await expect(button).toHaveCSS('color', colors.ButtonText!);
  await expect(disabled).toHaveCSS('color', colors.GrayText!);
  await expect(disabled).toHaveCSS('opacity', '1');
  await page.keyboard.press('Tab');
  await link.focus();
  await expect(link).toHaveCSS('outline-color', colors.Highlight!);
  await expect(link).toHaveCSS('outline-width', '3px');
  await expect(link).toHaveCSS('outline-offset', '3px');
  await expect(link).toHaveCSS('animation-name', 'none');
  await expect(link).toHaveCSS('transition-duration', '0s');
});
