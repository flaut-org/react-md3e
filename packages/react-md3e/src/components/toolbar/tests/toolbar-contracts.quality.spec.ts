import { waitForControlMotion } from '../../../../tests/browser/ui-quality/assertions';
import { recordMotion, captureFrames } from '../../../../tests/browser/ui-quality/motion';
import { expectSpatialConstraints } from '../../../../tests/browser/ui-quality/spatial';

import { test, expect } from '../../../../tests/browser/ui-quality/storybook';

test('[BUG-160] #160 the floating FAB changes size without pushing following content', async ({
  page,
  story,
}, testInfo) => {
  for (const motionScheme of ['expressive', 'standard']) {
    await story('qa-control-contracts--floating', { motionScheme });

    const selectors = { toolbar: '.md3e-Toolbar-root', fab: '.md3e-Fab-root', next: '#next' };
    const fab = page.locator(selectors.fab);

    await expect(fab).toHaveCSS('height', '56px');

    const toggle = page.getByRole('button', { name: 'Toggle' });
    const recorder = await recordMotion(page, selectors, 360, 'pointerdown');

    await toggle.click();
    await captureFrames(page, testInfo, motionScheme, 2);
    await waitForControlMotion(fab);
    await expect(fab).toHaveCSS('height', '80px');
    await toggle.click();
    await waitForControlMotion(fab);
    await expect(fab).toHaveCSS('height', '56px');

    await toggle.click();
    await page.evaluate(() => new Promise(requestAnimationFrame));
    await toggle.click();
    await waitForControlMotion(fab);
    await expect(fab).toHaveCSS('height', '56px');

    const recording = await recorder.stop(testInfo, motionScheme);
    const { y } = recording.frames[0]!.elements.next!;

    expectSpatialConstraints(recording, [
      { id: 'stationary', target: 'next', kind: 'range', metric: 'y', min: y, max: y },
    ]);

    if (testInfo.project.use.reducedMotion !== 'reduce') {
      expect(recording.frames.some((f) => f.elements.fab!.height > 56 && f.elements.fab!.height < 80)).toBe(true);
    }
  }
});
