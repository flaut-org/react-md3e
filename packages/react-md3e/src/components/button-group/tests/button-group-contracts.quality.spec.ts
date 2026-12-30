import { waitForControlMotion } from '../../../../tests/browser/ui-quality/assertions';
import { recordMotion, captureFrames } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-115] #115 named submitters keep their values in all selection modes', async ({ page, story }) => {
  await story('qa-control-contracts--forms');

  const log = page.locator('output');
  const groups = page.getByRole('group');

  await expect(groups).toHaveCount(3);

  const results: string[] = [];

  for (const group of await groups.all()) {
    const save = group.getByRole('button', { name: 'Save' });

    await expect(group.getByRole('button', { name: 'Cancel' })).toHaveAttribute('type', 'button');
    await expect(save).toHaveAttribute('value', 'save');
    await expect(save).toHaveJSProperty('value', 'save');
    await save.click();
    results.push('save');
    await expect(log).toHaveText(results.join(' '));

    if ((await group.getAttribute('aria-label')) !== 'none') {
      await expect(save).toHaveAttribute('aria-pressed', 'true');
    }
  }
});

test('[BUG-110] #110 gaps and connected inner radii follow group size', async ({ page, story }) => {
  await story('qa-control-contracts--groups');

  for (const orientation of ['horizontal', 'vertical']) {
    for (const [size, gap, radius] of [
      ['extraSmall', 18, 4],
      ['small', 12, 8],
      ['medium', 8, 8],
      ['large', 8, 16],
      ['extraLarge', 8, 20],
    ] as const) {
      const group = (variant: string) =>
        page.getByRole('group', { name: [orientation, 'round', variant, size].join(' '), exact: true });

      await expect(group('standard')).toHaveCSS('gap', `${gap}px`);

      const connected = group('connected');

      await expect(connected).toHaveCSS('gap', '2px');
      await expect(connected.getByRole('button', { name: 'B' })).toHaveCSS('border-top-left-radius', `${radius}px`);

      const selected = connected.getByRole('button', { name: 'C' });

      await expect(selected).toHaveCSS('border-top-left-radius', `${(await selected.boundingBox())!.height / 2}px`);
    }
  }
});

test('[BUG-113] #113 connected end caps respect square and round shapes', async ({ page, story }) => {
  for (const qaDirection of ['ltr', 'rtl']) {
    await story('qa-control-contracts--groups', { qaDirection });

    for (const orientation of ['vertical', 'horizontal']) {
      for (const shape of ['round', 'square']) {
        const buttons = page
          .getByRole('group', { name: `${orientation} ${shape} connected small`, exact: true })
          .getByRole('button');
        const radius = shape === 'square' ? '8px' : '20px';

        await expect(buttons.first()).toHaveCSS('border-start-start-radius', radius);
        await expect(buttons.last()).toHaveCSS('border-end-end-radius', radius);
        await expect(buttons.nth(2)).toHaveCSS('border-top-left-radius', '20px');
      }
    }
  }
});

test('[BUG-114] #114 only the pressed connected button changes shape during a hold', async ({ page, story }) => {
  await story('qa-control-contracts--groups');

  const group = page.getByRole('group', { name: 'horizontal round connected small', exact: true });
  const middle = group.getByRole('button', { name: 'B' });

  for (const input of [page.mouse, page.keyboard]) {
    await middle.focus();
    await middle.hover();

    if (input === page.mouse) {
      await page.mouse.down();
    } else {
      await page.keyboard.down('Space');
    }

    await expect(middle).toHaveCSS('border-top-left-radius', '4px');
    await expect(group).toHaveCSS('gap', '2px');
    await expect(group.getByRole('button', { name: 'A' })).toHaveCSS('border-top-right-radius', '8px');

    if (input === page.mouse) {
      await page.mouse.up();
    } else {
      await page.keyboard.up('Space');
    }

    await expect(middle).toHaveCSS('border-top-left-radius', '20px');
    await group.getByRole('button', { name: 'C' }).click();
    await expect(middle).toHaveCSS('border-top-left-radius', '8px');
  }
});

test('[BUG-109] #109 a standard press borrows width only from immediate neighbors', async ({
  page,
  story,
}, testInfo) => {
  for (const motionScheme of ['expressive', 'standard']) {
    await story('qa-control-contracts--press-sequence', { motionScheme });

    const group = '[aria-label="Press sequence"]';
    const buttons = page.locator(group).getByRole('button');

    for (const index of [0, 1]) {
      const pressed = buttons.nth(index);

      await pressed.hover();

      const recorder = await recordMotion(
        page,
        {
          group,
          pressed: `${group} button:nth-child(${index + 1})`,
          far: `${group} button:last-child`,
          neighbor: `${group} button:nth-child(${index + 2})`,
        },
        360,
        'pointerdown',
      );

      await page.mouse.down();
      await captureFrames(page, testInfo, motionScheme + index, 2);
      await waitForControlMotion(page.locator(group));

      const { width } = (await pressed.boundingBox())!;

      await page.mouse.up();
      await waitForControlMotion(page.locator(group));

      const recording = await recorder.stop(testInfo, motionScheme + index);
      const resting = recording.frames[0]!.elements.far!.width;

      expect(width).toBeGreaterThan(resting);
      expectSpatialConstraints(recording, [
        { id: 'far', target: 'far', kind: 'range', metric: 'width', min: resting, max: resting },
        { id: 'inside', target: 'pressed', kind: 'containment', boundary: 'group' },
        { id: 'separate', kind: 'gap', target: 'pressed', other: 'neighbor', axis: 'x', min: 12, max: 12 },
      ]);

      if (testInfo.project.use.reducedMotion !== 'reduce') {
        expect(
          recording.frames.some((f) => f.elements.pressed!.width > resting && f.elements.pressed!.width < width),
        ).toBe(true);
      }
    }

    const sequence = await recordMotion(page, { group, far: `${group} button:last-child` }, 360, 'pointerdown');

    for (const index of [0, 1, 0, 1]) {
      const box = (await buttons.nth(index).boundingBox())!;

      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.mouse.down();
      await page.evaluate(async () => {
        for (let i = 0; i < 4; i += 1) {
          await new Promise(requestAnimationFrame);
        }
      });
      await page.mouse.up();
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }

    await waitForControlMotion(page.locator(group));

    const frames = await sequence.stop(testInfo, `${motionScheme}-interrupted`);
    const { width } = frames.frames[0]!.elements.far!;

    expectSpatialConstraints(frames, [
      { id: 'unrelated', kind: 'range', target: 'far', metric: 'width', min: width, max: width },
    ]);
  }
});
