import assert from 'node:assert/strict';
import { mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

const sourceDirectory = fileURLToPath(new URL('../../../', import.meta.url));
const packageDirectory = fileURLToPath(new URL('../../../../', import.meta.url));
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-avatar-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
// Vite defaults NODE_ENV during build; keep the existing React and JSX runtime in the same mode.
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'avatar-slot-server-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer?.startsWith(sourceDirectory) && source.endsWith('.styles')) {
          return resolve(
            packageDirectory,
            'dist/node',
            relative(sourceDirectory, resolve(dirname(importer), `${source}.js`)),
          );
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./avatar-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: {
      external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/],
    },
  },
});

if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'A source-only Avatar runtime must be available.');

// Resolve bare externals before writing outside node_modules' ancestor tree.
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const { Avatar, avatarClasses, avatarTokens, createSlotElement, registerSlotComponent, renderSlotElement } =
  await import(pathToFileURL(runtimePath));
const render = (props, children) => renderToStaticMarkup(createElement(Avatar, props, children));
const tag = (html, marker) => html.match(new RegExp(`<[^>]*${marker}[^>]*>`))?.[0] ?? '';
const classesOf = (element) => element.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

test('AVATAR-SLOT-L1/V1/S1 default direct fallback and image anatomy remain server-renderable', () => {
  const initials = render({ alt: ' Alex Morgan ' });

  assert.match(
    initials,
    /^<span class="[^"]+" data-md3-avatar="" data-size="medium" data-variant="circular" role="img" aria-label=" Alex Morgan ">A<\/span>$/,
  );
  assert.match(render({ alt: ' 🦊 Person' }), />🦊<\/span>$/);
  assert.match(render({}, 0), /aria-hidden="true">0<\/span>$/);
  assert.match(render({}, false), /aria-hidden="true"><\/span>$/);
  assert.match(render({}), /aria-hidden="true"><svg /);

  const image = render({ src: '/profile.svg', alt: 'Alex Morgan' }, 'AM');

  assert.match(image, /<span[^>]*data-md3-avatar=""[^>]*><span[^>]*aria-hidden="true"[^>]*>AM<\/span><img /);
  assert.match(image, /src="\/profile.svg"/);
  assert.match(image, /alt=""/);
  assert.match(image, /<img[^>]*aria-hidden="true"/);
  assert.doesNotMatch(image, /data-loading=|data-error=/);
  assert.doesNotMatch(image, /ownerState=|slots=|slotProps=/);
});

test('AVATAR-SLOT-N1/S1 all three callbacks resolve once with the same current configuration', () => {
  const seen = { root: [], img: [], fallback: [] };
  const slotProps = Object.fromEntries(
    Object.keys(seen).map((name) => [
      name,
      (state) => {
        seen[name].push(state);

        return { 'title': state.alt, 'data-owner-size': state.size };
      },
    ]),
  );

  render({ slotProps });
  render({ src: '/profile.svg', srcSet: '/profile.svg 1x', alt: 'Alex', size: 'large', variant: 'rounded', slotProps });

  assert.deepEqual(seen.root, [
    { src: undefined, srcSet: undefined, alt: '', size: 'medium', variant: 'circular', hasImage: false },
    { src: '/profile.svg', srcSet: '/profile.svg 1x', alt: 'Alex', size: 'large', variant: 'rounded', hasImage: true },
  ]);
  assert.deepEqual(seen.img, seen.root);
  assert.deepEqual(seen.fallback, seen.root);
  assert.ok(seen.root.every((state, index) => state === seen.img[index] && state === seen.fallback[index]));
});

test('AVATAR-SLOT-L1/N1 configured fallback and registered replacements forward all actual native parts', () => {
  function OwnSpan({ children, slotProps }) {
    return createElement('span', { ...slotProps.root, 'data-own-span': '' }, children);
  }

  function OwnImage({ slotProps }) {
    return createElement('img', { ...slotProps.root, 'data-own-image': '' });
  }

  registerSlotComponent(OwnSpan, 'root');
  registerSlotComponent(OwnImage, 'root');

  const props = {
    alt: 'Alex',
    slots: { root: OwnSpan, fallback: OwnSpan, img: OwnImage },
    slotProps: { root: { id: 'root' }, fallback: { id: 'fallback' }, img: { id: 'image', loading: 'lazy' } },
  };
  const fallback = render(props, 'AM');
  const image = render({ ...props, src: '/avatar.svg' }, 'AM');

  assert.match(fallback, /id="root"/);
  assert.match(fallback, /id="fallback"[^>]*aria-hidden="true"[^>]*>AM<\/span><\/span>$/);
  assert.equal((fallback.match(/data-own-span=""/g) ?? []).length, 2);
  assert.match(image, /id="root"/);
  assert.match(image, /id="fallback"/);
  assert.match(image, /id="image"/);
  assert.match(image, /loading="lazy"/);
  assert.match(image, /data-own-image=""/);
  assert.equal((image.match(/<span\b/g) ?? []).length, 2);

  const native = render({ ...props, slots: { root: 'div', fallback: 'strong' } }, 'AM');

  assert.match(native, /^<div /);
  assert.match(native, /<strong[^>]*>AM<\/strong><\/div>$/);
});

test('AVATAR-SLOT-S1/N1 slot props decorate parts while root names, sources and content stay coherent', () => {
  const html = render(
    {
      'src': '/owned.svg',
      'srcSet': '/owned.svg 1x',
      'alt': 'Alex',
      'size': 'small',
      'variant': 'square',
      'id': 'ignored-top-id',
      'className': 'ignored-top-class',
      'aria-label': 'ignored-top-label',
      'imgProps': { className: 'legacy-image', style: { opacity: 0.8, objectFit: 'contain' }, decoding: 'sync' },
      'slotProps': {
        root: {
          'id': 'root',
          'dir': 'rtl',
          'aria-label': 'Root name',
          'role': 'button',
          'data-size': 'large',
          'className': 'root-class',
          'style': { margin: 4 },
          'children': 'Injected',
          'dangerouslySetInnerHTML': { __html: 'Injected' },
        },
        img: {
          'className': 'new-image',
          'style': { objectFit: 'cover' },
          'decoding': 'async',
          'src': '/wrong.svg',
          'alt': 'Wrong image name',
          'aria-hidden': false,
          'data-loading': '',
          'data-error': '',
          'data-starting-style': '',
          'data-ending-style': '',
          'children': 'Injected',
          'dangerouslySetInnerHTML': { __html: 'Injected' },
        },
        fallback: {
          'className': 'fallback-class',
          'aria-hidden': false,
          'children': 'Injected',
          'dangerouslySetInnerHTML': { __html: 'Injected' },
        },
      },
    },
    'AM',
  );

  assert.match(html, /id="root"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /class="[^"]*root-class/);
  assert.match(html, /style="margin:4px"/);
  assert.match(html, /data-size="small"/);
  assert.match(html, /data-variant="square"/);
  assert.match(html, /role="img"/);
  assert.match(html, /aria-label="Root name"/);
  assert.match(html, /<span[^>]*aria-hidden="true"[^>]*class="[^"]*fallback-class[^>]*>AM<\/span>/);
  assert.match(html, /<img[^>]*class="[^"]*legacy-image/);
  assert.match(html, /<img[^>]*class="[^"]*new-image/);
  assert.match(html, /style="opacity:0.8;object-fit:cover"/);
  assert.match(html, /decoding="async"/);
  assert.match(html, /src="\/owned.svg"/);
  assert.match(html, /srcSet="\/owned.svg 1x"/);
  assert.doesNotMatch(
    html,
    /Injected|ignored-top|wrong.svg|Wrong image name|data-loading=|data-error=|data-starting-style=|data-ending-style=|ownerState=|slots=|slotProps=/,
  );
});

test('AVATAR-SLOT-I1/N1 image events and both legacy/new refs retain composition and React 19 cleanup', () => {
  const calls = [];
  const ref = (name) => (node) => {
    calls.push([name, node]);

    return () => calls.push(`${name}-cleanup`);
  };
  const boundary = Avatar({
    src: '/profile.svg',
    imgProps: {
      ref: ref('legacy'),
      onLoad: () => calls.push('legacy-load'),
      onError: () => calls.push('legacy-error'),
    },
    slotProps: {
      img: { ref: ref('slot'), onLoad: () => calls.push('slot-load'), onError: () => calls.push('slot-error') },
    },
  });
  const imageProps = boundary.props.imgProps;
  const node = { id: 'image' };
  const cleanup = imageProps.ref(node);

  imageProps.onLoad(new Event('load'));
  imageProps.onError(new Event('error'));
  cleanup();
  assert.deepEqual(calls, [
    ['legacy', node],
    ['slot', node],
    'slot-load',
    'legacy-load',
    'slot-error',
    'legacy-error',
    'legacy-cleanup',
    'slot-cleanup',
  ]);
});

test('AVATAR-SLOT-N1 registered Avatar receives primitive DOM props through its root slot', () => {
  const composed = renderSlotElement(createElement(Avatar, { alt: 'Alex' }, 'AM'), {
    'id': 'primitive-avatar',
    'aria-label': 'Primitive name',
  });
  const html = renderToStaticMarkup(composed);

  assert.equal(composed.props.id, undefined);
  assert.match(html, /id="primitive-avatar"/);
  assert.match(html, /aria-label="Primitive name"/);
  assert.match(renderToStaticMarkup(createSlotElement(Avatar, { id: 'passive-avatar' }, 'PM')), /id="passive-avatar"/);
});

test('AV-CSS-01/05: every size and shape emits stable native root classes without wrapping direct content', () => {
  const sizes = { small: 'sizeSmall', medium: 'sizeMedium', large: 'sizeLarge' };

  for (const [size, sizeKey] of Object.entries(sizes)) {
    for (const variant of ['circular', 'rounded', 'square']) {
      const html = render({ size, variant, alt: ' 🦊 Person ', slotProps: { root: { className: 'consumer-root' } } });
      const root = tag(html, 'data-md3-avatar=""');
      const classes = classesOf(root);

      assert.ok(classes.includes(avatarClasses.root));
      assert.ok(classes.includes(avatarClasses[sizeKey]));
      assert.ok(classes.includes(avatarClasses[variant]));
      assert.ok(classes.includes('consumer-root'));
      assert.ok(!classes.includes(avatarClasses.hasImage));
      assert.equal((html.match(/<span\b/g) ?? []).length, 1);
      assert.match(html, />🦊<\/span>$/);
      assert.doesNotMatch(html, new RegExp(avatarClasses.fallback));
      assert.doesNotMatch(html, /style=|--md-comp-avatar-/);
    }
  }
});

test('AV-CSS-01/05: image and explicit fallback replacements retain precise classes and consumer decorations', () => {
  function NativeSpan(props) {
    return createElement('strong', props);
  }

  function NativeImage(props) {
    return createElement('img', props);
  }

  for (const slots of [undefined, { root: 'div', fallback: NativeSpan, img: NativeImage }]) {
    const html = render(
      {
        srcSet: '/avatar.svg 1x',
        alt: 'Alex',
        slots,
        imgProps: { className: 'legacy-img' },
        slotProps: {
          root: { 'className': 'consumer-root', 'data-css-target': 'root' },
          img: { 'className': 'consumer-img', 'data-css-target': 'img', 'loading': 'lazy' },
          fallback: { 'className': 'consumer-fallback', 'data-css-target': 'fallback' },
        },
      },
      'AM',
    );

    for (const key of ['root', 'img', 'fallback']) {
      const native = tag(html, `data-css-target="${key}"`);

      assert.ok(classesOf(native).includes(avatarClasses[key]), `${key} class must reach its native target`);
      assert.ok(classesOf(native).includes(`consumer-${key}`));
    }

    assert.ok(classesOf(tag(html, 'data-css-target="root"')).includes(avatarClasses.hasImage));
    assert.ok(classesOf(tag(html, 'data-css-target="img"')).includes('legacy-img'));
    assert.match(tag(html, 'data-css-target="img"'), /^<img\b/);
    assert.match(tag(html, 'data-css-target="img"'), /aria-hidden="true"/);
    assert.match(tag(html, 'data-css-target="fallback"'), /aria-hidden="true"/);
    assert.equal((html.match(/role="img"/g) ?? []).length, 1);
    assert.doesNotMatch(html, /--md-comp-avatar-/);
  }

  const explicit = render({
    slots: { fallback: 'strong' },
    slotProps: { fallback: { className: 'explicit-fallback' } },
  });

  assert.ok(classesOf(tag(explicit, 'explicit-fallback')).includes(avatarClasses.fallback));
  assert.match(explicit, new RegExp(`<strong[^>]*${avatarClasses.fallback}[^>]*><svg`));
});

test('AV-CSS-01/07: the built-in glyph is classed without modifying consumer SVG children', () => {
  for (const props of [{}, { src: '/avatar.svg' }, { slotProps: { fallback: { title: 'Fallback' } } }]) {
    const html = render(props);
    const icon = tag(html, avatarClasses.icon);

    assert.ok(classesOf(icon).includes(avatarClasses.icon));
    assert.match(icon, /viewBox="0 0 24 24"/);
    assert.match(icon, /focusable="false"/);
    assert.equal((html.match(/<svg\b/g) ?? []).length, 1);
  }

  const consumer = render({}, createElement('svg', { className: 'consumer-glyph', viewBox: '0 0 12 12' }));

  assert.ok(classesOf(tag(consumer, 'consumer-glyph')).includes('consumer-glyph'));
  assert.ok(!classesOf(tag(consumer, 'consumer-glyph')).includes(avatarClasses.icon));
  assert.equal((consumer.match(/<span\b/g) ?? []).length, 1);
});

test('AV-CSS-04: ancestor and root custom properties forward without descendant public defaults', () => {
  const html = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [avatarTokens.containerSize]: '48px', [avatarTokens.fontSize]: '19px' } },
      createElement(Avatar, {
        src: '/avatar.svg',
        alt: 'Alex',
        slotProps: {
          root: { style: { [avatarTokens.containerShape]: '11px' } },
          img: { style: { [avatarTokens.imageObjectFit]: 'contain' } },
        },
      }),
    ),
  );

  assert.equal((html.match(/--md-comp-avatar-container-size:48px/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-avatar-font-size:19px/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-avatar-container-shape:11px/g) ?? []).length, 1);
  assert.equal((html.match(/--md-comp-avatar-image-object-fit:contain/g) ?? []).length, 1);
  assert.doesNotMatch(tag(html, avatarClasses.fallback), /style=/);
});
