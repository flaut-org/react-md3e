import { expect, test } from '@playwright/test';
import { dialogClasses } from '../dialog.classes';
import { dialogTokens } from '../dialog.tokens';
import { dialogContentClasses } from '../dialog-content/dialog-content.classes';

const forwardingStory = 'http://127.0.0.1:6106/iframe.html?id=components-dialog-slots--forwarding-parts&viewMode=story';

test('D-CSS-02/04 custom portal host inherits live tokens without copying unrelated trigger or paper values', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/dialog');

  const host = page.getByTestId('custom-dialog-host');
  const trigger = page.getByRole('button', { name: 'Open custom dialog', exact: true });

  await host.evaluate((node, tokens) => {
    node.style.setProperty(tokens.containerColor, 'rgb(12, 34, 56)');
    node.style.setProperty(tokens.borderRadius, '13px');
    node.style.setProperty(tokens.width, '360px');
    node.style.setProperty(tokens.maxWidth, '420px');
    node.style.setProperty(tokens.minWidth, '200px');
    node.style.setProperty(tokens.zIndex, '1501');
    node.style.setProperty(tokens.fontSize, '17px');
    node.style.setProperty(tokens.lineHeight, '25px');
    node.style.setProperty(tokens.fontWeight, '500');
    node.style.setProperty(tokens.letterSpacing, '0.8px');
    node.style.setProperty(tokens.fontFamily, 'Georgia, serif');
  }, dialogTokens);
  await trigger.evaluate(
    (node, token) => node.style.setProperty(token, 'rgb(240, 10, 10)'),
    dialogTokens.containerColor,
  );
  await trigger.click();

  const paper = host.getByRole('alertdialog', { name: 'Dialog demonstration' });
  const portal = host.locator(`.${dialogClasses.root}`);
  const backdrop = portal.locator(`.${dialogClasses.backdrop}`);

  await expect(portal).toHaveCSS('z-index', '1501');
  await expect(paper).toHaveClass(new RegExp(dialogClasses.paper));
  await expect(paper).toHaveCSS('background-color', 'rgb(12, 34, 56)');
  await expect(paper).toHaveCSS('border-radius', '13px');
  await expect(paper).toHaveCSS('width', '360px');
  await expect(paper).toHaveCSS('font-size', '17px');
  await expect(paper).toHaveCSS('line-height', '25px');
  await expect(paper).toHaveCSS('font-weight', '500');
  await expect(paper).toHaveCSS('letter-spacing', '0.8px');
  await expect(paper).toHaveCSS('font-family', 'Georgia, serif');
  await host.evaluate((node, token) => node.style.setProperty(token, 'rgb(23, 45, 67)'), dialogTokens.containerColor);
  await expect(paper).toHaveCSS('background-color', 'rgb(23, 45, 67)');
  await portal.evaluate((node, token) => node.style.setProperty(token, 'rgb(40, 50, 60)'), dialogTokens.backdropColor);
  await paper.evaluate((node, tokens) => {
    node.style.setProperty(tokens.containerColor, 'rgb(34, 56, 78)');
    node.style.setProperty(tokens.backdropColor, 'rgb(250, 240, 230)');
  }, dialogTokens);
  await expect(paper).toHaveCSS('background-color', 'rgb(34, 56, 78)');
  await expect(backdrop).toHaveCSS('background-color', 'rgb(40, 50, 60)');
  await page.screenshot({ path: testInfo.outputPath('dialog-physical-inheritance.png') });
  await page.keyboard.press('Escape');
  await expect(paper).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Custom return focus', exact: true })).toBeFocused();
});

test('D-CSS-01/05 forwarding native slots allow a single ordinary class before and after library styles', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(forwardingStory);
  await page.getByRole('button', { name: 'Open custom slot dialog', exact: true }).click();

  const paper = page.getByRole('alertdialog', { name: 'Custom slot dialog', exact: true });

  for (const placement of ['before', 'after']) {
    const style = await page.addStyleTag({
      content:
        '.slot-paper-class { background-color: rgb(54, 76, 98); border-radius: 7px; color: rgb(250, 240, 230); }',
    });

    if (placement === 'before') {
      await style.evaluate((node) => document.head.prepend(node));
    }

    await expect(paper).toHaveCSS('background-color', 'rgb(54, 76, 98)');
    await expect(paper).toHaveCSS('border-radius', '7px');
    await expect(paper).toHaveCSS('color', 'rgb(250, 240, 230)');
    await expect(paper).toHaveClass(new RegExp(dialogClasses.paper));
    await expect(paper).toHaveClass(/slot-paper-class/);
    await style.evaluate((node) => node.parentNode?.removeChild(node));
  }

  await paper.getByRole('button', { name: 'Check slot refs', exact: true }).click();
  await expect(page.getByTestId('dialog-refs-match')).toHaveText('true');
});

test('D-CSS-01/02/03 full-screen ignores width caps, uses effective paper scroll, and retains general/specific controls', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(
    'http://127.0.0.1:6106/iframe.html?id=components-dialog--playground&viewMode=story&args=fullScreen:true;fullWidth:true;scroll:body;maxWidth:md',
  );
  await page.getByRole('button', { name: 'Open dialog', exact: true }).click();

  const paper = page.getByRole('dialog', { name: 'Save this collection?' });
  const portal = page.locator(`.${dialogClasses.root}`);
  const container = portal.locator(`.${dialogClasses.container}`);

  for (const element of [paper, container]) {
    await expect(element).toHaveClass(new RegExp(dialogClasses.fullScreen));
    await expect(element).toHaveClass(new RegExp(dialogClasses.scrollPaper));
    await expect(element).not.toHaveClass(new RegExp(dialogClasses.scrollBody));
  }

  await expect(paper).toHaveClass(new RegExp(dialogClasses.maxWidthMd));
  await expect(paper).toHaveClass(new RegExp(dialogClasses.fullWidth));
  await expect(paper).toHaveCSS('width', '390px');
  await expect(paper).toHaveCSS('height', '844px');
  await expect(paper).toHaveCSS('border-radius', '0px');
  await expect(paper).toHaveCSS('box-shadow', 'none');
  await expect(container).toHaveCSS('padding', '0px');
  // A nested default cap is independent of the parent's private named-breakpoint calculation.
  await page.setViewportSize({ width: 1280, height: 900 });
  await paper.getByRole('button', { name: 'Review discard confirmation', exact: true }).click();

  const nested = page.getByRole('alertdialog', { name: 'Discard changes?', exact: true });

  await nested.evaluate((node, token) => node.style.setProperty(token, '100%'), dialogTokens.width);
  await expect(nested).toHaveCSS('width', '560px');
  await expect(nested).not.toHaveClass(new RegExp(dialogClasses.maxWidthMd));
  await page.keyboard.press('Escape');
  await expect(nested).toHaveCount(0);
  await expect(paper.getByRole('button', { name: 'Review discard confirmation', exact: true })).toBeFocused();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(paper).toHaveCSS('width', '390px');
  await portal.evaluate((node, tokens) => {
    node.style.setProperty(tokens.maxWidth, '180px');
    node.style.setProperty(tokens.borderRadius, '11px');
    node.style.setProperty(tokens.boxShadow, 'rgb(0, 0, 0) 0px 0px 0px 2px');
  }, dialogTokens);
  await expect(paper).toHaveCSS('width', '390px');
  await expect(paper).toHaveCSS('border-radius', '11px');
  await expect(paper).toHaveCSS('box-shadow', 'rgb(0, 0, 0) 0px 0px 0px 2px');
  await portal.evaluate((node, tokens) => {
    node.style.setProperty(tokens.fullScreenBorderRadius, '5px');
    node.style.setProperty(tokens.fullScreenBoxShadow, 'none');
  }, dialogTokens);
  await expect(paper).toHaveCSS('border-radius', '5px');
  await expect(paper).toHaveCSS('box-shadow', 'none');
  await page.screenshot({ path: testInfo.outputPath('dialog-fullscreen-overrides.png') });
  await page.keyboard.press('Escape');
  await expect(paper).toHaveCount(0);
});

test('D-CSS-01/03 body scroll and small explicit caps remain bounded by narrow viewport gutters', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(
    'http://127.0.0.1:6106/iframe.html?id=components-dialog--outside-scroll&viewMode=story&args=fullWidth:true;maxWidth:sm',
  );
  await page.getByRole('button', { name: 'Open dialog', exact: true }).click();

  const paper = page.getByRole('alertdialog', { name: 'Save this collection?' });
  const portal = page.locator(`.${dialogClasses.root}`);
  const container = portal.locator(`.${dialogClasses.container}`);

  await expect(paper).toHaveClass(new RegExp(dialogClasses.maxWidthSm));
  await expect(paper).toHaveClass(new RegExp(dialogClasses.fullWidth));

  for (const element of [paper, container]) {
    await expect(element).toHaveClass(new RegExp(dialogClasses.scrollBody));
    await expect(element).not.toHaveClass(new RegExp(dialogClasses.scrollPaper));
  }

  await expect(container).toHaveCSS('overflow-y', 'auto');
  await expect(paper.locator(`.${dialogContentClasses.root}`)).toHaveCSS('overflow-y', 'visible');
  await portal.evaluate((node, tokens) => {
    node.style.setProperty(tokens.maxWidth, '240px');
    node.style.setProperty(tokens.minWidth, '400px');
  }, dialogTokens);
  await expect(paper).toHaveCSS('width', '240px');

  const box = await paper.boundingBox();

  expect(box).not.toBeNull();
  expect(box!.x).toBeGreaterThanOrEqual(23);
  expect(box!.x + box!.width).toBeLessThanOrEqual(297);
  expect(await container.evaluate((node) => node.scrollHeight > node.clientHeight)).toBe(true);
  await page.keyboard.press('Escape');
  await expect(paper).toHaveCount(0);
});
