import { chromium, firefox, webkit } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const dir = path.resolve('test-results/ui-review/2026-11-28/text-field');
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/text-field/native-contract-20261129.html';
const out = { scope: 'TF-NATIVE-HIDDEN-01 and TF-NATIVE-FIELDSET-01; only accepted native input/textarea leaves, no polymorphic action-root probes.', firstNativeUiCheckAt: new Date().toISOString(), cases: [], errors: [], imagesViewed: [], hashes: {} };

for (const file of ['native-contract-20261129.html', 'native-contract-20261129.tsx']) out.hashes[file] = createHash('sha256').update(await readFile(path.join(dir, file))).digest('hex');
const ids = ['hidden-input-tf', 'hidden-input-bare', 'hidden-textarea-tf', 'hidden-textarea-bare', 'visible-input-tf', 'visible-input-bare', 'first-legend-tf', 'first-legend-bare', 'first-legend-explicit-tf', 'first-legend-explicit-bare', 'fieldset-input-tf', 'fieldset-input-bare', 'fieldset-textarea-tf', 'fieldset-textarea-bare', 'fieldset-explicit-tf', 'fieldset-explicit-bare', 'second-legend-tf', 'second-legend-bare'];

async function snapshot(page) {
  return page.evaluate((ids) => ({ marker: document.querySelector('main').getAttribute('data-native-marker'), runtimeMarker: window.auditNative.marker, events: [...window.auditNative.events], active: document.activeElement?.id, formData: [...new FormData(document.querySelector('#native-form'))], fields: ids.map((id) => {
    const input = document.getElementById(id); const rect = input.getBoundingClientRect(); const style = getComputedStyle(input); const root = input.closest('[data-md3-text-field]');
    return { id, tag: input.tagName, hidden: input.hidden, disabledProperty: input.disabled, effectiveDisabled: input.matches(':disabled'), value: input.value, display: style.display, visibility: style.visibility, clientRects: input.getClientRects().length, rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height }, rootHidden: root?.hidden ?? null, rootDisabledData: root?.getAttribute('data-disabled') ?? null, inputHiddenAttribute: input.hasAttribute('hidden') };
  }) }), ids);
}

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  if (name === 'firefox') await mkdir('/private/tmp/react-md3e-qa-firefox-text-field', { recursive: true });
  const browser = await engine.launch(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-text-field' } } : {});
  const context = await browser.newContext({ viewport: { width: 1100, height: 900 }, reducedMotion: 'reduce' });
  const page = await context.newPage(); const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(base); await page.locator('main[data-native-marker="TF-NATIVE-20261129-01"]').waitFor(); await page.evaluate(() => document.fonts.ready);
  const row = { browser: name, version: browser.version(), initial: await snapshot(page), hidden: {}, fieldset: {}, errors };
  await page.locator('#hidden-cases').screenshot({ path: path.join(dir, `${name}-native-hidden.png`), animations: 'allow' });
  await page.locator('#before-hidden').focus();
  row.hidden.tabSequence = [];
  for (let index = 0; index < 6; index += 1) {
    await page.keyboard.press('Tab'); row.hidden.tabSequence.push(await page.evaluate(() => document.activeElement.id));
  }
  row.hidden.focusAttempts = [];
  for (const id of ['hidden-input-tf', 'hidden-input-bare', 'hidden-textarea-tf', 'hidden-textarea-bare']) {
    await page.locator('#before-hidden').focus();
    const focus = await page.locator(`#${id}`).evaluate((input) => { input.focus(); return { active: document.activeElement.id, value: input.value, display: getComputedStyle(input).display }; });
    await page.keyboard.type('X');
    const after = await snapshot(page);
    row.hidden.focusAttempts.push({ id, focus, afterValue: after.fields.find((field) => field.id === id).value, eventsForTarget: after.events.filter((event) => event.id === id) });
  }
  row.hidden.afterFocusAttempts = await snapshot(page);
  await page.reload(); await page.locator('main[data-native-marker]').waitFor();
  row.hidden.pointerAttempts = [];
  for (const id of ['hidden-input-tf', 'hidden-textarea-tf']) {
    const section = page.locator(`[data-case="${id}"]`); await section.scrollIntoViewIfNeeded();
    const box = await page.locator(`#${id}`).boundingBox();
    if (box) {
      await page.mouse.click(box.x + Math.min(35, box.width / 2), box.y + box.height / 2); await page.keyboard.type('Y');
    }
    const after = await snapshot(page);
    row.hidden.pointerAttempts.push({ id, rect: box, active: after.active, afterValue: after.fields.find((field) => field.id === id).value, eventsForTarget: after.events.filter((event) => event.id === id) });
  }
  await page.locator('#hidden-cases').screenshot({ path: path.join(dir, `${name}-native-hidden-edited.png`), animations: 'allow' });
  await page.reload(); await page.locator('main[data-native-marker]').waitFor();
  row.fieldset.initial = await snapshot(page);
  row.fieldset.pointerKeyboardAttempts = [];
  for (const id of ['fieldset-input-tf', 'fieldset-input-bare', 'fieldset-textarea-tf', 'fieldset-textarea-bare', 'second-legend-tf', 'second-legend-bare', 'first-legend-explicit-tf', 'first-legend-explicit-bare', 'first-legend-tf', 'first-legend-bare']) {
    await page.locator('#after-fieldset').focus();
    await page.locator(`#${id}`).scrollIntoViewIfNeeded(); const box = await page.locator(`#${id}`).boundingBox();
    await page.mouse.click(box.x + Math.min(35, box.width / 2), box.y + box.height / 2); await page.keyboard.type('K');
    const after = await snapshot(page);
    row.fieldset.pointerKeyboardAttempts.push({ id, active: after.active, afterValue: after.fields.find((field) => field.id === id).value, effectiveDisabled: after.fields.find((field) => field.id === id).effectiveDisabled, eventsForTarget: after.events.filter((event) => event.id === id) });
  }
  await page.locator('#first-legend-bare').focus();
  row.fieldset.tabSequence = [];
  for (let index = 0; index < 3; index += 1) { await page.keyboard.press('Tab'); row.fieldset.tabSequence.push(await page.evaluate(() => document.activeElement.id)); }
  row.fieldset.disabledOutcome = await snapshot(page);
  await page.locator('#disabled-fieldset').screenshot({ path: path.join(dir, `${name}-native-fieldset-disabled.png`), animations: 'allow' });
  await page.locator('#toggle-fieldset').click();
  for (const id of ['fieldset-input-tf', 'fieldset-input-bare', 'fieldset-textarea-tf', 'fieldset-textarea-bare']) {
    await page.locator(`#${id}`).fill('Enabled-control');
  }
  row.fieldset.enabledOutcome = await snapshot(page);
  out.cases.push(row);
  await context.close(); await browser.close();
  await writeFile(path.join(dir, 'native-contract-control-raw.json'), JSON.stringify(out, null, 2));
}
out.finished = new Date().toISOString();
await writeFile(path.join(dir, 'native-contract-control-raw.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
