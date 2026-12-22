import { expect, test } from '@playwright/test';
import { dialogClasses } from '../../dialog.classes';
import { dialogActionsClasses } from '../../dialog-actions/dialog-actions.classes';
import { dialogTitleClasses } from '../../dialog-title/dialog-title.classes';
import { dialogContentClasses } from '../dialog-content.classes';
import { dialogContentTokens } from '../dialog-content.tokens';

for (const fullScreen of [false, true]) {
  for (const dividers of [false, true]) {
    const mode = fullScreen ? 'fullscreen' : 'basic';
    const state = dividers ? 'divided' : 'plain';

    test(`DC-CSS-01/02/03/04/08 ${mode} ${state} body keeps defaults and inherited controls in every structural case`, async ({
      page,
    }, testInfo) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(
        `http://127.0.0.1:6106/iframe.html?id=components-dialog--${dividers ? 'long-content' : 'playground'}&viewMode=story&args=fullScreen:${fullScreen};fullWidth:true`,
      );
      await page.getByRole('button', { name: 'Open dialog', exact: true }).click();

      // Keep the actual native paper target after this test deliberately removes its title sibling.
      // Assert its exact semantics first, including the fullscreen title's embedded close control.
      const paper = page.locator(`.${dialogClasses.paper}`);
      const title = paper.locator(`:scope > .${dialogTitleClasses.root}`);
      const content = paper.locator(`:scope > .${dialogContentClasses.root}`);
      const actions = paper.locator(`:scope > .${dialogActionsClasses.root}`);
      const role = fullScreen ? 'dialog' : 'alertdialog';
      const accessibleName = fullScreen ? 'Close dialog Save this collection?' : 'Save this collection?';
      const basicStart = dividers ? '16px' : '0px';
      const normalStart = fullScreen ? '24px' : basicStart;
      const firstChildStart = fullScreen || !dividers ? '24px' : '16px';
      const basicActionsStart = dividers ? '24px' : '0px';

      await expect(paper).toHaveCount(1);
      await expect(paper).toHaveAttribute('role', role);
      await expect(paper).toHaveAttribute('aria-modal', 'true');
      await expect(paper).toHaveAccessibleName(accessibleName);
      await expect(title).toHaveAccessibleName(accessibleName);
      await expect(title).toHaveAttribute('id', /\S+/);
      await expect(paper).toHaveAttribute('aria-labelledby', (await title.getAttribute('id')) ?? 'missing-title-id');
      await expect(content).toHaveCount(1);
      await expect(content).toHaveAttribute('data-md3-dialog-content', '');
      await expect(content).toHaveAttribute('data-dividers', String(dividers));

      if (dividers) {
        await expect(content).toHaveClass(new RegExp(dialogContentClasses.dividers));
      } else {
        await expect(content).not.toHaveClass(new RegExp(dialogContentClasses.dividers));
      }

      await expect(content).not.toHaveAttribute('role');

      if (dividers) {
        // The divided story supplies long text; only the overflowing body joins the Tab sequence.
        expect(await content.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);
        await expect(content).toHaveAttribute('tabindex', '0');
      } else {
        await expect(content).not.toHaveAttribute('tabindex');
      }

      await expect(content).toHaveCSS('font-size', '14px');
      await expect(content).toHaveCSS('line-height', '20px');
      await expect(content).toHaveCSS('font-weight', '400');
      await expect(content).toHaveCSS('letter-spacing', '0.2px');
      await expect(content).toHaveCSS('padding-block-start', normalStart);
      await expect(content).toHaveCSS('padding-block-end', dividers ? '16px' : '24px');
      await expect(content).toHaveCSS('padding-inline-start', '24px');
      await expect(content).toHaveCSS('padding-inline-end', '24px');
      await expect(content).toHaveCSS('overflow-y', 'auto');
      await expect(content).toHaveCSS('min-height', '20px');
      await expect(content).toHaveCSS('border-block-start-width', dividers ? '1px' : '0px');
      await expect(content).toHaveCSS('border-block-end-width', dividers ? '1px' : '0px');
      await expect(actions).toHaveCSS('padding-block-start', fullScreen ? '4px' : basicActionsStart);

      // The content-owned adjacent-actions default must not mask public action padding controls.
      await page.evaluate(() => document.body.style.setProperty('--md-comp-dialog-actions-padding-block', '11px'));
      await expect(actions).toHaveCSS('padding-block-start', '11px');
      await expect(actions).toHaveCSS('padding-block-end', '11px');
      await page.evaluate(() =>
        document.body.style.setProperty('--md-comp-dialog-actions-padding-block-start', '13px'),
      );
      await expect(actions).toHaveCSS('padding-block-start', '13px');
      await expect(actions).toHaveCSS('padding-block-end', '11px');
      await page.evaluate(() => {
        document.body.style.removeProperty('--md-comp-dialog-actions-padding-block');
        document.body.style.removeProperty('--md-comp-dialog-actions-padding-block-start');
      });
      await expect(actions).toHaveCSS('padding-block-start', fullScreen ? '4px' : basicActionsStart);

      await page.evaluate((tokens) => {
        document.body.style.setProperty(tokens.fontFamily, 'Georgia, serif');
        document.body.style.setProperty(tokens.fontSize, '18px');
        document.body.style.setProperty(tokens.lineHeight, '28px');
        document.body.style.setProperty(tokens.fontWeight, '600');
        document.body.style.setProperty(tokens.letterSpacing, '1.1px');
        document.body.style.setProperty(tokens.color, 'rgb(31, 41, 51)');
        document.body.style.setProperty(tokens.paddingInline, '19px');
        document.body.style.setProperty(tokens.paddingBlockStart, '20px');
        document.body.style.setProperty(tokens.paddingBlockEnd, '22px');
        document.body.style.setProperty(tokens.dividerColor, 'rgb(71, 81, 91)');
        document.body.style.setProperty(tokens.dividerWidth, '3px');
      }, dialogContentTokens);
      await expect(content).toHaveCSS('font-family', 'Georgia, serif');
      await expect(content).toHaveCSS('font-size', '18px');
      await expect(content).toHaveCSS('line-height', '28px');
      await expect(content).toHaveCSS('min-height', '28px');
      await expect(content).toHaveCSS('font-weight', '600');
      await expect(content).toHaveCSS('letter-spacing', '1.1px');
      await expect(content).toHaveCSS('color', 'rgb(31, 41, 51)');
      await expect(content).toHaveCSS('padding-inline-start', '19px');
      await expect(content).toHaveCSS('padding-inline-end', '19px');
      await expect(content).toHaveCSS('padding-block-start', '20px');
      await expect(content).toHaveCSS('padding-block-end', '22px');
      await expect(content).not.toHaveAttribute('style', /--md-comp-dialog-content-/);

      if (dividers) {
        await expect(content).toHaveCSS('border-block-start-width', '3px');
        await expect(content).toHaveCSS('border-block-end-width', '3px');
        await expect(content).toHaveCSS('border-block-start-color', 'rgb(71, 81, 91)');
        await expect(content).toHaveCSS('border-block-end-color', 'rgb(71, 81, 91)');
      } else {
        await expect(content).toHaveCSS('border-block-start-width', '0px');
        await expect(content).toHaveCSS('border-block-end-width', '0px');
      }

      await content.evaluate(
        (node, token) => node.style.setProperty(token, '29px'),
        dialogContentTokens.paddingBlockStart,
      );
      await expect(content).toHaveCSS('padding-block-start', '29px');
      await content.evaluate((node, token) => node.style.removeProperty(token), dialogContentTokens.paddingBlockStart);
      await expect(content).toHaveCSS('padding-block-start', '20px');
      await paper.evaluate((node) => node.setAttribute('dir', 'rtl'));
      await expect(content).toHaveCSS('padding-inline-start', '19px');
      await expect(content).toHaveCSS('padding-inline-end', '19px');
      await page.screenshot({ path: testInfo.outputPath(`dialog-content-${mode}-${state}-inherited-tokens.png`) });

      await content.evaluate((node) => node.classList.add('consumer-content-override'));

      for (const placement of ['before', 'after']) {
        const style = await page.addStyleTag({
          content:
            '.consumer-content-override { color: rgb(41, 51, 61); font-size: 17px; padding: 9px; border-block: 2px dashed rgb(61, 71, 81); }',
        });

        if (placement === 'before') {
          await style.evaluate((node) => document.head.prepend(node));
        }

        await expect(content).toHaveClass(new RegExp(dialogContentClasses.root));
        await expect(content).toHaveCSS('color', 'rgb(41, 51, 61)');
        await expect(content).toHaveCSS('font-size', '17px');
        await expect(content).toHaveCSS('padding', '9px');
        await expect(content).toHaveCSS('border-block-start-width', '2px');
        await expect(content).toHaveCSS('border-block-end-width', '2px');
        await expect(content).toHaveCSS('border-block-start-style', 'dashed');
        await style.evaluate((node) => node.parentNode?.removeChild(node));
      }

      // Remove only a sibling to expose :first-child on the real rendered content root. No leaf
      // classes, divider state, private aliases or padding declarations are simulated by the test.
      await title.evaluate((node) => node.remove());
      await expect(content).toHaveCSS('padding-block-start', '20px');
      await page.evaluate((token) => document.body.style.removeProperty(token), dialogContentTokens.paddingBlockStart);
      await expect(content).toHaveCSS('padding-block-start', firstChildStart);
      await content.evaluate(
        (node, token) => node.style.setProperty(token, '31px'),
        dialogContentTokens.paddingBlockStart,
      );
      await expect(content).toHaveCSS('padding-block-start', '31px');
      await content.evaluate((node, token) => node.style.removeProperty(token), dialogContentTokens.paddingBlockStart);
      await expect(content).toHaveCSS('padding-block-start', firstChildStart);
    });
  }
}

for (const mode of ['long', 'fullScreen'] as const) {
  test(`DC-CSS-03/05/06 ${mode} long RTL content remains reachable while title and actions stay available`, async ({
    page,
  }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 480 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/dialog');
    await page.getByRole('button', { name: `Open ${mode} dialog`, exact: true }).click();

    const paper = page.getByTestId('fixture-dialog');
    const content = paper.locator(`:scope > .${dialogContentClasses.root}`);
    const title = paper.locator(`:scope > .${dialogTitleClasses.root}`);
    const actions = paper.locator(`:scope > .${dialogActionsClasses.root}`);

    await paper.evaluate((node) => node.setAttribute('dir', 'rtl'));
    await expect(content).toHaveCSS('overflow-y', 'auto');
    expect(await content.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);
    expect(await content.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);

    const before = await Promise.all([title.boundingBox(), actions.boundingBox()]);

    await content.evaluate((node) => {
      node.scrollTo({ top: node.scrollHeight });
    });
    expect(await content.evaluate((node) => node.scrollTop > 0)).toBe(true);
    expect(await content.evaluate((node) => node.scrollTop + node.clientHeight >= node.scrollHeight - 1)).toBe(true);

    const after = await Promise.all([title.boundingBox(), actions.boundingBox()]);

    for (let index = 0; index < before.length; index += 1) {
      expect(before[index]).not.toBeNull();
      expect(after[index]).not.toBeNull();
      expect(Math.abs(after[index]!.y - before[index]!.y)).toBeLessThanOrEqual(0.5);
      expect(after[index]!.y).toBeGreaterThanOrEqual(0);
      expect(after[index]!.y + after[index]!.height).toBeLessThanOrEqual(480.5);
    }

    await expect(paper.getByRole('button', { name: 'Cancel dialog', exact: true })).toBeInViewport();
    await page.screenshot({ path: testInfo.outputPath(`dialog-content-${mode}-rtl-scrolled.png`) });
    await page.keyboard.press('Escape');
    await expect(paper).toHaveCount(0);
    await expect(page.getByRole('button', { name: `Open ${mode} dialog`, exact: true })).toBeFocused();
  });
}
