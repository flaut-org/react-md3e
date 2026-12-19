import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';

function presentation(control: Locator) {
  return control.evaluate((node) => {
    const { color, backgroundColor, cursor } = getComputedStyle(node);

    return { color, backgroundColor, cursor };
  });
}

test('BTN-002 forwarded and intrinsic hosts preserve button activation, disabled state and native submission', async ({
  page,
  browserName,
}) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' || message.text().includes('nativeButton')) {
      errors.push(message.text());
    }
  });
  await page.goto('/button-hosts');

  const counts = page.getByTestId('counts');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';

  await expect(button('Forwarded')).toHaveAttribute('data-host', 'div');
  await expect(button('Forwarded')).toHaveAttribute('title', 'Forwarded');
  await expect(button('Forwarded')).toHaveAttribute('data-order', '2');
  await expect(page.locator('#hidden-host')).toHaveAttribute('hidden');
  await expect(page.locator('#hidden-host')).toBeHidden();

  let clicks = 0;
  let submits = 0;

  for (const name of ['Intrinsic', 'Forwarded', 'Submit', 'First', 'Second', 'Fifth', 'Dynamic']) {
    await page.keyboard.press(tab);
    await expect(button(name)).toBeFocused();

    for (const key of ['Enter', 'Space']) {
      await page.keyboard.press(key);
      clicks += 1;

      if (name === 'Submit') {
        submits += 1;
      }

      await expect(counts).toHaveText(`${clicks}:${submits}`);
    }

    if (['First', 'Second', 'Fifth'].includes(name)) {
      await expect(button(name)).toHaveAttribute('aria-current', 'page');
    }
  }

  for (const [name, intrinsic] of [
    ['Disabled', 'Unavailable'],
    ['Loading', 'Unavailable'],
    ['Blocked', 'Locked'],
  ] as const) {
    const control = button(name);

    await expect(control).toHaveAttribute('aria-disabled', 'true');
    await expect(control).toHaveJSProperty('tabIndex', -1);
    expect(await presentation(control)).toEqual(await presentation(button(intrinsic)));

    const box = (await control.boundingBox())!;

    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await control.press('Enter');
    await control.press('Space');
    await expect(counts).toHaveText('14:2');
  }

  await expect(button('Loading')).toHaveAttribute('aria-busy', 'true');

  for (const host of ['button', 'div']) {
    await button('Swap host').click();
    await expect(button('Dynamic')).toHaveAttribute('data-host', host);
    await button('Dynamic').press('Space');
    clicks += 1;
    await expect(counts).toHaveText(`${clicks}:2`);
  }

  for (const name of ['Route', 'Destination', 'Account', 'Trips']) {
    const link = page.getByRole('link', { name, exact: true });

    await link.press('Space');
    await expect(counts).toHaveText(`${clicks}:2`);
    await link.press('Enter');
    clicks += 1;
    await expect(counts).toHaveText(`${clicks}:2`);
    await expect(page).toHaveURL(`/button-hosts#${name.toLowerCase()}`);
  }

  expect(errors).toEqual([]);
});
