import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const { loadBuildHelper } = await import(new URL('../../../tests/load-build-helper.mjs', import.meta.url));
const { breakpoint, color, typography, motionDuration, motionEasing, motion } = await loadBuildHelper(
  new URL('../theme-tokens.ts', import.meta.url),
);
const { cssVariables } = createTheme();

function withThemeFallback(name) {
  assert.ok(Object.hasOwn(cssVariables, name), name);

  return `var(${name}, ${cssVariables[name]})`;
}

test('breakpoints preserve the theme width in pixels, including the zero threshold', () => {
  for (const name of ['xs', 'md', 'xl']) {
    assert.equal(breakpoint(name), withThemeFallback(`--md-breakpoint-${name}`));
  }
});

test('color roles map to kebab-case tokens with both scheme colors as the fallback', () => {
  assert.equal(color('primary'), withThemeFallback('--md-sys-color-primary'));
  assert.equal(color('onPrimaryContainer'), withThemeFallback('--md-sys-color-on-primary-container'));
});

test('typography selects regular or emphasized metrics with rem dimensions and tracking', () => {
  for (const [style, role] of [
    [typography('displayLarge'), 'display-large'],
    [typography('bodyMedium'), 'body-medium'],
    [typography('bodyMedium', true), 'emphasized-body-medium'],
  ]) {
    const prefix = `--md-sys-typescale-${role}`;

    assert.deepEqual(style, {
      fontFamily: withThemeFallback(`${prefix}-font`),
      fontSize: withThemeFallback(`${prefix}-size`),
      lineHeight: withThemeFallback(`${prefix}-line-height`),
      fontWeight: withThemeFallback(`${prefix}-weight`),
      letterSpacing: withThemeFallback(`${prefix}-tracking`),
    });
  }
});

test('motion pairs duration and easing from the same spring and defaults to fast', () => {
  for (const kind of ['spatial', 'effects']) {
    for (const speed of [undefined, 'fast', 'default', 'slow']) {
      const prefix = `--md-sys-motion-spring-${speed ?? 'fast'}-${kind}`;
      const duration = withThemeFallback(`${prefix}-duration`);
      const easing = withThemeFallback(`${prefix}-easing`);

      assert.equal(motionDuration(kind, speed), duration);
      assert.equal(motionEasing(kind, speed), easing);
      assert.equal(motion(kind, speed), `${duration} ${easing}`);
    }
  }
});
