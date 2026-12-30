import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-162] #162 menu and overflow items bubble once per activation', async ({ page, story }) => {
  for (const keyboard of [false, true]) {
    await story('qa-control-contracts--actions');

    const log = page.locator('output');

    for (const [trigger, item, result] of [
      ['Commands', 'Paste', 'item itemClick outer'],
      ['Overflow', 'Copy', 'item itemClick outer item overflow outer'],
    ] as const) {
      const button = page.getByRole('button', { name: trigger });
      const action = page.getByRole('menuitem', { name: item });

      if (keyboard) {
        await button.press('ArrowDown');
        await expect(action).toBeFocused();
        await page.keyboard.press('Enter');
      } else {
        await button.click();
        await action.click();
      }

      await expect(action).toBeHidden();
      await expect(log).toHaveText(result);
    }

    await page.getByRole('button', { name: 'Open portal' }).click();
    await page.getByRole('button', { name: 'Plain' }).click();
    await expect(log).toHaveText('item itemClick outer item overflow outer item outer');
  }
});

test('[BUG-136] #136 Tab dismissal reports the key and honors a veto', async ({ page, story }) => {
  for (const key of ['Tab', 'Shift+Tab']) {
    await story('qa-control-contracts--actions');

    const button = page.getByRole('button', { name: 'Commands' });
    const item = page.getByRole('menuitem', { name: 'Paste' });

    await button.press('ArrowDown');
    await expect(item).toBeFocused();
    await page.keyboard.press(key);
    await expect(item).toBeHidden();
    await expect(page.locator('output')).toHaveText('tabKeyDown');
    await expect(key === 'Tab' ? page.getByRole('button', { name: 'After' }) : button).toBeFocused();
    await page.getByLabel('Veto Tab').check();
    await button.press('ArrowDown');
    await expect(item).toBeFocused();
    await page.keyboard.press(key);
    await expect(page.locator('output')).toHaveText('tabKeyDown tabKeyDown');
    await expect(item).toBeFocused();
    await page.getByRole('button', { name: 'After' }).focus();
    await expect(item).toBeHidden();
    await expect(page.locator('output')).toHaveText('tabKeyDown tabKeyDown focusOut');
    await expect(page.getByRole('button', { name: 'After' })).toBeFocused();
    await page.getByLabel('Veto Tab').uncheck();
    await button.press('ArrowDown');
    await expect(item).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('menuitem', { name: 'Run' })).toBeFocused();
    await page.keyboard.press(key);
    await expect(item).toBeHidden();
    await expect(page.locator('output')).toHaveText('tabKeyDown tabKeyDown focusOut child-tabKeyDown tabKeyDown');
    await page.getByLabel('Veto submenu').check();
    await button.press('ArrowDown');
    await expect(item).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowRight');

    const child = page.getByRole('menuitem', { name: 'Run' });

    await expect(child).toBeFocused();
    await page.keyboard.press(key);
    await expect(page.locator('output')).toHaveText(
      'tabKeyDown tabKeyDown focusOut child-tabKeyDown tabKeyDown child-tabKeyDown',
    );
    await expect(child).toBeFocused();
  }
});
