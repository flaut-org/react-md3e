import { chipClasses, chipTokens } from '@flaut-travel/react-md3e/chip';
import { recordMotion } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';
import { expect, test } from '../../../../tests/browser/ui-quality/storybook';

test('[FCW-001] filter selection keeps chip width and neighboring rows stable throughout the spring', async ({
  page,
  story,
}, testInfo) => {
  await story('components-chip--elevated');
  await page.waitForLoadState('networkidle');

  const set = page.getByRole('toolbar', { name: 'Elevated chips' });
  const toggle = set.getByRole('button', { name: 'Baggage' });
  const filter = `.${chipClasses.kindFilter}`;
  const reduced = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  const settle = () =>
    toggle.evaluate(async (node) => {
      await new Promise(requestAnimationFrame);
      await Promise.allSettled(node.getAnimations({ subtree: true }).map((animation) => animation.finished));
      await new Promise(requestAnimationFrame);
    });

  for (const rtl of [false, true]) {
    // Put the next filter just beyond the wrap point, then just inside it with custom spacing.
    await set.evaluate(
      (node, { mirrored, tokens, root }) => {
        if (mirrored) {
          node.setAttribute('dir', 'rtl');
          node.style.setProperty(tokens.iconSize, '22px');
          node.style.setProperty(tokens.contentGap, '10px');
          node.style.setProperty(tokens.paddingInline, '12px');
        }

        const width = Array.from(node.querySelectorAll(root))
          .slice(0, 3)
          .reduce((sum, chip) => sum + chip.getBoundingClientRect().width, 0);
        const gaps = 2 * parseFloat(getComputedStyle(node).columnGap);

        node.style.setProperty('width', `${width + gaps + (mirrored ? 0.5 : -3)}px`);
      },
      { mirrored: rtl, tokens: chipTokens, root: `.${chipClasses.root}` },
    );
    // The text direction may differ from its surrounding button.
    await toggle.locator(`.${chipClasses.label}`).evaluate((node) => node.setAttribute('dir', 'ltr'));

    // Changing direction and spacing can itself transition the label before the next input.
    await settle();
    await toggle.focus();

    for (const selected of [true, false]) {
      const recorder = await recordMotion(
        page,
        {
          chip: filter,
          label: `${filter} .${chipClasses.label}`,
          check: `${filter} .${chipClasses.selectedIcon}`,
          neighbor: `${filter} + ${filter}`,
        },
        240,
        'keydown',
      );

      await page.keyboard.press('Enter');
      await settle();

      const motion = await recorder.stop(testInfo, `${rtl ? 'rtl' : 'ltr'}-${selected ? 'select' : 'deselect'}`);
      const start = motion.frames[0]!.elements;
      const end = motion.frames.at(-1)!.elements;
      const { width } = start.chip!;
      const { y } = start.neighbor!;
      const gap = rtl ? 10 : 8;

      await expect(toggle).toHaveAttribute('aria-pressed', String(selected));
      expect(y > start.chip!.y).toBe(!rtl);
      expectSpatialConstraints(
        motion,
        [
          { id: 'width', kind: 'range', target: 'chip', metric: 'width', min: width, max: width },
          { id: 'row', kind: 'range', target: 'neighbor', metric: 'y', min: y, max: y },
          { id: 'label', kind: 'containment', target: 'label', boundary: 'chip' },
          {
            id: 'gap',
            kind: 'gap',
            target: rtl ? 'label' : 'check',
            other: rtl ? 'check' : 'label',
            axis: 'x',
            min: gap,
            max: gap,
          },
        ],
        { maxFrameGapMs: 50, minSamples: 3 },
      );

      const idle = selected ? start : end;
      const active = selected ? end : start;

      expect(idle.check!.opacity).toBe(0);
      expect(active.check!.opacity).toBe(1);
      expect(idle.label!.x + idle.label!.width / 2).toBeCloseTo(idle.chip!.x + width / 2, 1);

      const positions = new Set(motion.frames.map(({ elements }) => Math.round(elements.label!.x)));

      if (reduced) {
        expect(positions.size).toBe(2);
      } else {
        expect(positions.size).toBeGreaterThan(3);
      }
    }
  }
});
