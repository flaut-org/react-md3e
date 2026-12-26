import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createTheme } from '@flaut-travel/react-md3e/theme';

const { loadBuildHelper } = await import(new URL('../../../tests/load-build-helper.mjs', import.meta.url));
const { boundedEasing, builtInMotion, conditionalMotion, panelDuration, panelTransition } = await loadBuildHelper(
  new URL('../bounded-motion.ts', import.meta.url),
);

test('direct motion requires a matching built-in easing and preserves the custom transition otherwise', () => {
  assert.ok(conditionalMotion.startsWith('@supports (color: if(style('));

  for (const profile of ['fast-effects', 'fast-spatial', 'default-spatial']) {
    const token = `--md-sys-motion-spring-${profile}-easing`;
    const reference = `--_md3e-${profile}-reference`;

    for (const motionScheme of ['expressive', 'standard']) {
      const { cssVariables } = createTheme({ motionScheme });

      assert.ok(cssVariables[token]);
      assert.equal(cssVariables[reference], cssVariables[token]);
    }

    assert.equal(
      builtInMotion(profile, 'transform 150ms', '--offset 150ms'),
      `if((not style(${token})) or style(${token}: var(${reference})): transform 150ms; else: --offset 150ms)`,
    );
  }
});

test('panel translation and reverse swipe compensation use the same bounded spring and swipe strength', () => {
  const { cssVariables } = createTheme();

  for (const speed of ['default', 'fast']) {
    const name = `--_md3e-${speed}-spatial-bounded`;

    assert.equal(boundedEasing(speed), `var(${name}, ${cssVariables[name]})`);
  }

  const duration = '--md-sys-motion-spring-default-spatial-duration';
  const timing = `${panelDuration} ${boundedEasing('default')}`;

  assert.equal(panelDuration, `calc(var(${duration}, ${cssVariables[duration]}) * var(--drawer-swipe-strength, 1))`);
  assert.equal(
    panelTransition('--offset 500ms'),
    builtInMotion('default-spatial', `transform ${timing}, translate ${timing}`, '--offset 500ms'),
  );
});
