import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { build } from 'vite';

const bundle = await build({
  configFile: false,
  logLevel: 'error',
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    write: false,
    lib: {
      entry: fileURLToPath(new URL('../../packages/react-md3e/tests/browser/motion.fixture.tsx', import.meta.url)),
      name: 'Motion',
      formats: ['iife'],
    },
  },
});
const output = [bundle].flat().flatMap((entry) => entry.output);
const css = output.find((asset) => asset.fileName.endsWith('.css')).source;
const script = output.find((asset) => asset.isEntry).code;

const scenarios = process.argv.slice(2);
const repeats = Number(process.env.REPEATS ?? 3);
const available = [
  'empty',
  'text',
  'form',
  'list',
  'side',
  'drawer',
  'slider',
  'dialog',
  'menu',
  'collapse',
  'calendar',
];

if (!Number.isSafeInteger(repeats) || repeats < 1 || scenarios.some((name) => !available.includes(name))) {
  throw new Error(`Use a positive integer for REPEATS and choose scenarios from: ${available.join(', ')}`);
}

const browser = await chromium.launch();

function summarize(events) {
  const result = {};

  for (const name of [
    'Layout',
    'UpdateLayoutTree',
    'Paint',
    'CompositeLayers',
    'Layerize',
    'DrawFrame',
    'DroppedFrame',
  ]) {
    const matches = events.filter((event) => event.name === name);

    result[name] = [matches.length, matches.reduce((sum, event) => sum + (event.dur ?? 0), 0) / 1000];
  }

  result.failures = events.filter((event) => event.args?.data?.compositeFailed).map((event) => event.args.data);

  return result;
}

async function measure(page, session, phase, action) {
  const events = [];
  const layers = [];
  const recordLayers = ({ layers: tree }) => {
    if (tree) {
      layers.push(tree.length);
    }
  };

  session.on('LayerTree.layerTreeDidChange', recordLayers);

  const collect = ({ value }) => events.push(...value);

  session.on('Tracing.dataCollected', collect);
  await session.send('Tracing.start', {
    categories:
      'devtools.timeline,blink.user_timing,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.frame,blink.animations',
  });

  const metrics = async () =>
    Object.fromEntries((await session.send('Performance.getMetrics')).metrics.map(({ name, value }) => [name, value]));
  const before = await metrics();

  await page.evaluate(() => {
    const sample = { frames: [], commits: [], long: [], starts: [], ends: [] };

    globalThis.sample = sample;

    const start = () => {
      if (sample.start !== undefined) {
        return;
      }

      performance.mark('motion-input');
      sample.start = performance.now();
      globalThis.document.addEventListener(
        'click',
        () => {
          sample.click = performance.now() - sample.start;
        },
        { capture: true, once: true, signal: globalThis.controller.signal },
      );

      const tick = () => {
        sample.frames.push(performance.now() - sample.start);
        sample.id = globalThis.requestAnimationFrame(tick);
      };

      sample.id = globalThis.requestAnimationFrame(tick);
    };

    for (const type of ['click', 'keydown', 'pointerdown']) {
      globalThis.document.addEventListener(type, start, {
        once: true,
        capture: true,
        signal: globalThis.controller.signal,
      });
    }
  });
  await action();
  await page.waitForTimeout(720);

  const data = await page.evaluate(() => {
    const { sample } = globalThis;

    globalThis.cancelAnimationFrame(sample.id);
    globalThis.controller.abort();
    globalThis.controller = new AbortController();
    globalThis.sample = null;

    return sample;
  });
  const after = await metrics();
  const complete = new Promise((resolve) => {
    session.once('Tracing.tracingComplete', resolve);
  });

  await session.send('Tracing.end');
  await complete;
  session.off('Tracing.dataCollected', collect);
  session.off('LayerTree.layerTreeDidChange', recordLayers);

  const start = events.find((event) => event.name === 'motion-input').ts;
  const primary = data.starts.find(([name]) =>
    /calendar|sheet|drawer|transform|grow|width|height|menu-scale/i.test(name),
  );
  const motion = primary?.[1];
  const end = data.ends.find(([name]) => name === primary?.[0])?.[1];
  const intervals = data.frames
    .slice(1)
    .map((t, i) => t - data.frames[i])
    .sort((a, b) => a - b);
  const active = events.filter((event) => event.ts >= start).sort((a, b) => a.ts - b.ts);
  const travel =
    motion === undefined
      ? []
      : active.filter(
          (event) => event.ts >= start + motion * 1000 && (end === undefined || event.ts < start + end * 1000),
        );
  const draw = travel.find((event) => event.name === 'DrawFrame');

  return {
    phase,
    browser: browser.version(),
    ...data,
    motionStart: motion ?? null,
    motionEnd: end ?? null,
    motionCommits:
      motion === undefined || end === undefined ? null : data.commits.filter((t) => t >= motion && t < end).length,
    firstRAF: data.frames[0],
    clickToRAF: data.click === undefined ? null : (data.frames.find((t) => t >= data.click) ?? NaN) - data.click,
    firstDrawAfterStart: draw ? (draw.ts - start) / 1000 : null,
    intervals: [0.5, 0.95, 1].map((p) => intervals[Math.ceil(intervals.length * p) - 1]),
    missed: intervals.reduce((n, dt) => n + Math.max(0, Math.round(dt / 16.667) - 1), 0),
    scriptMs: (after.ScriptDuration - before.ScriptDuration) * 1000,
    peakLayers: layers.length ? Math.max(...layers) : null,
    lastLayers: layers.at(-1) ?? null,
    heap: after.JSHeapUsedSize,
    nodes: after.Nodes,
    total: summarize(active),
    travel: motion === undefined ? null : summarize(travel),
  };
}

async function run(scenario, keepMounted, mobile, rate, repeat) {
  const page = await browser.newPage({
    isMobile: mobile,
    hasTouch: mobile,
    viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 800 },
  });

  page.on('pageerror', (error) => {
    throw error;
  });

  const session = await page.context().newCDPSession(page);

  await session.send('Emulation.setCPUThrottlingRate', { rate });
  await session.send('Performance.enable');
  await session.send('LayerTree.enable');
  await page.setContent(
    '<!doctype html><meta name="viewport" content="width=device-width, initial-scale=1"><main></main>',
  );
  await page.addStyleTag({ content: css });
  await page.evaluate(
    (options) => {
      globalThis.options = options;
      globalThis.controller = new AbortController();
      Reflect.set(globalThis, '__REACT_DEVTOOLS_GLOBAL_HOOK__', {
        supportsFiber: true,
        inject: () => 1,
        onCommitFiberUnmount() {},
        onCommitFiberRoot() {
          if (globalThis.sample?.start) {
            globalThis.sample.commits.push(performance.now() - globalThis.sample.start);
          }
        },
      });

      for (const type of ['longtask', 'long-animation-frame']) {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (globalThis.sample?.start <= entry.startTime + entry.duration) {
              globalThis.sample.long.push([type, entry.startTime - globalThis.sample.start, entry.duration]);
            }
          }
        }).observe({ type });
      }

      for (const type of ['transitionstart', 'animationstart', 'transitionend', 'animationend']) {
        globalThis.document.addEventListener(
          type,
          (e) => {
            if (globalThis.sample?.start) {
              const list = type.endsWith('start') ? globalThis.sample.starts : globalThis.sample.ends;

              list.push([e.propertyName ?? e.animationName, performance.now() - globalThis.sample.start]);
            }
          },
          true,
        );
      }
    },
    { scenario, keepMounted },
  );
  await page.addScriptTag({ content: script });

  const slider = scenario === 'slider';
  const calendar = scenario === 'calendar';
  const trigger = calendar
    ? page.getByRole('button', { name: 'Next month' })
    : page.locator(slider ? 'input' : '#trigger').first();

  await trigger.waitFor({ state: 'attached' });
  await page.waitForTimeout(150);

  const activate = () => (mobile ? trigger.tap() : trigger.click());

  for (const phase of calendar ? ['first', 'next'] : ['first', 'close', 'reopen']) {
    let action = activate;

    if (slider) {
      action = () => page.keyboard.press(phase === 'close' ? 'Shift+Tab' : 'Tab');
    } else if (phase === 'close' && scenario !== 'collapse') {
      action = () => page.keyboard.press('Escape');
    }

    const row = await measure(page, session, phase, action);

    process.stdout.write(`${JSON.stringify({ scenario, keepMounted, mobile, rate, repeat, ...row })}\n`);
  }

  await page.close();
}

try {
  for (const scenario of scenarios.length ? scenarios : available) {
    for (const keep of ['empty', 'text', 'form', 'list'].includes(scenario) ? [false, true] : [false]) {
      for (const mobile of [false, true]) {
        for (const rate of [1, 4]) {
          for (let i = 0; i < repeats; i += 1) {
            await run(scenario, keep, mobile, rate, i);
          }
        }
      }
    }
  }
} finally {
  await browser.close();
}
