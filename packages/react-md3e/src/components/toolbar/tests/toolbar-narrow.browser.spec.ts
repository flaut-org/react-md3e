import { expect, test } from '@playwright/test';
import type { Locator, Page } from '@playwright/test';

const actions = ['Undo', 'Save', 'Publish', 'Preview', 'Add'] as const;
const toolbar = (page: Page) => page.getByTestId('narrow-toolbar');

async function paintedCommands(root: Locator) {
  return root.evaluate((element) => {
    const rectangle = (bounds: DOMRect) => ({
      left: bounds.left,
      top: bounds.top,
      right: bounds.right,
      bottom: bounds.bottom,
    });
    const clipped = (bounds: ReturnType<typeof rectangle>, control: HTMLElement) => {
      const result = {
        left: Math.max(0, bounds.left),
        top: Math.max(0, bounds.top),
        right: Math.min(window.innerWidth, bounds.right),
        bottom: Math.min(window.innerHeight, bounds.bottom),
      };
      let ancestor = control.parentElement;

      while (ancestor) {
        const style = getComputedStyle(ancestor);
        const border = ancestor.getBoundingClientRect();
        const left = border.left + ancestor.clientLeft;
        const top = border.top + ancestor.clientTop;

        if (['auto', 'scroll', 'hidden', 'clip'].includes(style.overflowX)) {
          result.left = Math.max(result.left, left);
          result.right = Math.min(result.right, left + ancestor.clientWidth);
        }

        if (['auto', 'scroll', 'hidden', 'clip'].includes(style.overflowY)) {
          result.top = Math.max(result.top, top);
          result.bottom = Math.min(result.bottom, top + ancestor.clientHeight);
        }

        ancestor = ancestor.parentElement;
      }

      return result;
    };
    const overlaps = (first: ReturnType<typeof rectangle>, second: ReturnType<typeof rectangle>) =>
      Math.min(first.right, second.right) - Math.max(first.left, second.left) > 0.5 &&
      Math.min(first.bottom, second.bottom) - Math.max(first.top, second.top) > 0.5;
    const buttons = [...element.querySelectorAll<HTMLButtonElement>('button')];
    const painted = buttons.map((button) => {
      const range = document.createRange();

      range.selectNodeContents(button);

      return {
        name: button.getAttribute('aria-label') ?? button.textContent?.trim(),
        button,
        bounds: clipped(rectangle(button.getBoundingClientRect()), button),
        text: [...range.getClientRects()].map((bounds) => clipped(rectangle(bounds), button)),
      };
    });
    const controlOverlaps: string[] = [];
    const textOverlaps: string[] = [];
    const wrongHits: string[] = [];

    for (const [index, current] of painted.entries()) {
      for (const other of painted.slice(index + 1)) {
        if (overlaps(current.bounds, other.bounds)) {
          controlOverlaps.push(`${current.name}/${other.name}`);
        }

        if (current.text.some((first) => other.text.some((second) => overlaps(first, second)))) {
          textOverlaps.push(`${current.name}/${other.name}`);
        }
      }

      const { left, top, right, bottom } = current.bounds;

      for (let x = left + 1; x < right; x += 4) {
        for (let y = top + 1; y < bottom; y += 4) {
          const hit = document.elementFromPoint(x, y)?.closest('button');

          if (hit && hit !== current.button && element.contains(hit)) {
            wrongHits.push(`${current.name}/${hit.getAttribute('aria-label') ?? hit.textContent?.trim()}`);
          }
        }
      }
    }

    return { controlOverlaps, textOverlaps, wrongHits };
  });
}

async function revealedTarget(button: Locator) {
  return button.evaluate((element) => {
    const bounds = element.getBoundingClientRect();
    const x = (bounds.left + bounds.right) / 2;
    const y = (bounds.top + bounds.bottom) / 2;
    let ancestor = element.parentElement;
    let fullyVisible =
      bounds.left >= 0 && bounds.right <= window.innerWidth && bounds.top >= 0 && bounds.bottom <= window.innerHeight;

    while (ancestor) {
      const style = getComputedStyle(ancestor);
      const border = ancestor.getBoundingClientRect();
      const left = border.left + ancestor.clientLeft;
      const top = border.top + ancestor.clientTop;

      if (['auto', 'scroll', 'hidden', 'clip'].includes(style.overflowX)) {
        fullyVisible &&= bounds.left >= left - 0.5 && bounds.right <= left + ancestor.clientWidth + 0.5;
      }

      if (['auto', 'scroll', 'hidden', 'clip'].includes(style.overflowY)) {
        fullyVisible &&= bounds.top >= top - 0.5 && bounds.bottom <= top + ancestor.clientHeight + 0.5;
      }

      ancestor = ancestor.parentElement;
    }

    const probes = [
      [x, y],
      [x - 23.5, y],
      [x + 23.5, y],
      [x, y - 23.5],
      [x, y + 23.5],
    ];

    return {
      x,
      y,
      width: bounds.width,
      visible48pxTarget:
        fullyVisible &&
        probes.every(([left, top]) => document.elementFromPoint(left!, top!)?.closest('button')?.isSameNode(element)),
    };
  });
}

async function openFixture(page: Page) {
  await page.goto('/toolbars');
  await expect(page.getByTestId('toolbar-demo-ready')).toHaveAttribute('data-ready', 'true');
  await page.getByTestId('narrow-toolbar-expanded').scrollIntoViewIfNeeded();
}

async function verifyNarrowActions(page: Page, motion: 'no-preference' | 'reduce') {
  await page.emulateMedia({ reducedMotion: motion });
  await openFixture(page);

  const expected = { Undo: 0, Save: 0, Publish: 0, Preview: 0, Add: 0 };

  for (const hosts of ['default', 'forwarding']) {
    await page.getByTestId('narrow-toolbar-hosts').selectOption(hosts);

    for (const direction of ['rtl', 'ltr']) {
      await page.getByTestId('narrow-toolbar-direction').selectOption(direction);

      for (const [viewport, parentWidth] of [
        [320, 320],
        [1280, 240],
        [1280, 800],
      ] as const) {
        await page.setViewportSize({ width: viewport, height: 1000 });
        await page.getByTestId('narrow-toolbar-width').selectOption(String(parentWidth));
        await toolbar(page).scrollIntoViewIfNeeded();

        const root = toolbar(page);
        const scrollY = await page.evaluate(() => window.scrollY);

        await expect
          .poll(() => paintedCommands(root))
          .toEqual({ controlOverlaps: [], textOverlaps: [], wrongHits: [] });
        await root.getByRole('button', { name: 'Undo', exact: true }).focus();

        for (const [index, action] of actions.entries()) {
          if (index > 0) {
            await page.keyboard.press(direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
          }

          const button = root.getByRole('button', { name: action, exact: true });

          await expect(button).toBeFocused();
          await expect.poll(async () => (await revealedTarget(button)).visible48pxTarget).toBe(true);

          const target = await revealedTarget(button);

          expect(target.width).toBeGreaterThanOrEqual(48);
          await page.mouse.click(target.x, target.y);
          expected[action] += 1;
          await expect(page.getByTestId('narrow-toolbar-counts')).toHaveText(JSON.stringify(expected));
          await expect
            .poll(() => paintedCommands(root))
            .toEqual({ controlOverlaps: [], textOverlaps: [], wrongHits: [] });
          expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
        }

        await page.keyboard.press('Home');
        await expect(root.getByRole('button', { name: 'Undo', exact: true })).toBeFocused();
        await expect
          .poll(
            async () =>
              (await revealedTarget(root.getByRole('button', { name: 'Undo', exact: true }))).visible48pxTarget,
          )
          .toBe(true);
        await page.keyboard.press('End');
        await expect(root.getByRole('button', { name: 'Add', exact: true })).toBeFocused();
        await expect(root.locator('[data-md3-toolbar-controls] [tabindex="0"]')).toHaveCount(1);
      }
    }
  }
}

test('TNS-001 floating actions retain distinct paint, hit targets and RTL/LTR focus reveal', async ({ page }) => {
  await verifyNarrowActions(page, 'no-preference');
});

test('TNS-001 reduced-motion floating actions retain distinct paint, hit targets and RTL/LTR focus reveal', async ({
  page,
}) => {
  await verifyNarrowActions(page, 'reduce');
});

test('TNS-001 collapsed narrow forwarding toolbar retains its independent FAB action', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openFixture(page);
  await page.getByTestId('narrow-toolbar-hosts').selectOption('forwarding');
  await toolbar(page).getByRole('button', { name: 'Save', exact: true }).focus();
  await page.getByTestId('narrow-toolbar-expanded').evaluate((button: HTMLButtonElement) => button.click());

  const root = toolbar(page);
  const fab = root.getByRole('button', { name: 'Add', exact: true });

  await expect(fab).toBeFocused();
  await expect(root.locator('[data-md3-toolbar-surface]')).toHaveAttribute('inert', '');
  await expect(root.getByRole('button')).toHaveCount(1);
  await expect.poll(async () => (await revealedTarget(fab)).visible48pxTarget).toBe(true);

  const target = await revealedTarget(fab);

  await page.mouse.click(target.x, target.y);
  await expect(page.getByTestId('narrow-toolbar-counts')).toHaveText(
    JSON.stringify({ Undo: 0, Save: 0, Publish: 0, Preview: 0, Add: 1 }),
  );
});

test('[TNS-002] vertical toolbars reveal focused actions inside short panes', async ({ page }) => {
  await openFixture(page);

  const pane = page.getByTestId('short-toolbar-pane');
  const surface = pane.locator('[data-md3-toolbar-surface]');
  const first = pane.getByRole('button', { name: 'Undo' });
  const last = pane.getByRole('button', { name: 'Preview' });
  let activations = 0;

  for (const overflow of ['visible', 'hidden']) {
    for (const height of [260, 160]) {
      await pane.evaluate(
        (element, size) => {
          element.style.setProperty('overflow', size.overflow);
          element.style.setProperty('height', `${size.height}px`);
        },
        { overflow, height },
      );
      await pane.scrollIntoViewIfNeeded();

      const bounds = await pane.boundingBox();
      const panel = await surface.boundingBox();

      expect(panel!.y - bounds!.y).toBeGreaterThanOrEqual(23.5);
      expect(bounds!.y + bounds!.height - panel!.y - panel!.height).toBeGreaterThanOrEqual(23.5);
      expect(await surface.evaluate((element) => element.scrollHeight > element.clientHeight)).toBe(true);

      await first.focus();

      const scrollY = await page.evaluate(() => window.scrollY);

      await page.keyboard.press('End');
      await expect(last).toBeFocused();
      await expect.poll(async () => (await revealedTarget(last)).visible48pxTarget).toBe(true);
      expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);
      await page.keyboard.press('Home');
      await expect(first).toBeFocused();
      await page.keyboard.press('ArrowDown');
      await expect(pane.getByRole('button', { name: 'Publish' })).toBeFocused();
      await page.keyboard.press('ArrowDown');
      await expect(last).toBeFocused();
      await expect.poll(async () => (await revealedTarget(last)).visible48pxTarget).toBe(true);
      expect(await surface.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);
      expect(await pane.evaluate((element) => element.scrollTop)).toBe(0);
      expect(await page.evaluate(() => window.scrollY)).toBe(scrollY);

      const target = await revealedTarget(last);

      await page.mouse.click(target.x, target.y);
      activations += 1;
      await expect(page.getByTestId('narrow-toolbar-counts')).toContainText(`"Preview":${activations}`);
      await last.press('Home');
    }
  }
});
