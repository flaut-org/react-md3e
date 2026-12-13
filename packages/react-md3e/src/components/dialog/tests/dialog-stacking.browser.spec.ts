import { expect, test } from '@playwright/test';
import { dialogClasses } from '../dialog.classes';

const storybook = process.env.STORYBOOK_URL ?? 'http://127.0.0.1:6106';

test('[DLG-101] nested Dialog scrims cover the parent and ordered Escape restores each invoker', async ({
  page,
}, testInfo) => {
  await page.goto(`${storybook}/iframe.html?id=components-dialog--nested-dialogs&viewMode=story`);

  const outerTrigger = page.getByRole('button', { name: 'Open dialog', exact: true });

  await outerTrigger.focus();
  await page.keyboard.press('Enter');

  const parent = page.getByRole('alertdialog', { name: 'Save this collection?' });
  const childTrigger = parent.getByRole('button', { name: 'Review discard confirmation' });

  await childTrigger.click();

  const child = page.getByRole('alertdialog', { name: 'Discard changes?' });
  const childRoot = page.locator(`.${dialogClasses.root}`).last();
  const childScrim = childRoot.locator(`:scope > .${dialogClasses.backdrop}`);

  await expect(child).toBeVisible();
  await expect(page.locator(`.${dialogClasses.backdrop}`)).toHaveCount(2);
  await expect(childScrim).toBeVisible();
  await expect(childScrim).toHaveCSS('opacity', '1');
  await child.evaluate((node) => Promise.all(node.getAnimations().map((animation) => animation.finished)));

  const viewport = page.viewportSize()!;
  const bounds = (await childScrim.boundingBox())!;

  expect(bounds.x).toBeCloseTo(0, 1);
  expect(bounds.y).toBeCloseTo(0, 1);
  expect(bounds.width).toBeCloseTo(viewport.width, 1);
  expect(bounds.height).toBeCloseTo(viewport.height, 1);
  expect(
    await childScrim.evaluate((node, classes) => {
      const paper = node.parentElement!.querySelector<HTMLElement>(`.${classes.paper}`)!;
      const box = paper.getBoundingClientRect();

      return (
        document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)?.closest(`.${classes.paper}`) === paper
      );
    }, dialogClasses),
  ).toBe(true);

  const parentPaper = page.locator(`.${dialogClasses.paper}`).first();

  expect(
    await parentPaper.evaluate((node, classes) => {
      const box = node.getBoundingClientRect();
      const elements = document.elementsFromPoint(box.x + 12, box.y + 12);
      const childViewportIndex = elements.findIndex((element) => element.classList.contains(classes.container));
      const parentIndex = elements.indexOf(node);

      return childViewportIndex >= 0 && childViewportIndex < parentIndex;
    }, dialogClasses),
  ).toBe(true);
  await page.screenshot({ path: testInfo.outputPath('nested-dialog-scrim.png') });
  await page.keyboard.press('Escape');
  await expect(child).toHaveCount(0);
  await expect(parent).toBeVisible();
  await expect(childTrigger).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(parent).toHaveCount(0);
  await expect(outerTrigger).toBeFocused();
});

test('[DLG-102] a vetoed outside dismissal retains editing focus without suppressing accepted dismissal', async ({
  page,
}, testInfo) => {
  await page.goto(`${storybook}/iframe.html?id=components-dialog--vetoed-dismissal&viewMode=story`);
  await page.getByRole('button', { name: 'Open dialog', exact: true }).click();

  const dialog = page.getByRole('dialog', { name: 'Save this collection?' });
  const field = dialog.getByLabel('Collection name');

  await expect(field).toBeFocused();
  await field.fill('Journey');
  await page.locator(`.${dialogClasses.container}`).click({ position: { x: 5, y: 5 } });
  await expect(dialog).toBeVisible();
  await expect(field).toBeFocused();
  await page.keyboard.type('Z');
  await expect(field).toHaveValue('JourneyZ');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeVisible();
  await expect(field).toBeFocused();
  await page.screenshot({ path: testInfo.outputPath('veto-retains-editing-focus.png') });
  await dialog.getByRole('button', { name: 'Cancel', exact: true }).click();
  await expect(dialog).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open dialog', exact: true })).toBeFocused();

  await page.goto(`${storybook}/iframe.html?id=components-dialog--form&viewMode=story`);
  await page.getByRole('button', { name: 'Open dialog', exact: true }).click();
  await expect(page.getByLabel('Collection name')).toBeFocused();
  await page.locator(`.${dialogClasses.container}`).click({ position: { x: 5, y: 5 } });
  await expect(page.getByRole('dialog', { name: 'Save this collection?' })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open dialog', exact: true })).toBeFocused();
});
