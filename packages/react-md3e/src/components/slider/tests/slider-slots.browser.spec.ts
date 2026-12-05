import { expect, test } from '@playwright/test';
import { sliderClasses } from '../slider.classes';
import { sliderTokens } from '../slider.tokens';

test('Slider named replacements preserve registered inputs, keyboard changes, external forms and ref cleanup', async ({
  page,
}) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('http://127.0.0.1:6106/iframe.html?id=components-slider-slots--composition&viewMode=story');

  const root = page.getByTestId('slider-slot-root');
  const minimum = root.getByRole('slider', { name: 'Slotted minimum' });
  const maximum = root.getByRole('slider', { name: 'Slotted maximum' });

  await expect(root).toHaveJSProperty('tagName', 'SECTION');
  await expect(root).toHaveAttribute('role', 'group');
  await expect(root.locator('[data-slot-rail]')).toHaveCount(2);
  await expect(root.locator('[data-slot-track]')).toHaveCount(1);
  await expect(root.locator('[data-slot-thumb]')).toHaveCount(2);
  await expect(root.locator('[data-slot-input]')).toHaveCount(2);
  await expect(root.locator('[data-slot-mark]')).toHaveCount(3);
  await expect(root.locator('[data-slot-mark-label]')).toHaveText(['Low', 'Middle', 'High']);
  await expect(root.locator('[data-slot-value-label]')).toHaveCount(2);
  await page.getByRole('button', { name: 'Read slider refs' }).click();
  await expect(page.getByTestId('slider-slot-refs')).toHaveText('registered');
  await minimum.focus();
  await minimum.press('ArrowRight');
  await expect(minimum).toHaveValue('21');
  await expect(minimum).toHaveAttribute('data-slot-value', '21');
  await expect(root).toHaveAttribute('data-values', '21,80');
  await expect(root.locator('[data-slot-track]')).toHaveAttribute('data-slot-interval', '21,80');
  await expect(root.locator('[data-slot-value-label][data-open="true"]')).toHaveText('21');
  await expect(page.getByTestId('slider-slot-counts')).toHaveText('1:1:1');
  await minimum.press('Tab');
  await expect(maximum).toBeFocused();
  await maximum.press('ArrowLeft');
  await expect(maximum).toHaveValue('79');
  await expect(root).toHaveAttribute('data-values', '21,79');
  await expect(page.getByTestId('slider-slot-counts')).toHaveText('2:2:3');
  await page.getByRole('button', { name: 'Read form values' }).click();
  await expect(page.getByTestId('slider-slot-form')).toHaveText('21,79');
  await page.getByRole('button', { name: 'Toggle slider' }).click();
  await page.getByRole('button', { name: 'Read slider refs' }).click();
  await expect(page.getByTestId('slider-slot-refs')).toHaveText('cleaned');
  await expect(root).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('Slider inherited public tokens couple native targets, split-track gaps and label clearance while one class overrides focused styling', async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const order of ['before', 'after']) {
    await page.goto('http://127.0.0.1:6106/iframe.html?id=components-slider-slots--composition&viewMode=story');

    const root = page.getByTestId('slider-slot-root');
    const control = root.locator(`.${sliderClasses.control}`);
    const minimum = root.getByRole('slider', { name: 'Slotted minimum' });
    const handle = root.locator(`.${sliderClasses.handle}`).first();
    const pill = root.locator(`.${sliderClasses.valueLabel}`).first();

    await expect(minimum).toHaveClass(new RegExp(`\\b${sliderClasses.input}\\b`));
    await expect(root).toHaveClass(new RegExp(`\\b${sliderClasses.range}\\b`));
    await root.locator('..').evaluate((element, tokens) => {
      element.style.setProperty(tokens.trackSize, '30px');
      element.style.setProperty(tokens.handleSize, '70px');
      element.style.setProperty(tokens.targetSize, '64px');
      element.style.setProperty(tokens.handleThickness, '6px');
      element.style.setProperty(tokens.activeHandleThickness, '3px');
      element.style.setProperty(tokens.handleGap, '9px');
      element.style.setProperty(tokens.markSize, '7px');
      element.style.setProperty(tokens.activeColor, 'rgb(10, 20, 30)');
      element.style.setProperty(tokens.valueLabelLineHeight, '40px');
      element.style.setProperty(tokens.valueLabelPaddingBlock, '11px');
      element.style.setProperty(tokens.valueLabelOffset, '16px');
      element.style.setProperty('--_md3e-context-slider-handle-color', 'rgb(90, 80, 70)');
    }, sliderTokens);

    await expect(root.locator(`.${sliderClasses.trackContainer}`)).toHaveCSS('block-size', '30px');
    await expect(control).toHaveCSS('block-size', '70px');
    await expect(root.locator(`.${sliderClasses.thumb}`).first()).toHaveCSS('inline-size', '64px');
    await expect(minimum).toHaveCSS('inline-size', '64px');
    await expect(handle).toHaveCSS('inline-size', '6px');
    await expect(handle).toHaveCSS('block-size', '70px');
    await expect(handle).toHaveCSS('background-color', 'rgb(10, 20, 30)');
    await expect(root.locator(`.${sliderClasses.mark}`).first()).toHaveCSS('inline-size', '7px');

    const resting = (await root.boundingBox())!;
    const controlBefore = (await control.boundingBox())!;
    const handleBefore = (await handle.boundingBox())!;
    const trackBefore = (await root.locator(`.${sliderClasses.track}`).boundingBox())!;

    expect(trackBefore.x - handleBefore.x - handleBefore.width).toBeCloseTo(9, 0);
    await minimum.focus();
    await expect(handle).toHaveCSS('inline-size', '3px');
    await expect(pill).toBeVisible();
    await expect(pill).toHaveCSS('line-height', '40px');
    await expect(pill).toHaveCSS('block-size', '62px');

    const focused = (await root.boundingBox())!;
    const controlAfter = (await control.boundingBox())!;
    const fieldLabel = (await root.locator(`.${sliderClasses.label}`).boundingBox())!;
    const valueLabel = (await pill.boundingBox())!;

    expect(focused.height).toBeCloseTo(resting.height, 1);
    expect(controlAfter.y).toBeCloseTo(controlBefore.y, 1);
    expect(valueLabel.y - fieldLabel.y - fieldLabel.height).toBeGreaterThanOrEqual(7.5);
    await root.evaluate(
      (element, token) => element.style.setProperty(token, 'rgb(31, 41, 51)'),
      sliderTokens.handleColor,
    );
    await expect(handle).toHaveCSS('background-color', 'rgb(31, 41, 51)');

    const override = await page.addStyleTag({
      content: '.slider-consumer-handle { inline-size: 9px; background-color: rgb(3, 4, 5); }',
    });

    if (order === 'before') {
      await override.evaluate((element) => document.head.prepend(element));
    }

    await handle.evaluate((element) => element.classList.add('slider-consumer-handle'));
    await expect(handle).toHaveCSS('inline-size', '9px');
    await expect(handle).toHaveCSS('background-color', 'rgb(3, 4, 5)');
    await minimum.press('ArrowRight');
    await expect(minimum).toHaveValue('21');
    await expect(handle).toHaveCSS('inline-size', '9px');
    await root.screenshot({ path: testInfo.outputPath(`slider-token-clearance-${order}.png`) });
  }
});
