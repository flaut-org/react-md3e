import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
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

const { Avatar, createSlotElement, registerSlotComponent, renderSlotElement } = await import(
  pathToFileURL(runtimePath)
);
const render = (props, children) => renderToStaticMarkup(createElement(Avatar, props, children));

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
