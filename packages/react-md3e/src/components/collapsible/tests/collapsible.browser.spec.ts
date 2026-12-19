import { createTheme } from '@flaut-travel/react-md3e/theme';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('Collapsible exposes disclosure semantics and retains mounted state without closed focus targets', async ({
  page,
}) => {
  await page.goto('/essentials');

  const trigger = page.getByRole('button', { name: 'Travel details', exact: true });
  const note = page.getByLabel('Retained travel note', { exact: true });

  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(note).not.toBeVisible();
  await trigger.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('region', { name: 'Travel details' })).toBeVisible();
  await note.fill('Remembered note');
  await trigger.click();
  await expect(note).not.toBeVisible();
  await trigger.press('Tab');
  await expect(note).not.toBeFocused();
  await trigger.click();
  await expect(note).toHaveValue('Remembered note');
});

test('Collapsible measures its content, animates height and reduces motion', async ({ page }) => {
  await page.goto('/essentials');

  const root = page.locator('[data-md3-collapsible]').first();
  const panel = root.locator('[data-md3-collapsible-panel]');

  await page.getByRole('button', { name: 'Travel details', exact: true }).click();
  await expect(panel).toBeVisible();
  await expect(panel).toHaveCSS(
    'transition-duration',
    `${createTheme().motion.default.spatial.duration / 1000}s, ${createTheme().motion.fast.effects.duration / 1000}s`,
  );
  await expect.poll(() => panel.evaluate((node) => node.getBoundingClientRect().height)).toBeGreaterThan(80);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(panel).toHaveCSS('transition-duration', '0s');
});

test('controlled disclosure changes can be vetoed and disabled triggers cannot expand', async ({ page }) => {
  await page.goto('/essentials');

  const locked = page.getByRole('button', { name: 'Locked disclosure', exact: true });

  await locked.click();
  await expect(locked).toHaveAttribute('aria-expanded', 'false');
  await expect(page.getByText('Protected details', { exact: true })).not.toBeVisible();
  await expect(page.getByRole('button', { name: 'Disabled disclosure', exact: true })).toBeDisabled();
});

test('CLS-003 intrinsic and forwarded disclosure triggers support keyboard activation and native forms', async ({
  page,
  browserName,
}) => {
  const errors: string[] = [];

  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.text().includes('nativeButton')) {
      errors.push(message.text());
    }
  });
  await page.goto('/essentials');

  const form = page.getByRole('form', { name: 'Disclosure controls' });
  const counts = form.getByRole('status');
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  let changes = 0;
  let submits = 0;

  await form.getByRole('button', { name: 'Before disclosures' }).focus();

  for (const name of ['Server span', 'Forwarded div', 'Forwarded button']) {
    const trigger = form.getByRole('button', { name });
    const panel = form.getByRole('region', { name });

    await page.keyboard.press(tab);
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await expect(trigger).toHaveAttribute('aria-controls', (await panel.getAttribute('id'))!);
    changes += 1;
    submits += name === 'Forwarded button' ? 1 : 0;
    await expect(counts).toHaveText(`${changes} changes, ${submits} submits`);
    await expect(trigger).toBeFocused();
    await page.keyboard.press('Space');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).not.toBeVisible();
    changes += 1;
    submits += name === 'Forwarded button' ? 1 : 0;
    await expect(counts).toHaveText(`${changes} changes, ${submits} submits`);
  }

  await page.keyboard.press(tab);
  await expect(form.getByRole('button', { name: 'After disclosures' })).toBeFocused();
  await expect(form.getByRole('button', { name: 'Locked button' })).toHaveJSProperty('disabled', true);

  for (const name of ['Locked div', 'Locked action']) {
    const disabled = form.getByRole('button', { name });

    await expect(disabled).toHaveAttribute('aria-disabled', 'true');
    await disabled.click({ force: true });
    await disabled.press('Enter');
    await disabled.press('Space');
    await expect(disabled).toHaveAttribute('aria-expanded', 'false');
  }

  await expect(counts).toHaveText('6 changes, 2 submits');
  await form.getByRole('button', { name: 'Forwarded div' }).click();
  await expect(counts).toHaveText('7 changes, 2 submits');
  await expect(form.getByRole('region', { name: 'Forwarded div' })).toHaveCSS('opacity', '1');
  expect(
    (await new AxeBuilder({ page }).include('form[aria-label="Disclosure controls"]').analyze()).violations,
  ).toEqual([]);
  expect(errors).toEqual([]);
});
