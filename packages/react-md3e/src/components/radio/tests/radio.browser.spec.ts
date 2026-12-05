import { expect, test } from '@playwright/test';
import { radioClasses } from '../radio.classes';
import { radioTokens } from '../radio.tokens';

test('radio group arrows select and skip disabled items while Space never clears selection', async ({ page }) => {
  await page.goto('/selection-controls');

  const group = page.getByRole('radiogroup', { name: 'Cabin', exact: true });
  const economy = group.getByRole('radio', { name: 'Economy' });
  const business = group.getByRole('radio', { name: 'Business' });

  await expect(economy).toHaveClass(new RegExp(radioClasses.checked));
  await expect(business).not.toHaveClass(new RegExp(radioClasses.checked));
  await economy.focus();
  await page.keyboard.press('ArrowDown');
  await expect(business).toBeFocused();
  await expect(business).toBeChecked();
  await expect(economy).not.toBeChecked();
  await expect(business).toHaveClass(new RegExp(radioClasses.checked));
  await expect(economy).not.toHaveClass(new RegExp(radioClasses.checked));
  await page.keyboard.press('Space');
  await expect(business).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await expect(economy).toBeFocused();
  await expect(economy).toBeChecked();
  await expect(group.getByRole('radio', { name: 'First class' })).toBeDisabled();
  await expect(page.getByTestId('control-state')).toHaveText('false / economy');

  const uncontrolled = page.getByRole('radiogroup', { name: 'RTL radios', exact: true });
  const first = uncontrolled.getByRole('radio', { name: 'RTL A', exact: true });
  const second = uncontrolled.getByRole('radio', { name: 'RTL B', exact: true });

  await expect(first).toHaveClass(new RegExp(radioClasses.checked));
  await second.click();
  await expect(second).toBeChecked();
  await expect(second).toHaveClass(new RegExp(radioClasses.checked));
  await expect(first).not.toHaveClass(new RegExp(radioClasses.checked));
  await second.focus();
  await page.keyboard.press('ArrowRight');
  await expect(first).toBeChecked();
  await expect(first).toHaveClass(new RegExp(radioClasses.checked));
  await expect(second).not.toHaveClass(new RegExp(radioClasses.checked));
});
test('group-level disabled/readOnly prevent both selection and ripple; enabled radios show ripple', async ({
  page,
}) => {
  await page.goto('/selection-controls');

  const disabled = page.getByRole('radio', { name: 'Disabled B' });
  const locked = page.getByRole('radio', { name: 'Read-only B' });

  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveClass(new RegExp(radioClasses.disabled));
  await expect(locked).toHaveClass(new RegExp(radioClasses.readOnly));
  await expect(locked).not.toHaveAttribute('aria-readonly');
  await expect(locked).toHaveAttribute('data-readonly', '');
  await expect(page.getByRole('radiogroup', { name: 'Read-only radios', exact: true })).toHaveAttribute(
    'aria-readonly',
    'true',
  );
  await disabled.evaluate((node) => (node as HTMLElement).click());
  await locked.click();
  await locked.focus();
  await page.keyboard.press('Space');
  await expect(disabled).not.toBeChecked();
  await expect(locked).not.toBeChecked();
  await expect(locked.locator('[data-md3-ripple-ink]')).toHaveCount(0);

  const radio = page.getByRole('radio', { name: 'Business', exact: true });

  await radio.scrollIntoViewIfNeeded();

  const box = (await radio.boundingBox())!;

  await page.mouse.move(box.x + 24, box.y + 24);
  await page.mouse.down();
  await expect(radio.locator('[data-md3-ripple-ink]')).toHaveCount(1);
  await page.mouse.up();
  await expect(radio.locator('[data-md3-ripple-ink]')).toHaveCount(0);
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await radio.click();
  await expect(radio).toBeChecked();
  await expect(radio.locator('[data-md3-ripple-ink]')).toHaveCount(0);
});

test('RC-01/02/04 inherited radio tokens preserve coupled geometry and disabled precedence', async ({ page }) => {
  await page.goto('/selection-controls');
  await page.locator('body').evaluate((element, tokens) => {
    element.style.setProperty(tokens.touchTargetSize, '52px');
    element.style.setProperty(tokens.stateLayerInset, '5px');
    element.style.setProperty(tokens.indicatorSize, '24px');
    element.style.setProperty(tokens.indicatorOutlineWidth, '3px');
    element.style.setProperty(tokens.dotSize, '12px');
    element.style.setProperty(tokens.indicatorColor, 'rgb(80, 40, 120)');
    element.style.setProperty(tokens.selectedIndicatorColor, 'rgb(10, 110, 80)');
    element.style.setProperty(tokens.disabledIndicatorColor, 'rgb(110, 110, 110)');
  }, radioTokens);

  const selected = page
    .getByRole('radiogroup', { name: 'Cabin', exact: true })
    .getByRole('radio', { name: 'Economy', exact: true });
  const unselected = page
    .getByRole('radiogroup', { name: 'Cabin', exact: true })
    .getByRole('radio', { name: 'Business', exact: true });
  const disabled = page.getByRole('radio', { name: 'Disabled A', exact: true });
  const indicator = selected.locator(`.${radioClasses.indicator}`);

  await expect(selected).toHaveCSS('width', '52px');
  await expect(selected).toHaveCSS('height', '52px');
  await expect(indicator).toHaveCSS('width', '24px');
  await expect(indicator).toHaveCSS('height', '24px');
  await expect(indicator).toHaveCSS('border-width', '3px');
  await expect(indicator).toHaveCSS('border-color', 'rgb(10, 110, 80)');
  await expect(unselected.locator(`.${radioClasses.indicator}`)).toHaveCSS('border-color', 'rgb(80, 40, 120)');
  await expect(disabled.locator(`.${radioClasses.indicator}`)).toHaveCSS('border-color', 'rgb(110, 110, 110)');
  await expect.poll(() => indicator.evaluate((element) => getComputedStyle(element, '::after').width)).toBe('12px');
  await expect
    .poll(() => indicator.evaluate((element) => getComputedStyle(element, '::after').backgroundColor))
    .toBe('rgb(10, 110, 80)');
  await expect(selected.locator(`.${radioClasses.ripple}`)).toHaveCSS('inset', '5px');

  await page.locator('body').evaluate((element, tokens) => {
    element.style.removeProperty(tokens.selectedIndicatorColor);
    element.style.removeProperty(tokens.disabledIndicatorColor);
  }, radioTokens);
  await expect(indicator).toHaveCSS('border-color', 'rgb(80, 40, 120)');
  await expect(disabled.locator(`.${radioClasses.indicator}`)).toHaveCSS('border-color', 'rgb(80, 40, 120)');

  await selected.evaluate((element, tokens) => element.style.setProperty(tokens.indicatorSize, '26px'), radioTokens);
  await expect(indicator).toHaveCSS('width', '26px');
  await expect(unselected.locator(`.${radioClasses.indicator}`)).toHaveCSS('width', '24px');

  const style = await page.addStyleTag({ content: '.radio-app-indicator { border-color: rgb(120, 20, 60); }' });

  await indicator.evaluate((element) => element.classList.add('radio-app-indicator'));

  for (const placement of ['before', 'after'] as const) {
    await style.evaluate((element, position) => {
      if (position === 'before') {
        document.head.prepend(element);
      } else {
        document.body.append(element);
      }
    }, placement);
    await expect(indicator).toHaveCSS('border-color', 'rgb(120, 20, 60)');
  }
});
