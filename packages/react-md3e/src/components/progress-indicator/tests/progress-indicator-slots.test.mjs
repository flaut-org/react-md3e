import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-progress-indicator-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'progress-indicator-source-style-stubs',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0progress-indicator-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0progress-indicator-style:')) {
          const content = readFileSync(id.slice('\0progress-indicator-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)/g)]
            .map((match) => `export const ${match[1]} = 'stub-${match[1]}';`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./progress-indicator-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

// Keep React's JSX/runtime mode consistent with the renderer imported before Vite's build.
if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'The source runtime entry must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  ProgressIndicator,
  LinearProgress,
  CircularProgress,
  progressIndicatorClasses,
  progressIndicatorTokens,
  createSlotElement,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const named = { root: { 'aria-label': 'Uploading files' } };
const render = (props = {}) => renderToStaticMarkup(createElement(ProgressIndicator, { slotProps: named, ...props }));
const tagById = (html, id) => html.match(new RegExp(`<[^>]*id="${id}"[^>]*>`))?.[0];

test('PRI-02/03/05 default anatomy and known/unknown progress retain both MD3 geometries', () => {
  for (const type of ['linear', 'circular']) {
    for (const appearance of ['flat', 'wavy']) {
      for (const thickness of [4, 8]) {
        for (const value of [undefined, 0, 45, 100]) {
          const html = render({ type, appearance, thickness, value });

          assert.match(html, /^<span /);
          assert.equal((html.match(/<svg\b/g) ?? []).length, 1);
          assert.match(html, /role="progressbar"/);
          assert.match(html, /aria-label="Uploading files"/);
          assert.match(html, /aria-valuemin="0"/);
          assert.match(html, /aria-valuemax="100"/);
          assert.match(html, new RegExp(`data-type="${type}"`));
          assert.match(html, new RegExp(`data-appearance="${appearance}"`));
          assert.match(html, new RegExp(`data-thickness="${thickness}"`));
          assert.doesNotMatch(html, /ownerState=|slotProps=|slots=|tabindex=/);

          if (value === undefined) {
            assert.doesNotMatch(html, /aria-valuenow=/);
            assert.match(html, /data-indeterminate="true"/);
          } else {
            assert.match(html, new RegExp(`aria-valuenow="${value}"`));
            assert.match(html, /data-indeterminate="false"/);
          }

          if (type === 'linear') {
            assert.equal((html.match(/<rect\b/g) ?? []).length, value === undefined ? 3 : 2);
            assert.equal((html.match(/<span\b/g) ?? []).length, 2);
            assert.match(html, new RegExp(`rx="${thickness / 2}"`));
            assert.match(
              html,
              /<\/svg><span class="md3e-ProgressIndicator-stopIndicator" data-md3-progress-stop="" aria-hidden="true"><\/span><\/span>$/,
            );
            assert.doesNotMatch(html, /<g\b|<path\b/);
          } else {
            assert.equal((html.match(/<path\b/g) ?? []).length, 2);
            assert.equal((html.match(/<g\b/g) ?? []).length, 1);
            assert.equal((html.match(/<span\b/g) ?? []).length, 1);
            assert.match(html, new RegExp(`viewBox="0 0 ${appearance === 'wavy' ? '48 48' : '40 40'}"`));
            assert.equal((html.match(/pathLength="100"/g) ?? []).length, 2);
            assert.doesNotMatch(html, /<rect\b|data-md3-progress-stop/);
          }
        }
      }
    }
  }
});

test('PRI-02 normalized range/value and mode semantics remain protected from nested native props', () => {
  for (const [value, current, percentage] of [
    [-100, -10, 0],
    [0, 0, 50],
    [100, 10, 100],
  ]) {
    const html = render({
      value,
      min: -10,
      max: 10,
      size: 80,
      type: 'circular',
      className: 'ignored-top',
      id: 'ignored-top',
      slotProps: {
        root: {
          'id': 'root',
          'aria-label': 'Upload progress',
          'aria-valuetext': 'Localized progress',
          'aria-valuenow': 999,
          'aria-valuemin': 99,
          'aria-valuemax': 200,
          'role': 'button',
          'data-type': 'wrong',
          'data-complete': 'wrong',
          'className': 'consumer-root',
          'style': { marginInline: 8, inlineSize: 96 },
          'dir': 'rtl',
          'children': 'Injected',
          'dangerouslySetInnerHTML': { __html: 'Injected' },
        },
      },
    });
    const root = tagById(html, 'root');

    assert.match(root, /role="progressbar"/);
    assert.match(root, /aria-label="Upload progress"/);
    assert.match(root, /aria-valuetext="Localized progress"/);
    assert.match(root, new RegExp(`aria-valuenow="${current}"`));
    assert.match(root, /aria-valuemin="-10"/);
    assert.match(root, /aria-valuemax="10"/);
    assert.match(root, /data-type="circular"/);
    assert.match(root, /dir="rtl"/);

    const rootClasses = new Set(root.match(/class="([^"]+)"/)[1].split(' '));

    for (const className of ['stub-progressRoot', progressIndicatorClasses.root, 'consumer-root']) {
      assert.ok(rootClasses.has(className));
    }

    assert.match(root, new RegExp(`--_progress:${percentage};`));
    assert.match(root, /inline-size:96px;block-size:80px;margin-inline:8px/);
    assert.doesNotMatch(html, /Injected|wrong|ignored-top/);
  }

  assert.doesNotMatch(render({ variant: 'indeterminate', value: 42 }), /aria-valuenow=/);
  assert.match(render({ slotProps: { root: { 'aria-hidden': true } } }), /aria-hidden="true"/);
  assert.match(
    render({ slotProps: { root: { 'aria-labelledby': 'upload-title' } } }),
    /aria-labelledby="upload-title"/,
  );
});

test('PRI-03/04 geometry-specific native slots replace and decorate only their actual existing nodes', () => {
  for (const type of ['linear', 'circular']) {
    const calls = [];
    const parts =
      type === 'linear'
        ? ['root', 'svg', 'track', 'bar1', 'bar2', 'stopIndicator']
        : ['root', 'svg', 'orbit', 'track', 'circle'];
    const allParts = ['root', 'svg', 'track', 'bar1', 'bar2', 'circle', 'orbit', 'stopIndicator'];
    const props = Object.fromEntries(
      allParts.map((name) => [
        name,
        (state) => {
          calls.push([name, state]);

          return {
            ...(name === 'root' ? { 'aria-label': 'Custom progress' } : {}),
            'id': name,
            'className': `consumer-${name}`,
            'data-fraction': state.fraction,
            'children': 'Injected',
            'dangerouslySetInnerHTML': { __html: 'Injected' },
          };
        },
      ]),
    );
    const Root = (native) => createElement('section', native);
    const Svg = (native) => createElement('svg', { ...native, 'data-custom-svg': '' });
    const html = render({
      type,
      variant: 'indeterminate',
      value: 42,
      slots: { root: Root, svg: Svg },
      slotProps: props,
    });

    assert.deepEqual(
      calls.map(([name]) => name),
      parts,
    );
    assert.equal(new Set(calls.map(([, state]) => state)).size, 1);
    assert.deepEqual(calls[0][1], {
      type,
      variant: 'indeterminate',
      appearance: 'flat',
      color: 'primary',
      thickness: 4,
      size: undefined,
      value: undefined,
      min: 0,
      max: 100,
      fraction: 0,
      indeterminate: true,
      wave: true,
      trackVisible: type === 'linear',
    });
    assert.match(html, /^<section /);
    assert.match(html, /data-custom-svg=""/);

    for (const part of parts) {
      assert.match(tagById(html, part), new RegExp(`consumer-${part}`));
    }

    assert.doesNotMatch(html, /Injected|ownerState=|slots=|slotProps=/);
  }

  let calls = 0;

  render({
    value: 40,
    slotProps: {
      ...named,
      bar2: () => {
        calls += 1;

        return {};
      },
    },
  });
  assert.equal(calls, 0, 'The second linear pass does not exist in determinate mode.');
});

test('[PI-004] every mounted slot reports the intended remaining-track visibility in known and unknown modes', () => {
  const allParts = ['root', 'svg', 'track', 'bar1', 'bar2', 'circle', 'orbit', 'stopIndicator'];
  const scenarios = [
    { name: 'inferred unknown', props: {}, visible: { linear: true, flat: false, wavy: true } },
    {
      name: 'explicit unknown ignores stale value',
      props: { variant: 'indeterminate', value: 45 },
      visible: { linear: true, flat: false, wavy: true },
    },
    { name: 'known empty', props: { value: 0 }, visible: { linear: true, flat: true, wavy: true } },
    { name: 'known partial', props: { value: 45 }, visible: { linear: true, flat: true, wavy: true } },
    { name: 'known tiny remainder', props: { value: 99 }, visible: { linear: true, flat: false, wavy: false } },
    { name: 'known complete', props: { value: 100 }, visible: { linear: false, flat: false, wavy: false } },
  ];
  const failures = [];

  for (const type of ['linear', 'circular']) {
    for (const appearance of ['flat', 'wavy']) {
      for (const thickness of [4, 8]) {
        for (const scenario of scenarios) {
          const calls = [];
          const unknown = scenario.props.value === undefined || scenario.props.variant === 'indeterminate';
          const parts =
            type === 'linear'
              ? ['root', 'svg', 'track', 'bar1', ...(unknown ? ['bar2'] : []), 'stopIndicator']
              : ['root', 'svg', 'orbit', 'track', 'circle'];
          const expected = scenario.visible[type === 'linear' ? 'linear' : appearance];
          const slotProps = Object.fromEntries(
            allParts.map((part) => [
              part,
              (state) => {
                calls.push({ part, visible: state.trackVisible });

                return { ...(part === 'root' ? { 'aria-label': 'Track visibility' } : {}), id: part };
              },
            ]),
          );
          const html = render({ type, appearance, thickness, ...scenario.props, slotProps });
          const root = tagById(html, 'root');
          const rootClasses = root.match(/class="([^"]+)"/)[1].split(' ');
          const label = `${type}/${appearance}/${thickness}/${scenario.name}`;

          assert.deepEqual(
            calls.map(({ part }) => part),
            parts,
            `${label} resolves each mounted slot once`,
          );
          assert.equal((html.match(/data-md3-progress-track=""/g) ?? []).length, 1, `${label} retains its track host`);

          for (const { part, visible } of calls) {
            if (visible !== expected) {
              failures.push({ scenario: label, target: `${part} callback`, expected, actual: visible });
            }
          }

          const diagnostic = root.includes('data-track-visible="true"');
          const classVisible = !rootClasses.includes(progressIndicatorClasses.trackHidden);

          for (const [target, actual] of [
            ['root diagnostic', diagnostic],
            ['root class', classVisible],
          ]) {
            if (actual !== expected) {
              failures.push({ scenario: label, target, expected, actual });
            }
          }
        }
      }
    }
  }

  assert.deepEqual(
    failures,
    [],
    'Mounted callbacks, diagnostic and stable class must agree with the visible-track contract.',
  );
});

test('PRI-03 geometry markers and SVG geometry remain owned while SVG native styling survives', () => {
  const html = render({
    type: 'circular',
    appearance: 'wavy',
    thickness: 8,
    value: 25,
    slotProps: {
      ...named,
      svg: {
        'id': 'svg',
        'className': 'custom-svg',
        'style': { opacity: 0.9 },
        'viewBox': 'wrong',
        'aria-hidden': false,
        'focusable': true,
      },
      orbit: { 'id': 'orbit', 'data-md3-progress-orbit': 'wrong' },
      track: { 'id': 'track', 'd': 'wrong', 'pathLength': 99, 'data-md3-progress-track': 'wrong' },
      circle: { 'id': 'circle', 'd': 'wrong', 'pathLength': 99, 'stroke': 'red', 'data-md3-progress-active': 'wrong' },
    },
  });

  assert.match(tagById(html, 'svg'), /viewBox="0 0 48 48"/);
  assert.deepEqual(
    new Set(
      tagById(html, 'svg')
        .match(/class="([^"]+)"/)[1]
        .split(' '),
    ),
    new Set([
      'stub-circularGraphic',
      progressIndicatorClasses.svg,
      progressIndicatorClasses.determinate,
      progressIndicatorClasses.wavy,
      progressIndicatorClasses.thickness8,
      progressIndicatorClasses.waveActive,
      'custom-svg',
    ]),
  );
  assert.match(tagById(html, 'svg'), /style="opacity:0.9"/);
  assert.match(tagById(html, 'svg'), /aria-hidden="true"/);
  assert.match(tagById(html, 'svg'), /focusable="false"/);
  assert.match(tagById(html, 'orbit'), /data-md3-progress-orbit=""/);
  assert.match(tagById(html, 'track'), /pathLength="100"/);
  assert.match(tagById(html, 'circle'), /pathLength="100"/);
  assert.match(tagById(html, 'circle'), /stroke="red"/);
  assert.equal(tagById(html, 'track').match(/ d="([^"]+)"/)[1], tagById(html, 'circle').match(/ d="([^"]+)"/)[1]);
  assert.doesNotMatch(html, /wrong/);
  assert.match(
    render({ value: 25, thickness: 8, slotProps: { ...named, bar1: { id: 'bar', rx: 99 } } }),
    /id="bar" rx="4"/,
  );
});

test('PRI-04 native refs/events and strict own-prop component composition survive the slot bridge', () => {
  const calls = [];
  const partProps = (name) => ({
    ...(name === 'root' ? { 'aria-label': 'Upload' } : {}),
    ref: (node) => {
      calls.push([name, node]);

      return () => calls.push([name, 'cleanup']);
    },
    onClick: (event) => calls.push([name, event]),
  });
  const props = Object.fromEntries(
    ['root', 'svg', 'track', 'bar1', 'bar2', 'stopIndicator', 'orbit', 'circle'].map((name) => [name, partProps(name)]),
  );

  for (const type of ['linear', 'circular']) {
    const root = ProgressIndicator({ type, slotProps: props });
    const graphic =
      type === 'linear' ? LinearProgress(root.props.children.props) : CircularProgress(root.props.children.props);
    const svg = type === 'linear' ? graphic.props.children[0] : graphic;
    const children = type === 'linear' ? svg.props.children : svg.props.children.props.children;
    const parts =
      type === 'linear'
        ? ['root', 'svg', 'track', 'bar1', 'bar2', 'stopIndicator']
        : ['root', 'svg', 'orbit', 'track', 'circle'];
    const elements =
      type === 'linear'
        ? [root, svg, ...children, graphic.props.children[1]]
        : [root, svg, svg.props.children, ...children];

    elements.forEach((element, index) => {
      const name = parts[index];
      const node = { part: name };
      const event = new Event('click');
      const cleanup = element.props.ref(node);

      element.props.onClick(event);
      cleanup();
      assert.equal(element.props.ref, props[name].ref);
      assert.deepEqual(calls.splice(0), [
        [name, node],
        [name, event],
        [name, 'cleanup'],
      ]);
    });
  }

  function OwnRoot({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-root': '' }, children);
  }

  registerSlotComponent(OwnRoot);

  const custom = render({
    slots: { root: OwnRoot },
    slotProps: { root: { 'aria-label': 'Own progress', 'id': 'own' } },
  });
  const composed = renderToStaticMarkup(
    renderSlotElement(createElement(ProgressIndicator, { value: 30, slotProps: named }), {
      'id': 'composed',
      'aria-describedby': 'operation',
    }),
  );
  const created = renderToStaticMarkup(
    createSlotElement(ProgressIndicator, { 'aria-label': 'Created progress', 'id': 'created' }),
  );

  assert.match(custom, /data-own-root=""/);
  assert.match(custom, /id="own"/);
  assert.match(composed, /id="composed"/);
  assert.match(composed, /aria-valuenow="30"/);
  assert.match(composed, /aria-describedby="operation"/);
  assert.match(created, /aria-label="Created progress"/);
  assert.match(created, /id="created"/);
});

test('PI-CSS-01/02/05 native slot classes, normalized states and inherited token inputs survive all render branches', () => {
  const classes = (tag) => new Set(tag.match(/class="([^"]+)"/)[1].split(' '));

  for (const type of ['linear', 'circular']) {
    for (const appearance of ['flat', 'wavy']) {
      for (const thickness of [4, 8]) {
        for (const color of ['primary', 'secondary', 'tertiary', 'inherit']) {
          for (const value of [undefined, -10, 0, 10, 50, 95, 99, 100, 110]) {
            const parts =
              type === 'linear'
                ? ['root', 'svg', 'track', 'bar1', ...(value === undefined ? ['bar2'] : []), 'stopIndicator']
                : ['root', 'svg', 'orbit', 'track', 'circle'];
            const props = Object.fromEntries(
              parts.map((part) => [
                part,
                {
                  ...(part === 'root'
                    ? {
                        'aria-label': 'Upload',
                        'style': {
                          [progressIndicatorTokens.activeColor]: 'rebeccapurple',
                          [progressIndicatorTokens.trackColor]: 'mistyrose',
                          [progressIndicatorTokens.size]: '72px',
                          [progressIndicatorTokens.stopIndicatorSize]: '6px',
                        },
                      }
                    : {}),
                  id: part,
                  className: `consumer-${part}`,
                },
              ]),
            );
            const html = render({ type, appearance, thickness, color, value, slotProps: props });
            const root = tagById(html, 'root');
            const rootClasses = classes(root);

            for (const part of parts) {
              const partClasses = classes(tagById(html, part));

              assert.ok(partClasses.has(progressIndicatorClasses[part]), `${type}/${part} native slot`);
              assert.ok(partClasses.has(`consumer-${part}`), `${type}/${part} keeps consumer class`);
            }

            assert.ok(rootClasses.has(progressIndicatorClasses[type]));
            assert.ok(rootClasses.has(progressIndicatorClasses[appearance]));
            assert.ok(rootClasses.has(progressIndicatorClasses[`thickness${thickness}`]));
            assert.ok(rootClasses.has(progressIndicatorClasses[`color${color[0].toUpperCase()}${color.slice(1)}`]));
            assert.equal(rootClasses.has(progressIndicatorClasses.indeterminate), value === undefined);
            assert.equal(rootClasses.has(progressIndicatorClasses.determinate), value !== undefined);
            assert.equal(rootClasses.has(progressIndicatorClasses.empty), value !== undefined && value <= 0);
            assert.equal(rootClasses.has(progressIndicatorClasses.complete), value !== undefined && value >= 100);
            assert.equal(
              rootClasses.has(progressIndicatorClasses.waveActive),
              appearance === 'wavy' && (value === undefined || (value > 10 && value < 95)),
            );
            assert.equal(
              rootClasses.has(progressIndicatorClasses.trackHidden),
              root.includes('data-track-visible="false"'),
            );

            for (const state of [
              'determinate',
              'indeterminate',
              'flat',
              'wavy',
              'thickness4',
              'thickness8',
              'waveActive',
            ]) {
              assert.equal(
                classes(tagById(html, 'svg')).has(progressIndicatorClasses[state]),
                rootClasses.has(progressIndicatorClasses[state]),
              );
            }

            assert.match(root, /--md-comp-progress-indicator-active-color:rebeccapurple/);
            assert.match(root, /--md-comp-progress-indicator-track-color:mistyrose/);
            assert.match(root, /--md-comp-progress-indicator-size:72px/);
            assert.match(root, /--md-comp-progress-indicator-stop-indicator-size:6px/);
            assert.equal((html.match(/\sstyle="[^"]*--md-comp-/g) ?? []).length, 1);
          }
        }
      }
    }
  }

  const nearComplete = render({ type: 'circular', value: 95 });

  assert.match(nearComplete, /md3e-ProgressIndicator-trackHidden/);
  assert.doesNotMatch(nearComplete, /md3e-ProgressIndicator-complete/);
});

test('PRI-02 invalid numeric configuration rejects before slot callbacks', () => {
  let calls = 0;
  const root = () => {
    calls += 1;

    return { 'aria-label': 'Upload' };
  };

  for (const invalid of [
    { value: NaN },
    { value: Infinity },
    { min: 10, max: 10 },
    { min: -Number.MAX_VALUE, max: Number.MAX_VALUE },
    { thickness: 3 },
    { variant: 'determinate' },
  ]) {
    assert.throws(() => render({ ...invalid, slotProps: { root } }), /Indicator|thickness|numeric value/);
  }

  assert.equal(calls, 0);
});
