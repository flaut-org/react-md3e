import { expect, test } from '@playwright/test';
import { textFieldClasses, textFieldTokens } from '@flaut-travel/react-md3e/text-field';

test('[TFP-001] resting labels share the input column between adornments', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/fields/prefix');

  const fields = page.getByTestId('fields');
  const controls = fields.getByRole('textbox');

  await expect(controls).toHaveCount(6);
  await expect(fields.locator(`.${textFieldClasses.startAdornment}`)).toHaveText([
    'https://',
    'https://',
    'Utilisateur :',
    '$',
    '',
    'Date',
  ]);

  for (const [width, fontSize] of [
    [280, 16],
    [280, 32],
    [220, 32],
    [160, 16],
  ] as const) {
    for (const dir of ['ltr', 'rtl']) {
      await fields.evaluate(
        (node, settings) => {
          document.documentElement.style.fontSize = `${settings.fontSize}px`;
          node.setAttribute('dir', settings.dir);
          node.style.setProperty('width', `${settings.width}px`);
        },
        { dir, width, fontSize },
      );

      const geometry = await fields.locator(`.${textFieldClasses.root}`).evaluateAll(
        (roots, names) =>
          roots.map((root) => {
            const rect = (name: string) => root.querySelector(`.${name}`)!.getBoundingClientRect();
            const start = rect(names.startAdornment);
            const input = rect(names.htmlInput);
            const label = rect(names.inputLabel);
            const rtl = getComputedStyle(root).direction === 'rtl';

            return {
              gap: rtl ? start.left - label.right : label.left - start.right,
              offset: rtl ? input.right - label.right : input.left - label.left,
              input: input.width,
              label: label.width,
            };
          }),
        textFieldClasses,
      );

      for (const rect of geometry) {
        expect(rect.gap).toBeCloseTo(12, 0);
        expect(rect.offset).toBeCloseTo(0, 0);
        expect(rect.label).toBeGreaterThan(0);
        expect(rect.label).toBeLessThanOrEqual(rect.input + 0.5);
      }
    }
  }

  const website = controls.first();

  await website.click();
  await expect(website).toBeFocused();

  const label = fields.locator('label').first();
  const prefix = fields.locator(`.${textFieldClasses.startAdornment}`).first();

  await expect
    .poll(async () => {
      const text = await label.boundingBox();
      const leading = await prefix.boundingBox();

      return Math.abs(text!.x + text!.width - leading!.x - leading!.width);
    })
    .toBeLessThan(0.5);
  await website.fill('example.org');
  await page.keyboard.press('Tab');
  await expect(website).toHaveValue('example.org');
  await expect(website).toHaveAccessibleName('Website address');
  await expect(controls.nth(1)).toBeFocused();

  const floating = await fields.locator('label').nth(1).boundingBox();
  const input = await controls.nth(1).boundingBox();

  expect(floating!.x + floating!.width).toBeCloseTo(input!.x + input!.width, 0);
  expect(floating!.y).toBeCloseTo(input!.y + 8, 0);

  await fields.evaluate((node, gap) => node.style.setProperty(gap, '8px'), textFieldTokens.gap);

  const contact = fields.getByRole('textbox', { name: 'Contact' });
  const contactLabel = fields.locator('label').nth(2);
  const resting = await contactLabel.boundingBox();
  const adornment = await fields.locator(`.${textFieldClasses.startAdornment}`).nth(2).boundingBox();

  expect(adornment!.x - resting!.x - resting!.width).toBeCloseTo(8, 0);
  await page.keyboard.press('Tab');
  await expect(contact).toBeFocused();

  const expanded = await contactLabel.boundingBox();

  expect(expanded!.x + expanded!.width).toBeCloseTo(adornment!.x + adornment!.width, 0);
  expect(expanded!.width).toBeGreaterThan(resting!.width);
  await page.getByRole('button', { name: 'Help' }).click();
  await expect(contact).not.toBeFocused();
  await expect(contact).toHaveAccessibleName('Contact');
  expect((await contactLabel.boundingBox())!.width).toBeCloseTo(resting!.width, 0);
});
