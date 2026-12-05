import { expect, test } from '@playwright/test';
import { dialogTitleClasses } from '../dialog-title.classes';
import { dialogTitleTokens } from '../dialog-title.tokens';

for (const mode of ['basic', 'fullScreen'] as const) {
  test(`DT-CSS-01/02/03/04/05 ${mode} title keeps its native identity, defaults and inherited token precedence`, async ({
    page,
  }, testInfo) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/dialog');
    await page.getByRole('button', { name: `Open ${mode} dialog`, exact: true }).click();

    const paper = page.getByTestId('fixture-dialog');
    const title = paper.getByRole('heading', { name: 'Dialog demonstration' });

    await expect(title).toHaveCount(1);
    await expect(title).toHaveClass(new RegExp(dialogTitleClasses.root));
    await expect(title).toHaveAttribute('data-md3-dialog-title', '');
    await expect(paper).toHaveAccessibleName(/Dialog demonstration/);
    await expect(title).toHaveAttribute('id', /\S+/);
    await expect(paper).toHaveAttribute('aria-labelledby', (await title.getAttribute('id')) ?? 'missing-title-id');
    await expect(title).toHaveCSS('font-size', mode === 'basic' ? '24px' : '22px');
    await expect(title).toHaveCSS('line-height', mode === 'basic' ? '32px' : '28px');
    await expect(title).toHaveCSS('font-weight', '400');
    await expect(title).toHaveCSS('padding-top', mode === 'basic' ? '24px' : '4px');
    await expect(title).toHaveCSS('padding-bottom', mode === 'basic' ? '16px' : '4px');
    await expect(title).toHaveCSS('padding-inline-start', '24px');

    if (mode === 'basic') {
      const icon = title.locator(`.${dialogTitleClasses.icon}`);

      await expect(title).toHaveClass(new RegExp(dialogTitleClasses.hasIcon));
      await expect(title).toHaveCSS('text-align', 'center');
      await expect(icon).toHaveAttribute('aria-hidden', 'true');
      await expect(icon).toHaveCSS('inline-size', '24px');
      await expect(icon).toHaveCSS('block-size', '24px');
      await expect(icon).toHaveCSS('margin-block-end', '16px');
    } else {
      await expect(title).not.toHaveClass(new RegExp(dialogTitleClasses.hasIcon));
      await expect(title.locator(`.${dialogTitleClasses.icon}`)).toHaveCount(0);
      await expect(title).toHaveCSS('min-height', '56px');
      await expect(title).toHaveCSS('gap', '8px');
    }

    await page.evaluate((tokens) => {
      document.body.style.setProperty(tokens.fontFamily, 'Georgia, serif');
      document.body.style.setProperty(tokens.fontSize, '30px');
      document.body.style.setProperty(tokens.lineHeight, '40px');
      document.body.style.setProperty(tokens.fontWeight, '600');
      document.body.style.setProperty(tokens.letterSpacing, '1.2px');
      document.body.style.setProperty(tokens.minHeight, '96px');
      document.body.style.setProperty(tokens.gap, '13px');
      document.body.style.setProperty(tokens.paddingBlock, '10px 14px');
      document.body.style.setProperty(tokens.paddingInline, '21px');
      document.body.style.setProperty(tokens.color, 'rgb(21, 31, 41)');
      document.body.style.setProperty(tokens.iconSize, '32px');
      document.body.style.setProperty(tokens.iconColor, 'rgb(51, 61, 71)');
      document.body.style.setProperty(tokens.iconGap, '18px');
    }, dialogTitleTokens);
    await expect(title).toHaveCSS('font-family', 'Georgia, serif');
    await expect(title).toHaveCSS('font-size', '30px');
    await expect(title).toHaveCSS('line-height', '40px');
    await expect(title).toHaveCSS('font-weight', '600');
    await expect(title).toHaveCSS('letter-spacing', '1.2px');
    await expect(title).toHaveCSS('min-height', '96px');
    await expect(title).toHaveCSS('gap', '13px');
    await expect(title).toHaveCSS('padding-top', '10px');
    await expect(title).toHaveCSS('padding-bottom', '14px');
    await expect(title).toHaveCSS('padding-inline-start', '21px');
    await expect(title).toHaveCSS('color', 'rgb(21, 31, 41)');
    await expect(title).not.toHaveAttribute('style', /--md-comp-dialog-title-/);

    if (mode === 'basic') {
      const icon = title.locator(`.${dialogTitleClasses.icon}`);

      await expect(icon).toHaveCSS('inline-size', '32px');
      await expect(icon).toHaveCSS('block-size', '32px');
      await expect(icon).toHaveCSS('margin-block-end', '18px');
      await expect(icon).toHaveCSS('color', 'rgb(51, 61, 71)');
      await expect(icon).not.toHaveAttribute('style', /--md-comp-dialog-title-/);
    }

    await title.evaluate((node, token) => node.style.setProperty(token, '35px'), dialogTitleTokens.fontSize);
    await expect(title).toHaveCSS('font-size', '35px');
    await title.evaluate((node, token) => node.style.removeProperty(token), dialogTitleTokens.fontSize);
    await expect(title).toHaveCSS('font-size', '30px');
    await paper.evaluate((node) => node.setAttribute('dir', 'rtl'));
    await expect(title).toHaveCSS('padding-inline-start', '21px');
    await expect(title).toHaveCSS('padding-inline-end', '21px');
    await page.screenshot({ path: testInfo.outputPath(`dialog-title-${mode}-inherited-tokens.png`) });
    await page.keyboard.press('Escape');
    await expect(paper).toHaveCount(0);
    await expect(page.getByRole('button', { name: `Open ${mode} dialog`, exact: true })).toBeFocused();
  });

  test(`DT-CSS-01/06 a single ordinary class overrides ${mode} title before and after library CSS`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/dialog');
    await page.getByRole('button', { name: `Open ${mode} dialog`, exact: true }).click();

    const title = page.getByTestId('fixture-dialog').getByRole('heading', { name: 'Dialog demonstration' });
    const icon = title.locator(`.${dialogTitleClasses.icon}`);

    await title.evaluate((node) => node.classList.add('consumer-title-override'));

    if (mode === 'basic') {
      await icon.evaluate((node) => node.classList.add('consumer-icon-override'));
    }

    for (const placement of ['before', 'after']) {
      const style = await page.addStyleTag({
        content:
          '.consumer-title-override { font-size: 19px; min-height: 88px; gap: 11px; padding: 9px; text-align: left; color: rgb(41, 51, 61); } .consumer-icon-override { inline-size: 36px; block-size: 36px; margin-block-end: 7px; color: rgb(71, 81, 91); }',
      });

      if (placement === 'before') {
        await style.evaluate((node) => document.head.prepend(node));
      }

      await expect(title).toHaveClass(new RegExp(dialogTitleClasses.root));
      await expect(title).toHaveCSS('font-size', '19px');
      await expect(title).toHaveCSS('min-height', '88px');
      await expect(title).toHaveCSS('gap', '11px');
      await expect(title).toHaveCSS('padding', '9px');
      await expect(title).toHaveCSS('text-align', 'left');
      await expect(title).toHaveCSS('color', 'rgb(41, 51, 61)');

      if (mode === 'basic') {
        await expect(icon).toHaveClass(new RegExp(dialogTitleClasses.icon));
        await expect(icon).toHaveCSS('inline-size', '36px');
        await expect(icon).toHaveCSS('block-size', '36px');
        await expect(icon).toHaveCSS('margin-block-end', '7px');
        await expect(icon).toHaveCSS('color', 'rgb(71, 81, 91)');
      }

      await style.evaluate((node) => node.parentNode?.removeChild(node));
    }
  });
}
