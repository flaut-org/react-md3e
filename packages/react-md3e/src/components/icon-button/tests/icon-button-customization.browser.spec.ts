import { expect, test } from '@playwright/test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { IconButton, iconButtonClasses, iconButtonTokens } from '@flaut-travel/react-md3e/icon-button';

for (const order of ['before', 'after'] as const) {
  test(`IB-CSS-04 one ordinary public class overrides IconButton root before/after selection (${order})`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/components');
    await page.evaluate(
      ({ rootClass, placement }) => {
        const sheet = document.createElement('style');

        sheet.textContent = `.${rootClass} { color: rgb(31, 41, 51); font-size: 19px; }`;

        if (placement === 'before') {
          document.head.prepend(sheet);
        } else {
          document.head.append(sheet);
        }
      },
      { rootClass: iconButtonClasses.root, placement: order },
    );

    const toggle = page.getByRole('button', { name: 'Toggle favorite' });

    for (const selected of ['false', 'true']) {
      await expect(toggle).toHaveAttribute('aria-pressed', selected);
      await expect(toggle).toHaveCSS('color', 'rgb(31, 41, 51)');
      await expect(toggle).toHaveCSS('font-size', '19px');

      if (selected === 'false') {
        await toggle.click();
      }
    }
  });
}

test('IB-CSS-02 ancestor size/padding tokens apply every size and width while retaining the 48px target', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/components');

  const html = renderToStaticMarkup(
    createElement(
      'section',
      { 'data-testid': 'icon-geometry-tokens' },
      ...(['extraSmall', 'small', 'medium', 'large', 'extraLarge'] as const).flatMap((size) =>
        (['narrow', 'default', 'wide'] as const).map((width) =>
          createElement(IconButton, {
            children: '★',
            size,
            width,
            slotProps: { root: { 'aria-label': `${size} ${width}`, 'data-testid': `custom-${size}-${width}` } },
          }),
        ),
      ),
    ),
  );

  await page.evaluate((markup) => document.body.insertAdjacentHTML('beforeend', markup), html);
  await page.addStyleTag({
    content: `[data-testid='icon-geometry-tokens'] {
      ${iconButtonTokens.height}: 62px;
      ${iconButtonTokens.iconSize}: 28px;
      ${iconButtonTokens.paddingInline}: 22px;
      ${iconButtonTokens.containerColor}: rgb(220, 225, 230);
      ${iconButtonTokens.iconColor}: rgb(21, 31, 41);
    }`,
  });

  for (const size of ['extraSmall', 'small', 'medium', 'large', 'extraLarge']) {
    for (const width of ['narrow', 'default', 'wide']) {
      const button = page.getByTestId(`custom-${size}-${width}`);
      const container = button.locator(`.${iconButtonClasses.container}`);

      await expect(container).toHaveCSS('height', '62px');
      await expect(container).toHaveCSS('width', '72px');
      await expect(container).toHaveCSS('background-color', 'rgb(220, 225, 230)');
      await expect(button.locator(`.${iconButtonClasses.icon}`)).toHaveCSS('width', '28px');
      await expect(button).toHaveCSS('color', 'rgb(21, 31, 41)');
      expect((await button.boundingBox())!.width).toBeGreaterThanOrEqual(48);
      expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(48);
    }
  }

  await page.addStyleTag({
    content: `[data-testid='icon-geometry-tokens'] { ${iconButtonTokens.narrowPaddingInline}: 8px; }`,
  });
  await expect(page.getByTestId('custom-medium-narrow').locator(`.${iconButtonClasses.container}`)).toHaveCSS(
    'width',
    '44px',
  );
  await expect(page.getByTestId('custom-medium-narrow')).toHaveCSS('width', '48px');
});

test('IB-CSS-03 general and specific selected/disabled tokens have coherent color priority', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/components');

  const html = renderToStaticMarkup(
    createElement(
      'section',
      { 'data-testid': 'icon-state-tokens' },
      ...(['filled', 'tonal', 'outlined', 'standard'] as const).flatMap((variant) =>
        [false, true].map((disabled) =>
          createElement(IconButton, {
            children: '★',
            variant,
            selected: true,
            disabled,
            slotProps: { root: { 'aria-label': `${variant} state`, 'data-testid': `state-${variant}-${disabled}` } },
          }),
        ),
      ),
    ),
  );

  await page.evaluate((markup) => document.body.insertAdjacentHTML('beforeend', markup), html);
  await page.addStyleTag({
    content: `[data-testid='icon-state-tokens'] {
      ${iconButtonTokens.containerColor}: rgb(220, 225, 230);
      ${iconButtonTokens.iconColor}: rgb(21, 31, 41);
      ${iconButtonTokens.selectedContainerColor}: rgb(80, 90, 100);
      ${iconButtonTokens.selectedIconColor}: rgb(240, 245, 250);
      ${iconButtonTokens.disabledContainerColor}: rgb(190, 195, 200);
      ${iconButtonTokens.disabledIconColor}: rgb(61, 71, 81);
      ${iconButtonTokens.tonalSelectedContainerColor}: rgb(100, 120, 140);
    }`,
  });

  for (const variant of ['filled', 'tonal', 'outlined', 'standard']) {
    const enabled = page.getByTestId(`state-${variant}-false`);
    const disabled = page.getByTestId(`state-${variant}-true`);

    await expect(enabled).toHaveCSS('color', 'rgb(240, 245, 250)');
    await expect(enabled.locator(`.${iconButtonClasses.container}`)).toHaveCSS(
      'background-color',
      variant === 'tonal' ? 'rgb(100, 120, 140)' : 'rgb(80, 90, 100)',
    );
    await expect(disabled).toHaveCSS('color', 'rgb(61, 71, 81)');
    await expect(disabled.locator(`.${iconButtonClasses.container}`)).toHaveCSS(
      'background-color',
      'rgb(190, 195, 200)',
    );
  }
});
