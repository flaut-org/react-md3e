import { chromium, firefox, webkit } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const dir = new URL('.', import.meta.url);
const base = 'http://127.0.0.1:6206/test-results/ui-review/2026-11-28/menu-radio-item/harness-v1.html';
const output = { startedAt: new Date().toISOString(), runs: [], errors: [] };
const save = async () => writeFile(new URL('core-results-v1.json', dir), JSON.stringify(output, null, 2));
const timingPath = new URL('discovery-timing.json', dir);
const timing = JSON.parse(await readFile(timingPath, 'utf8'));
const check = (run, id, condition, actual) => run.checks.push({ id, status: condition ? 'PASS' : 'FAIL', actual });
const state = async page => page.locator('[data-md3-menu-item]').evaluateAll(nodes => nodes.map(n => ({ testid: n.dataset.testid, text: n.textContent, checked: n.getAttribute('aria-checked'), disabled: n.getAttribute('aria-disabled'), hidden: n.hidden, rect: n.getBoundingClientRect().toJSON(), tabIndex: n.tabIndex })));
const active = page => page.evaluate(() => ({ id: document.activeElement?.getAttribute('data-testid'), text: document.activeElement?.textContent, role: document.activeElement?.getAttribute('role') }));
const logs = page => page.evaluate(() => window.qaEvents);
const settle = page => page.waitForTimeout(500);
await mkdir(new URL('images/', dir), { recursive: true });
await mkdir('/private/tmp/react-md3e-qa-firefox-menu-radio-item', { recursive: true });

for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
  const run = { browser: name, checks: [], screenshots: [], console: [], scenarios: {} };
  output.runs.push(run);
  let browser;
  try {
    browser = await engine.launch({ headless: true, ...(name === 'firefox' ? { env: { ...process.env, CFFIXED_USER_HOME: '/private/tmp/react-md3e-qa-firefox-menu-radio-item' } } : {}) });
    run.version = browser.version();
    const context = await browser.newContext({ viewport: { width: 1000, height: 800 }, locale: 'en-US' });
    const page = await context.newPage();
    page.setDefaultTimeout(6000);
    page.on('console', message => { if (['error', 'warning'].includes(message.type())) run.console.push({ type: message.type(), text: message.text() }); });
    page.on('pageerror', error => run.console.push({ type: 'pageerror', text: error.message }));
    const goto = async (query = '') => { await page.goto(base + query); await page.locator('[data-harness-version="MRI-v1"]').waitFor(); await page.evaluate(() => document.fonts.ready); };
    const open = async () => { await page.getByTestId('trigger').click(); await page.getByTestId('menu').waitFor({ state: 'visible' }); await settle(page); };
    const shot = async slug => { const path = new URL(`images/${name}-${slug}.png`, dir); await page.screenshot({ path: path.pathname, fullPage: true, animations: 'allow' }); run.screenshots.push(`images/${name}-${slug}.png`); };

    if (!timing.firstUiCheckAt) {
      timing.firstUiCheckAt = new Date().toISOString();
      await writeFile(timingPath, JSON.stringify(timing, null, 2));
      await page.goto('http://127.0.0.1:6106/iframe.html?id=components-menu--selection&viewMode=story&globals=colorScheme:light;brand:material;motionScheme:expressive');
      await page.getByRole('button', { name: 'Open menu', exact: true }).click();
      await settle(page);
      await page.getByRole('menuitemradio', { name: 'Name', exact: true }).click();
      await page.getByRole('button', { name: 'Open menu', exact: true }).click();
      await settle(page);
      run.scenarios.storybook = { checkedName: await page.getByRole('menuitemradio', { name: 'Name', exact: true }).getAttribute('aria-checked'), ax: await page.getByRole('menu').ariaSnapshot() };
      await shot('storybook-selection');
    }

    await goto(); await open();
    const pointerFocus = await active(page);
    run.scenarios.initial = { state: await state(page), ax: await page.getByTestId('menu').ariaSnapshot(), pointerFocus, ref: await page.getByTestId('ref-state').textContent() };
    check(run, 'MRI-01-initial', await page.getByTestId('a').getAttribute('aria-checked') === 'true' && await page.getByTestId('x').getAttribute('aria-checked') === 'true', run.scenarios.initial.state);
    check(run, 'MRI-04-hidden', await page.getByTestId('hidden').evaluate(n => n.getBoundingClientRect().width === 0) && await page.getByTestId('native-hidden').evaluate(n => n.getBoundingClientRect().width === 0), { hiddenAX: run.scenarios.initial.ax.includes('Hidden candidate') });
    check(run, 'MRI-07-default-height', await page.getByTestId('b').evaluate(n => n.getBoundingClientRect().height >= 47.25), await page.getByTestId('b').boundingBox());
    await shot('initial');
    await page.keyboard.press('ArrowDown');
    run.scenarios.pointerFirstArrow = await active(page);
    await page.getByTestId('y').click();
    check(run, 'MRI-01-independent', await page.getByTestId('y').getAttribute('aria-checked') === 'true' && await page.getByTestId('a').getAttribute('aria-checked') === 'true', await state(page));
    await page.getByTestId('b').click();
    await page.getByTestId('menu').waitFor({ state: 'hidden' });
    const afterBeta = await logs(page);
    check(run, 'MRI-02-pointer-once-close', afterBeta.filter(e => e.type === 'click' && e.item === 'b').length === 1 && afterBeta.filter(e => e.type === 'change' && e.value === 'b').length === 1, afterBeta);
    await open();
    check(run, 'MRI-01-persistence', await page.getByTestId('b').getAttribute('aria-checked') === 'true' && await page.getByTestId('a').getAttribute('aria-checked') === 'false' && await page.getByTestId('y').getAttribute('aria-checked') === 'true', await state(page));
    await page.keyboard.press('Escape');

    await goto();
    await page.getByTestId('before').click(); await page.keyboard.press('Tab');
    run.scenarios.tabEntry = await active(page);
    // WebKit native tab preference is recorded before Option+Tab control if required.
    if ((await active(page)).id !== 'trigger' && name === 'webkit') {
      await page.getByTestId('before').click(); await page.keyboard.press('Alt+Tab');
      run.scenarios.optionTabEntry = await active(page);
      if ((await active(page)).id !== 'trigger') await page.getByTestId('trigger').focus();
    }
    await page.keyboard.press('Enter'); await settle(page);
    run.scenarios.keyboardFirst = [await active(page)];
    check(run, 'MRI-05-first-focus', (await active(page)).id === 'a', await active(page));
    await page.keyboard.press('ArrowDown'); run.scenarios.keyboardFirst.push(await active(page));
    await page.keyboard.press('ArrowDown'); run.scenarios.keyboardFirst.push(await active(page));
    const disabledBefore = await logs(page);
    await page.keyboard.press('Enter'); await page.keyboard.press('Space');
    check(run, 'MRI-04-disabled-key', (await logs(page)).length === disabledBefore.length && await page.getByTestId('menu').isVisible(), { active: await active(page), log: await logs(page) });
    await page.keyboard.press('Home'); run.scenarios.keyboardFirst.push(await active(page));
    await page.keyboard.press('End'); run.scenarios.keyboardFirst.push(await active(page));
    await page.keyboard.press('a'); run.scenarios.keyboardFirst.push(await active(page));
    check(run, 'MRI-05-typeahead', (await active(page)).id === 'a', run.scenarios.keyboardFirst);
    await page.keyboard.press('ArrowDown'); await page.keyboard.press('Space'); await settle(page);
    check(run, 'MRI-02-space', !(await page.getByTestId('menu').isVisible()) && (await logs(page)).filter(e => e.type === 'change' && e.value === 'b').length === 1, await logs(page));
    check(run, 'MRI-05-restore', (await active(page)).id === 'trigger', await active(page));
    await page.keyboard.press('ArrowDown'); await settle(page); await page.keyboard.press('Tab'); await settle(page);
    run.scenarios.tabExit = { active: await active(page), visible: await page.getByTestId('menu').isVisible() };
    check(run, 'MRI-05-tab-exit', !run.scenarios.tabExit.visible, run.scenarios.tabExit);
    await page.getByTestId('trigger').focus(); await page.keyboard.press('ArrowDown'); await settle(page); await page.keyboard.press('Shift+Tab'); await settle(page);
    run.scenarios.shiftTabExit = { active: await active(page), visible: await page.getByTestId('menu').isVisible() };
    check(run, 'MRI-05-shift-tab-exit', !run.scenarios.shiftTabExit.visible, run.scenarios.shiftTabExit);

    for (const cancel of ['itemFalse', 'itemPrevent', 'groupFalse', 'groupPrevent']) {
      await goto(`?cancel=${cancel}`); await open(); await page.getByTestId('b').click(); await settle(page);
      const actual = { visible: await page.getByTestId('menu').isVisible(), checkedA: await page.getByTestId('a').getAttribute('aria-checked'), checkedB: await page.getByTestId('b').getAttribute('aria-checked'), log: await logs(page) };
      run.scenarios[cancel] = actual;
      check(run, `MRI-03-${cancel}`, actual.visible && actual.checkedA === 'true' && actual.checkedB === 'false', actual);
    }
    await goto('?control=fixed&stay=1'); await open(); await page.getByTestId('b').click(); await settle(page);
    check(run, 'MRI-03-fixed', await page.getByTestId('a').getAttribute('aria-checked') === 'true' && await page.getByTestId('b').getAttribute('aria-checked') === 'false', { state: await state(page), log: await logs(page) });
    await goto('?control=live&stay=1'); await open(); await page.getByTestId('b').click(); await settle(page);
    check(run, 'MRI-03-live', await page.getByTestId('b').getAttribute('aria-checked') === 'true', { state: await state(page), log: await logs(page) });
    const axe = await new AxeBuilder({ page }).include('[data-testid="menu"]').analyze();
    run.scenarios.axe = { violations: axe.violations, passes: axe.passes.length, incomplete: axe.incomplete.map(x => ({ id: x.id, nodes: x.nodes.length })) };
    check(run, 'MRI-06-axe', axe.violations.length === 0, run.scenarios.axe);
    await page.keyboard.press('Home');
    await shot('keyboard-focus');

    await goto('?disabledGroup=1'); await open();
    await page.keyboard.press('ArrowDown'); const disabledFocus = await active(page);
    const box = await page.getByTestId('b').boundingBox(); await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await page.keyboard.press('Enter'); await settle(page);
    check(run, 'MRI-04-disabled-group', await page.getByTestId('b').getAttribute('aria-disabled') === 'true' && (await logs(page)).filter(e => ['change','click'].includes(e.type)).length === 0 && await page.getByTestId('menu').isVisible(), { disabledFocus, state: await state(page), log: await logs(page) });

    await goto('?density=-3&dark=1&variant=vibrant&dir=rtl'); await open();
    run.scenarios.rtl = { state: await state(page), direction: await page.getByTestId('b').evaluate(n => getComputedStyle(n).direction), height: (await page.getByTestId('b').boundingBox()).height };
    check(run, 'MRI-07-density-fine', run.scenarios.rtl.height >= 35.25, run.scenarios.rtl);
    await shot('rtl-dark-vibrant');
    await page.getByTestId('y').click(); await page.getByTestId('b').click();
    check(run, 'MRI-09-rtl-action', (await logs(page)).some(e => e.type === 'change' && e.value === 'b'), await logs(page));

    await goto('?parent=constrained'); await open();
    run.scenarios.constrained = { popup: await page.getByTestId('menu').boundingBox(), parent: await page.locator('#parent').boundingBox(), betaHit: await page.getByTestId('b').evaluate(n => { const r=n.getBoundingClientRect(); return n.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)); }) };
    check(run, 'MRI-09-clipping-parent', run.scenarios.constrained.betaHit, run.scenarios.constrained);
    await page.keyboard.press('Escape'); await page.getByTestId('open-dialog').click(); await page.getByTestId('dialog-trigger').click(); await settle(page); await page.getByTestId('dialog-b').click(); await settle(page);
    check(run, 'MRI-09-dialog', await page.getByRole('alertdialog').isVisible() && (await logs(page)).some(e => e.type === 'change' && e.value === 'b'), { log: await logs(page), active: await active(page) });
    await shot('dialog-after-choice');

    await context.close();
  } catch (error) {
    run.error = { message: error.message, stack: error.stack };
    output.errors.push({ browser: name, error: error.message });
  } finally {
    if (browser) await browser.close();
    await save();
  }
}
output.completedAt = new Date().toISOString(); await save();
console.log(JSON.stringify({ runs: output.runs.map(r => ({ browser: r.browser, version: r.version, checks: r.checks.length, failures: r.checks.filter(x => x.status === 'FAIL').map(x => x.id), error: r.error?.message })), errors: output.errors }));
