import { buttonTokens } from '@flaut-travel/react-md3e/button';
import { buttonGroupTokens } from '@flaut-travel/react-md3e/button-group';
import type { Locator } from '@playwright/test';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';
import { expect, test } from '../../../../tests/browser/ui-quality/storybook';

async function recordCorners(button: Locator, stepTransitions: boolean) {
  return button.evaluateHandle((node, step) => {
    const frames: { time: number; radius: number; used: number; active: boolean }[] = [];
    let frame = 0;
    const measure = () => {
      const { width, height } = node.getBoundingClientRect();
      const radius = parseFloat(getComputedStyle(node).borderTopLeftRadius);
      const used = Math.min(radius, width / 2, height / 2);

      return { time: performance.now(), radius, used, active: node.matches(':active') };
    };
    const initial = measure();
    const sample = () => {
      frames.push(measure());
      frame = requestAnimationFrame(sample);
    };

    const transitions: CSSTransition[] = [];

    if (step) {
      const observer = new MutationObserver(() => {
        observer.disconnect();

        for (const animation of node.getAnimations()) {
          if (animation instanceof CSSTransition && animation.transitionProperty.endsWith('-radius')) {
            animation.pause();
            transitions.push(animation);
          }
        }
      });

      observer.observe(node, { attributes: true, attributeFilter: ['aria-pressed'] });
    }

    node.parentElement!.addEventListener('pointerdown', sample, { capture: true, once: true });

    return async () => {
      await new Promise(requestAnimationFrame);

      if (step) {
        const duration = Math.max(
          ...transitions.map((transition) => Number(transition.effect!.getComputedTiming().endTime)),
        );

        for (let time = 0; time < duration; time += 16) {
          for (const transition of transitions) {
            transition.currentTime = time;
          }

          await new Promise(requestAnimationFrame);
        }

        for (const transition of transitions) {
          transition.play();
        }
      }

      await Promise.all(node.getAnimations().map((animation) => animation.finished));
      await new Promise(requestAnimationFrame);
      cancelAnimationFrame(frame);

      return { frames, initial };
    };
  }, stepTransitions);
}

test('[BGC-001] connected selection visibly rounds and restores the middle button without moving its neighbors', async ({
  page,
  story,
  browserName,
}, testInfo) => {
  const reduced = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const stepTransitions = browserName === 'webkit' && process.platform === 'linux' && !reduced;
  const group = '[role="group"][aria-label="Alignment"]';
  const selectors = {
    group,
    first: `${group} button:first-child`,
    middle: `${group} button:nth-child(2)`,
    last: `${group} button:last-child`,
  };
  const middle = page.locator(selectors.middle);

  for (const scheme of ['expressive', 'standard']) {
    await story('components-buttongroup--alignment', { motionScheme: scheme });
    await expect(middle).toHaveAttribute('aria-pressed', 'true');

    for (const target of ['first', 'middle'] as const) {
      const selected = target === 'middle';
      const name = `${scheme}-${target}`;
      const corners = await recordCorners(middle, stepTransitions);
      const recorder = await recordMotion(page, selectors, 360, 'pointerdown');

      await page.locator(selectors[target]).click();
      await expect(middle).toHaveAttribute('aria-pressed', String(selected));

      const { frames, initial: beforePress } = await corners.evaluate((stop) => stop());
      const recording = await recorder.stop(testInfo, name);
      const initial = recording.frames[0]!.elements;

      await corners.dispose();
      await testInfo.attach(`${name}-corners.json`, { body: JSON.stringify(frames), contentType: 'application/json' });
      expectSpatialConstraints(
        recording,
        [
          { id: 'leading', kind: 'gap', axis: 'x', target: 'first', other: 'middle', min: 2, max: 2 },
          { id: 'trailing', kind: 'gap', axis: 'x', target: 'middle', other: 'last', min: 2, max: 2 },
          ...Object.keys(selectors).flatMap((part) =>
            (['x', 'y', 'width', 'height'] as const).map((metric) => ({
              id: `${part}-${metric}`,
              kind: 'range' as const,
              target: part,
              metric,
              min: initial[part]![metric],
              max: initial[part]![metric],
            })),
          ),
        ],
        { minSamples: Math.max(3, recording.frames.length) },
      );
      expect(initial.middle!.height).toBe(40);

      const radii = frames.map(({ used }) => used);
      const resting = 8;
      const pill = initial.middle!.height / 2;
      const destination = selected ? pill : resting;
      const allowedRecoil = (pill - resting) * 0.1 + 0.5;

      expect(beforePress.used).toBe(selected ? resting : pill);

      if (!frames[0]!.active) {
        expect(radii[0]).toBe(beforePress.used);
      }

      expect(radii.at(-1)).toBe(destination);

      const pressed = 4;

      for (const frame of frames) {
        if (frame.active) {
          expect(selected).toBe(true);
          expect(frame.used).toBeGreaterThanOrEqual(pressed - allowedRecoil);

          if (reduced) {
            expect(frame.used).toBe(pressed);
          }
        }
      }

      const selectionRadii = frames.filter((frame) => !frame.active).map((frame) => frame.used);

      expect(Math.min(...selectionRadii)).toBeGreaterThanOrEqual(resting - allowedRecoil);
      expect(Math.max(...frames.slice(1).map(({ time }, index) => time - frames[index]!.time))).toBeLessThanOrEqual(
        100,
      );

      if (reduced) {
        expect(new Set([beforePress.used, ...selectionRadii])).toEqual(new Set([resting, pill]));
        await expect(middle).toHaveCSS('transition-duration', '0s');
      } else {
        const interior = radii.filter((radius) => radius > resting + 0.5 && radius < pill - 0.5);

        expect(new Set(interior.map((radius) => Math.round(radius))).size).toBeGreaterThanOrEqual(3);

        let closest = pill - resting;

        for (const radius of selectionRadii) {
          const distance = Math.abs(radius - destination);

          expect(distance, 'Spring recoil must not restore the previous shape').toBeLessThanOrEqual(
            closest + allowedRecoil,
          );
          closest = Math.min(closest, distance);
        }
      }
    }
  }
});

test('[BGC-001] connected corners follow button height and respect shape overrides', async ({ page, story }) => {
  await story('components-buttongroup--sizes');

  for (const [size, height, inner] of [
    ['extraSmall', 32, 4],
    ['small', 40, 8],
    ['medium', 56, 8],
    ['large', 96, 16],
    ['extraLarge', 136, 20],
  ] as const) {
    const group = page.getByRole('group', { name: `Appearance ${size}`, exact: true });
    const selected = group.getByRole('button', { pressed: true });
    const neighbor = group.getByRole('button', { pressed: false });

    await expect(selected).toHaveCSS('height', `${height}px`);
    await expect(selected).toHaveCSS('border-top-right-radius', `${height / 2}px`);
    await expect(neighbor).toHaveCSS('border-top-right-radius', `${height / 2}px`);
    await expect(neighbor).toHaveCSS('border-top-left-radius', `${inner}px`);
  }

  const group = page.getByRole('group', { name: 'Appearance small', exact: true });
  const selected = group.getByRole('button', { pressed: true });
  const neighbor = group.getByRole('button', { pressed: false });

  await group.evaluate((node, height) => node.style.setProperty(height, '52px'), buttonTokens.height);
  await expect(selected).toHaveCSS('border-top-left-radius', '26px');
  await expect(neighbor).toHaveCSS('border-top-right-radius', '26px');

  await group.evaluate((node, tokens) => {
    node.style.setProperty(tokens.connectedCornerSize, '5px');
    node.style.setProperty(tokens.connectedSelectedCornerSize, '14px');
    node.style.setProperty(tokens.connectedOuterCornerSize, '18px');
  }, buttonGroupTokens);
  await expect(selected).toHaveCSS('border-top-left-radius', '14px');
  await expect(neighbor).toHaveCSS('border-top-right-radius', '18px');
  await expect(neighbor).toHaveCSS('border-top-left-radius', '5px');

  await group.evaluate((node, tokens) => {
    node.style.setProperty(tokens.containerShape, '10px');
    node.style.setProperty(tokens.pressedShape, '3px');
  }, buttonTokens);
  await expect(selected).toHaveCSS('border-top-left-radius', '10px');
  await expect(neighbor).toHaveCSS('border-top-right-radius', '10px');
  await selected.hover();
  await page.mouse.down();

  try {
    await expect(selected).toHaveCSS('border-top-left-radius', '3px');
  } finally {
    await page.mouse.up();
  }
});
