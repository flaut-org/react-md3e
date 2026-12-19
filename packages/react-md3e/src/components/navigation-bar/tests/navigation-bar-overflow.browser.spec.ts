import { expect, test } from '@playwright/test';
import type { Locator } from '@playwright/test';
import { navigationItemClasses } from '@flaut-travel/react-md3e/navigation-bar';

async function measure(bar: Locator, edge?: 'start' | 'end') {
  return bar.evaluate(
    (nav, { classes, scrollTo }) => {
      if (scrollTo) {
        const direction = getComputedStyle(nav).direction === 'rtl' ? -1 : 1;

        nav.scrollTo({ left: scrollTo === 'start' ? 0 : direction * nav.scrollWidth });
      }

      function rect(element: Element) {
        const { left, right, width, height } = element.getBoundingClientRect();

        return { left, right, width, height };
      }

      const items = [...nav.querySelectorAll(`.${classes.root}`)].map((item) => ({
        target: rect(item),
        label: rect(item.querySelector(`.${classes.label}`)!),
      }));

      return { bar: rect(nav), scroll: nav.scrollLeft, items };
    },
    { classes: navigationItemClasses, scrollTo: edge },
  );
}

function expectVisible({ bar, items }: Awaited<ReturnType<typeof measure>>, index: number) {
  const { label } = items[index]!;

  // The whole target can exceed the scrollport; these labels fit. Native offsets round to pixels.
  expect(label.width).toBeGreaterThan(0);
  expect(label.left).toBeGreaterThanOrEqual(bar.left - 1);
  expect(label.right).toBeLessThanOrEqual(bar.right + 1);
}

test('[NB-001] overflowing inline destinations remain scrollable, focusable and clickable at both ends', async ({
  page,
  browserName,
}, info) => {
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';

  for (const width of [390, 600]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/navigation/overflow');

    if (width === 600) {
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '32px';
      });
    }

    for (const dir of ['ltr', 'rtl']) {
      for (const example of width === 390 ? ['Long visible', 'Long hidden'] : ['Five']) {
        const name = `${example} ${dir}`;
        const bar = page.getByRole('navigation', { name });
        const buttons = bar.getByRole('button');
        const start = await measure(bar, 'start');
        const end = await measure(bar, 'end');
        const last = end.items.length - 1;

        await info.attach(name, { body: JSON.stringify({ start, end }), contentType: 'application/json' });
        expect(Math.abs(end.scroll - start.scroll)).toBeGreaterThan(0);
        expectVisible(start, 0);
        expectVisible(end, last);

        const second = buttons.nth(1);

        await second.click();
        await expect(second).toHaveAttribute('aria-current', 'page');
        // Establish keyboard traversal: WebKit can start reverse Tab at the last pointer position.
        await second.focus();
        await page.keyboard.press(tab);
        await expect(buttons.nth(2)).toBeFocused();
        await page.keyboard.press(`Shift+${tab}`);
        await expect(second).toBeFocused();
        await page.keyboard.press(`Shift+${tab}`);
        await expect(buttons.first()).toBeFocused();
        await expect(second).toHaveAttribute('aria-current', 'page');
        expectVisible(await measure(bar), 0);
        await buttons.first().click();
        await expect(buttons.first()).toHaveAttribute('aria-current', 'page');
        await buttons.first().focus();

        for (let i = 1; i <= last; i += 1) {
          await page.keyboard.press(tab);
          await expect(buttons.nth(i)).toBeFocused();
          expectVisible(await measure(bar), i);
        }

        await buttons.last().click();
        await expect(buttons.last()).toHaveAttribute('aria-current', 'page');

        // Check native scrolling separately from keyboard focus reveal.
        for (let i = 1; i < last; i += 1) {
          await buttons.nth(i).evaluate((item) => item.scrollIntoView({ block: 'nearest', inline: 'center' }));
          expectVisible(await measure(bar), i);
        }
      }
    }
  }
});

test('[NB-001] reverse Tab reveals the label even when a sliver of its button is visible', async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 600, height: 900 });
  await page.goto('/navigation/overflow');
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '32px';
  });

  for (const dir of ['ltr', 'rtl']) {
    const bar = page.getByRole('navigation', { name: `Five ${dir}` });
    const buttons = bar.getByRole('button');
    const second = buttons.nth(1);

    await second.press('Enter');
    await expect(second).toHaveAttribute('aria-current', 'page');

    // Expose just 4px of the first target, independent of platform font metrics.
    const firstWidth = (await measure(bar)).items[0]!.target.width;

    await bar.evaluate((nav, left) => nav.scrollTo({ left }), (dir === 'rtl' ? -1 : 1) * (firstWidth - 4));

    const { bar: bounds, items } = await measure(bar);
    const { target, label } = items[0]!;

    expect(Math.min(target.right, bounds.right) - Math.max(target.left, bounds.left)).toBeGreaterThan(0);
    expect(label.right <= bounds.left || label.left >= bounds.right).toBe(true);
    await page.keyboard.press(browserName === 'webkit' ? 'Shift+Alt+Tab' : 'Shift+Tab');
    await expect(buttons.first()).toBeFocused();
    expectVisible(await measure(bar), 0);
    await expect(second).toHaveAttribute('aria-current', 'page');
  }
});

test('[NB-002] fitting destinations stay centered inline and divide compact bars equally', async ({ page }) => {
  for (const width of [390, 900]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/navigation/overflow');

    for (const dir of ['ltr', 'rtl']) {
      const { bar, items } = await measure(page.getByRole('navigation', { name: `Three ${dir}` }));

      if (width === 390) {
        for (const { target } of items) {
          expect(target.width).toBeCloseTo(bar.width / 3, 1);
        }
      } else {
        const left = Math.min(...items.map(({ target }) => target.left)) - bar.left;
        const right = bar.right - Math.max(...items.map(({ target }) => target.right));

        expect(left).toBeGreaterThan(0);
        expect(left).toBeCloseTo(right, 1);
      }
    }
  }
});
