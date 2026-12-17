import { expect, test } from '@playwright/test';
import { flatReference } from './circular-motion.reference';

const story = (appearance: 'flat' | 'wavy', motionScheme = 'expressive', thickness = 4, value?: number) => {
  const args = [
    'type:circular',
    `appearance:${appearance}`,
    `thickness:${thickness}`,
    value === undefined ? 'variant:indeterminate;value:!null' : `variant:determinate;value:${value}`,
  ].join(';');

  const knownStory = appearance === 'flat' ? 'circular' : 'wavy-circular';
  const unknownStory = `${thickness === 8 ? 'thick-' : ''}${appearance === 'wavy' ? 'wavy-' : ''}circular-indeterminate`;
  const storyId = value === undefined ? unknownStory : knownStory;

  return `http://127.0.0.1:6106/iframe.html?id=components-progressindicator--${storyId}&viewMode=story&args=${args}&globals=motionScheme:${motionScheme}`;
};
const angleDifference = (actual: number, expected: number) => ((((actual - expected) % 360) + 540) % 360) - 180;

test('[PI-001] flat circular endpoints follow the continuous m3e reference without spring reversal or wrap jumps', async ({
  page,
}, testInfo) => {
  const times = Array.from({ length: 1921 }, (_, index) => (index * 1333) / 240);

  // Dense coverage plus exact half-cycle, sweep, winding and carrier reset neighborhoods.
  for (let boundary = 666.5; boundary <= 10664; boundary += 666.5) {
    times.push(boundary - 0.01, boundary, boundary + 0.01);
  }

  for (let boundary = (1333 * 360) / 306; boundary <= 10664; boundary += (1333 * 360) / 306) {
    times.push(boundary - 0.01, boundary, boundary + 0.01);
  }

  times.sort((a, b) => a - b);

  for (const scheme of ['standard', 'expressive']) {
    await page.goto(story('flat', scheme));

    const indicator = page.getByRole('progressbar', { name: 'Operation progress' });

    await expect(indicator).toHaveAttribute('data-type', 'circular');
    await expect(indicator).toHaveAttribute('data-indeterminate', 'true');
    await expect(indicator).not.toHaveAttribute('aria-valuenow');

    const frames = await indicator.evaluate((node, playheads) => {
      node.style.setProperty('--md-sys-motion-spring-fast-spatial-easing', 'linear(0, 2, -1, 1)');
      node.style.setProperty('--md-sys-motion-spring-default-spatial-easing', 'linear(0, -1, 2, 1)');

      const svg = node.querySelector('svg')!;
      const circle = node.querySelector<SVGPathElement>('.md3e-ProgressIndicator-circle')!;
      const animations = svg.getAnimations({ subtree: true });

      animations.forEach((animation) => animation.pause());

      return playheads.map((time) => {
        for (const animation of animations) {
          animation.currentTime = time;
        }

        const style = getComputedStyle(circle);
        const matrix = circle.getScreenCTM()!;
        const rotation = (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI;
        const tail = rotation - parseFloat(style.strokeDashoffset) * 3.6;
        const sweep = parseFloat(style.strokeDasharray) * 3.6;

        return { time, tail, head: tail + sweep, sweep };
      });
    }, times);
    const failures: { time: number; reason: string; actual: number; expected: number }[] = [];

    for (const [index, frame] of frames.entries()) {
      const reference = flatReference(frame.time);

      for (const key of ['tail', 'head', 'sweep'] as const) {
        const error = key === 'sweep' ? frame[key] - reference[key] : angleDifference(frame[key], reference[key]);

        if (Math.abs(error) > 0.03) {
          failures.push({
            time: frame.time,
            reason: `${key} reference mismatch`,
            actual: frame[key],
            expected: reference[key],
          });
        }
      }

      if (index > 0) {
        const previous = frames[index - 1]!;
        const elapsed = frame.time - previous.time;

        for (const key of ['head', 'tail'] as const) {
          const delta = angleDifference(frame[key], previous[key]);

          if (delta < -0.02 || delta > (elapsed < 0.1 ? 0.1 : 12)) {
            failures.push({ time: frame.time, reason: `${key} reversal or discontinuity`, actual: delta, expected: 0 });
          }
        }
      }
    }

    await testInfo.attach(`flat-${scheme}-endpoints.json`, {
      body: JSON.stringify({ frames, failures }),
      contentType: 'application/json',
    });
    expect(failures.slice(0, 10), scheme).toEqual([]);
  }
});

test('[PI-002] flat unknown hides its track and reduced motion keeps both circular appearances readable', async ({
  page,
}) => {
  await page.goto(story('flat'));

  const indicator = page.getByRole('progressbar', { name: 'Operation progress' });

  await expect(indicator).toHaveAttribute('data-type', 'circular');
  await expect(indicator.locator('.md3e-ProgressIndicator-track')).toHaveCSS('visibility', 'hidden');
  await page.goto(story('flat', 'expressive', 4, 40));
  await expect(indicator.locator('.md3e-ProgressIndicator-track')).toHaveCSS('visibility', 'visible');
  await expect(indicator).toHaveAttribute('aria-valuenow', '40');
  await page.emulateMedia({ reducedMotion: 'reduce' });

  for (const appearance of ['flat', 'wavy'] as const) {
    for (const thickness of [4, 8]) {
      await page.goto(story(appearance, 'expressive', thickness));
      await expect(indicator).toHaveAttribute('data-type', 'circular');
      await expect(indicator).toHaveAttribute('data-appearance', appearance);
      await expect(indicator).toHaveAttribute('data-thickness', String(thickness));
      await expect(indicator).not.toHaveAttribute('aria-valuenow');
      await expect(indicator.locator('.md3e-ProgressIndicator-circle')).toHaveCSS('visibility', 'visible');

      const state = await indicator.evaluate((node) => {
        const active = node.querySelector('.md3e-ProgressIndicator-circle')!;
        const style = getComputedStyle(active);

        return {
          running: node.getAnimations({ subtree: true }).filter((animation) => animation.playState === 'running')
            .length,
          sweep: parseFloat(style.strokeDasharray),
          width: node.getBoundingClientRect().width,
          height: node.getBoundingClientRect().height,
        };
      });

      expect(state.running).toBe(0);
      expect(state.sweep).toBeGreaterThan(0);
      expect(state.sweep).toBeLessThan(100);
      expect(state.width).toBe(appearance === 'flat' ? 40 : 48);
      expect(state.height).toBe(state.width);
    }
  }
});

test('[PI-004] circular track visibility metadata and stable classes match the mounted track in normal and reduced motion', async ({
  page,
}) => {
  const indicator = page.getByRole('progressbar', { name: 'Operation progress' });
  const track = indicator.locator('.md3e-ProgressIndicator-track');
  const expectTrack = async (visible: boolean) => {
    await expect(track).toHaveCount(1);
    await expect(track).toHaveCSS('visibility', visible ? 'visible' : 'hidden');
    await expect(indicator).toHaveAttribute('data-track-visible', String(visible));
    expect(await indicator.evaluate((node) => node.classList.contains('md3e-ProgressIndicator-trackHidden'))).toBe(
      !visible,
    );
  };

  for (const reducedMotion of ['no-preference', 'reduce'] as const) {
    await page.emulateMedia({ reducedMotion });

    for (const appearance of ['flat', 'wavy'] as const) {
      for (const thickness of [4, 8]) {
        await page.goto(story(appearance, 'expressive', thickness));
        await expect(indicator).toHaveAttribute('data-type', 'circular');
        await expect(indicator).toHaveAttribute('data-appearance', appearance);
        await expect(indicator).toHaveAttribute('data-thickness', String(thickness));
        await expect(indicator).toHaveAttribute('data-indeterminate', 'true');
        await expectTrack(appearance === 'wavy');
      }

      for (const value of [0, 45, 99, 100]) {
        await page.goto(story(appearance, 'expressive', 4, value));
        await expect(indicator).toHaveAttribute('data-type', 'circular');
        await expect(indicator).toHaveAttribute('data-appearance', appearance);
        await expect(indicator).toHaveAttribute('aria-valuenow', String(value));
        await expectTrack(value === 0 || value === 45);
      }
    }
  }
});

test('[PI-003] wavy circular progress keeps its independent four-stage sweep and coupled remaining-track gaps', async ({
  page,
}, testInfo) => {
  const times = [
    0, 78.75, 157.5, 787.5, 1575, 1968.75, 2362.5, 2756.25, 3150, 3937.5, 4725, 5118.75, 5512.5, 5906.25, 6299.99, 6300,
    6300.01, 7087.5, 7875, 8662.5, 9450, 11025, 11812.5, 12600,
  ];

  for (const scheme of ['standard', 'expressive']) {
    for (const thickness of [4, 8]) {
      await page.goto(story('wavy', scheme, thickness));

      const indicator = page.getByRole('progressbar', { name: 'Operation progress' });

      await expect(indicator).toHaveAttribute('data-type', 'circular');
      await expect(indicator).toHaveAttribute('data-indeterminate', 'true');
      await expect(indicator).toHaveAttribute('data-appearance', 'wavy');
      await expect(indicator).toHaveAttribute('data-thickness', String(thickness));
      await expect(indicator.locator('.md3e-ProgressIndicator-track')).toHaveCSS('visibility', 'visible');

      const frames = await indicator.evaluate((node, playheads) => {
        node.style.setProperty('--md-sys-motion-spring-fast-spatial-easing', 'linear(0, 2, -1, 1)');
        node.style.setProperty('--md-sys-motion-spring-default-spatial-easing', 'linear(0, -1, 2, 1)');

        const svg = node.querySelector('svg')!;
        const circle = node.querySelector<SVGPathElement>('.md3e-ProgressIndicator-circle')!;
        const track = node.querySelector('.md3e-ProgressIndicator-track')!;
        const animations = svg.getAnimations({ subtree: true });

        animations.forEach((animation) => animation.pause());

        return playheads.map((time) => {
          for (const animation of animations) {
            animation.currentTime = time;
          }

          const activeStyle = getComputedStyle(circle);
          const trackStyle = getComputedStyle(track);
          const matrix = circle.getScreenCTM()!;

          return {
            time,
            sweep: parseFloat(activeStyle.strokeDasharray),
            trackLength: parseFloat(trackStyle.strokeDasharray),
            trackOffset: parseFloat(trackStyle.strokeDashoffset),
            activeOffset: parseFloat(activeStyle.strokeDashoffset),
            rotation: (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI,
          };
        });
      }, times);
      const radius = thickness === 4 ? 20.4 : 18.4;
      const circumference = 2 * Math.PI * radius;
      const padding = (200 * thickness) / circumference;
      const minimum = 5 + padding;
      const maximum = 700 / 9 - padding;
      const gap = ((4 + thickness) / circumference) * 100;
      const failures: { time: number; reason: string; actual: number; expected: number }[] = [];

      for (const frame of frames) {
        const stage = (frame.time % 6300) / 1575;
        const fraction = stage % 1;
        const easing = fraction ** 2 * (3 - 2 * fraction);
        let sweep = minimum;

        if (stage >= 1 && stage < 2) {
          sweep = minimum + (maximum - minimum) * easing;
        } else if (stage >= 2 && stage < 3) {
          sweep = maximum;
        } else if (stage >= 3) {
          sweep = maximum - (maximum - minimum) * easing;
        }

        const rotationFraction = (frame.time % 1575) / 1575;
        const rotation = rotationFraction <= 0.1 ? rotationFraction * 900 : 90 + (rotationFraction - 0.1) * 300;
        const expected = {
          sweep,
          trackLength: Math.max(0, 100 - sweep - 2 * gap),
          trackOffset: -sweep - gap,
          activeOffset: 0,
          rotation,
        };

        for (const key of ['sweep', 'trackLength', 'trackOffset', 'activeOffset', 'rotation'] as const) {
          const error = key === 'rotation' ? angleDifference(frame[key], expected[key]) : frame[key] - expected[key];

          if (Math.abs(error) > (key === 'rotation' ? 0.03 : 0.001)) {
            failures.push({ time: frame.time, reason: `${key} mismatch`, actual: frame[key], expected: expected[key] });
          }
        }
      }

      await testInfo.attach(`wavy-${scheme}-${thickness}-trajectory.json`, {
        body: JSON.stringify({ frames, failures }),
        contentType: 'application/json',
      });
      expect(failures.slice(0, 10), `${scheme} ${thickness}px`).toEqual([]);
    }
  }
});
