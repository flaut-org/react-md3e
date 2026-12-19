import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';
import { checkboxClasses, radioClasses, searchClasses, sliderClasses, switchClasses } from '@flaut-travel/react-md3e';

test.use({ hasTouch: true });

async function setDisabled(page: Page, disabled: boolean) {
  await page.locator('#outer').evaluate((outer, next) => outer.toggleAttribute('disabled', next), disabled);
  await expect(page.getByRole('checkbox', { name: 'Terms' })).toHaveJSProperty('tabIndex', disabled ? -1 : 0);
}

async function formState(page: Page) {
  return page.evaluate(() => {
    const form = document.querySelector('form')!;

    return { valid: form.checkValidity(), values: Object.fromEntries(new FormData(form)) };
  });
}

// Use physical coordinates: locator.click() can reject the action based on the fieldset alone.
async function press(page: Page, target: Locator, fraction = 0.5) {
  await target.scrollIntoViewIfNeeded();

  const box = (await target.boundingBox())!;
  const x = box.x + box.width * fraction;
  const y = box.y + box.height / 2;

  await page.mouse.click(x, y);
  await page.touchscreen.tap(x, y);
}

test.beforeEach(async ({ page }) => {
  await page.goto('/disabled-fieldsets');
  await expect(page.getByRole('checkbox', { name: 'Terms' })).toHaveAttribute('aria-disabled', 'true');
});

test('FDS-001 disabled proxies block pointer, touch and keyboard without disabling links or the first legend', async ({
  page,
  browserName,
}) => {
  const legend = page.getByRole('checkbox', { name: 'Edit preferences' });
  const terms = page.getByRole('checkbox', { name: 'Terms' });
  const updates = page.getByRole('switch', { name: 'Updates' });
  const seat = page.getByRole('radio', { name: 'Window' });
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';

  await page.keyboard.press(tab);
  await expect(legend).toBeFocused();
  await page.keyboard.press('Space');
  await expect(legend).toBeChecked();
  await page.keyboard.press(tab);
  await expect(page.getByRole('link', { name: 'Help' })).toBeFocused();
  await page.keyboard.press(tab);
  await expect(page.getByRole('button', { name: 'Set destination' })).toBeFocused();

  await expect(terms).toContainClass(checkboxClasses.disabled);
  await expect(page.getByRole('radiogroup')).toHaveAttribute('aria-disabled', 'true');
  await expect(seat).toContainClass(radioClasses.disabled);
  await expect(page.locator(`.${sliderClasses.root}`)).toContainClass(sliderClasses.disabled);
  await expect(updates.locator(`.${switchClasses.track}`)).toHaveCSS(
    'background-color',
    await page
      .getByRole('switch', { name: 'Locked' })
      .locator(`.${switchClasses.track}`)
      .evaluate((track) => getComputedStyle(track).backgroundColor),
  );

  for (const control of [terms, updates, seat]) {
    await expect(control).toHaveAttribute('aria-disabled', 'true');
    await expect(control).toHaveJSProperty('tabIndex', -1);
    await press(page, control);
    await control.press('Space');
    await expect(control).not.toBeChecked();
  }

  await press(page, page.getByRole('checkbox', { name: 'Native' }));
  await press(page, page.locator(`.${sliderClasses.control}`), 0.8);
  await expect(page.getByRole('slider')).toHaveValue('30');
  await expect(page.getByTestId('events')).toBeEmpty();
  expect(await formState(page)).toEqual({ valid: true, values: { legend: 'on' } });

  // Inserting an earlier legend revokes the original exemption without changing disabled.
  await page.locator('#outer').evaluate((outer) => outer.prepend(document.createElement('legend')));
  await expect(legend).toHaveAttribute('aria-disabled', 'true');
  expect(await formState(page)).toEqual({ valid: true, values: {} });
  await page
    .locator('#outer > legend')
    .first()
    .evaluate((first) => first.remove());
  await expect(legend).toHaveJSProperty('tabIndex', 0);
  expect(await formState(page)).toEqual({ valid: true, values: { legend: 'on' } });
});

test('FDS-002 re-enabling restores normal submission, validation and interaction without losing values', async ({
  page,
}) => {
  const nested = page.getByRole('switch', { name: 'Nested legend' });
  const terms = page.getByRole('checkbox', { name: 'Terms' });
  const updates = page.getByRole('switch', { name: 'Updates' });
  const slider = page.getByRole('slider');
  const track = page.locator(`.${sliderClasses.control}`);

  await expect(nested).toHaveAttribute('aria-disabled', 'true');
  await setDisabled(page, false);
  expect((await formState(page)).valid).toBe(false);
  await expect(page.getByRole('switch', { name: 'Locked' })).toHaveAttribute('aria-disabled', 'true');
  await expect(page.getByRole('searchbox', { name: 'Standalone' })).toBeDisabled();
  await nested.click();
  await terms.press('Space');
  await updates.click();
  await page.getByRole('radio', { name: 'Window' }).click();
  await track.click();

  const price = await slider.inputValue();
  const enabled = {
    valid: true,
    values: { accept: 'on', updates: 'on', seat: 'window', price, city: 'Kyiv', nested: 'on' },
  };

  expect(Number(price)).toBeGreaterThan(30);
  expect(await formState(page)).toEqual(enabled);
  await expect(page.getByTestId('events')).toHaveText('checkbox,switch,radio,slider,commit');
  await setDisabled(page, true);
  await press(page, updates);
  await press(page, terms);
  await press(page, page.getByRole('radio', { name: 'Aisle' }));
  await press(page, track, 0.2);
  await expect(slider).toHaveValue(price);
  expect(await formState(page)).toEqual({ valid: true, values: {} });
  await setDisabled(page, false);
  expect(await formState(page)).toEqual(enabled);
  await expect(page.getByTestId('events')).toHaveText('checkbox,switch,radio,slider,commit');
});

test('FDS-003 Search inherits source disablement before opening and while the editor is portaled', async ({ page }) => {
  const source = page.locator(`.${searchClasses.input}`);
  const leading = page.locator(`.${searchClasses.leading}`);
  const editor = page.locator(`.${searchClasses.viewInput}`);

  await press(page, leading);
  await page.keyboard.type('blocked');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.getByTestId('events')).toBeEmpty();
  await expect(source).toBeDisabled();
  await page.getByRole('button', { name: 'Set destination' }).click();
  await expect(source).toHaveValue('Riga');
  await setDisabled(page, false);
  await leading.click();
  await expect(editor).toBeFocused();
  await editor.fill('Rome');
  await expect(page.getByTestId('events')).toHaveText('open,query');
  await setDisabled(page, true);
  await page.keyboard.type('blocked');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(source).toHaveValue('Rome');
  await expect(page.getByTestId('events')).toHaveText('open,query');
  expect(await formState(page)).toEqual({ valid: true, values: {} });
});
