import { expect, test } from '@playwright/test';
import { menuCheckboxItemClasses, menuItemClasses, menuRadioItemClasses } from '@flaut-travel/react-md3e/menu';

const items = [
  { classes: menuItemClasses, name: 'New document', description: 'Create a fresh document' },
  { classes: menuCheckboxItemClasses, name: 'Show sidebar', description: 'Workspace navigation' },
  { classes: menuRadioItemClasses, name: 'Open document', description: 'Choose an existing document' },
];

test.use({ viewport: { width: 320, height: 560 }, reducedMotion: 'reduce' });

test('[MIR-001] Menu shortcuts leave room for labels and descriptions', async ({ page }) => {
  await page.goto('/menus/shortcuts');

  for (const [scale, dir] of [
    [1, 'ltr'],
    [2, 'ltr'],
    [2, 'rtl'],
  ] as const) {
    await page.evaluate(
      ([size, direction]) => {
        document.documentElement.style.fontSize = `${size * 16}px`;
        document.documentElement.dir = direction;
      },
      [scale, dir] as const,
    );

    for (const shortcut of ['Ctrl+Shift+Alt+N', 'Ctrl+N', 'No shortcut']) {
      const trigger = page.getByRole('button', { name: shortcut, exact: true });

      await trigger.press('ArrowDown');

      const menu = page.getByRole('menu');

      await expect(menu).toBeVisible();
      await expect(menu).not.toHaveAttribute('data-starting-style', '');
      expect(await menu.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);

      for (const { classes, name, description } of items) {
        const row = menu.locator(`.${classes.root}`);

        await expect(row).toBeFocused();
        await expect(row).toHaveAccessibleName(name);
        await expect(row).toHaveAccessibleDescription(description);

        const geometry = await row.evaluate((el, parts) => {
          const rect = (key: string) => el.querySelector(`.${key}`)!.getBoundingClientRect();
          const label = rect(parts.labelContainer);
          const support = rect(parts.supportingTextContainer);
          const trailing = el.querySelector(`.${parts.trailingContainer}`)?.getBoundingClientRect();
          const bounds = el.getBoundingClientRect();

          return {
            height: bounds.height,
            textWidth: Math.min(label.width, support.width),
            wrapped: trailing && trailing.top >= support.bottom,
            fits:
              !trailing ||
              (trailing.width > 0 &&
                trailing.left >= bounds.left &&
                trailing.right <= bounds.right &&
                trailing.bottom <= bounds.bottom &&
                (trailing.top >= support.bottom || trailing.right <= label.left || trailing.left >= label.right)),
          };
        }, classes);

        expect(geometry.height).toBeGreaterThanOrEqual(48);
        expect(geometry.textWidth).toBeGreaterThanOrEqual(3 * 14 * scale);
        expect(geometry.fits).toBe(true);
        await expect(row.locator(`.${classes.label}`)).toHaveCSS('font-size', `${14 * scale}px`);
        await expect(row.locator(`.${classes.supportingText}`)).toHaveCSS('font-size', `${12 * scale}px`);

        if (shortcut !== 'No shortcut') {
          expect(geometry.wrapped).toBe(scale === 2 && shortcut === 'Ctrl+Shift+Alt+N');
          await expect(row.locator(`.${classes.trailing}`)).toHaveText(shortcut);
          await expect(row.locator(`.${classes.trailing}`)).toHaveCSS('font-size', `${14 * scale}px`);
        }

        if (classes === menuCheckboxItemClasses) {
          await page.keyboard.press('Enter');
          await expect(row).toHaveAttribute('aria-checked', 'true');
          await expect(menu).toBeVisible();
          await page.keyboard.press('Enter');
          await expect(row).toHaveAttribute('aria-checked', 'false');
        }

        await page.keyboard.press(classes === menuRadioItemClasses ? 'Enter' : 'ArrowDown');
      }

      await expect(menu).not.toBeVisible();
    }
  }
});
