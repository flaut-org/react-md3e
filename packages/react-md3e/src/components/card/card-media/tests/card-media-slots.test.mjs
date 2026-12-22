import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { after, test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { build } from 'vite';

// Exercise current source without touching dist. Stubbed private class strings establish native
// composition only, not extracted CSS, browser behavior or RSC integration.
const temporaryDirectory = mkdtempSync(resolve(tmpdir(), 'react-md3e-card-media-slots-'));
const runtimePath = resolve(temporaryDirectory, 'runtime.mjs');
const previousNodeEnv = process.env.NODE_ENV;
const runtime = await build({
  configFile: false,
  logLevel: 'error',
  plugins: [
    {
      name: 'card-media-source-classnames',
      enforce: 'pre',
      resolveId(source, importer) {
        if (importer && source.endsWith('.styles')) {
          return `\0card-media-style:${resolve(dirname(importer), `${source}.ts`)}`;
        }

        return undefined;
      },
      load(id) {
        if (id.startsWith('\0card-media-style:')) {
          const content = readFileSync(id.slice('\0card-media-style:'.length), 'utf8');

          return [...content.matchAll(/export const (\w+)\s*=/g)]
            .map(([, name]) => `export const ${name} = ${JSON.stringify(`source-${name}`)};`)
            .join('\n');
        }

        return undefined;
      },
    },
  ],
  build: {
    ssr: fileURLToPath(new URL('./card-media-slots.runtime.ts', import.meta.url)),
    outDir: realpathSync(temporaryDirectory),
    sourcemap: 'inline',
    write: false,
    minify: false,
    rollupOptions: { external: [/^react(?:-dom)?(?:\/.*)?$/, /^@base-ui\/react(?:\/.*)?$/] },
  },
});

if (previousNodeEnv === undefined) {
  Reflect.deleteProperty(process.env, 'NODE_ENV');
} else {
  process.env.NODE_ENV = previousNodeEnv;
}

const output = (Array.isArray(runtime) ? runtime : [runtime]).flatMap((entry) => entry.output ?? []);
const entry = output.find((item) => item.type === 'chunk' && item.isEntry);

assert.ok(entry, 'The source CardMedia runtime must be available.');
writeFileSync(
  runtimePath,
  entry.code.replace(
    /from (["'])(react(?:-dom)?(?:\/[^"']*)?|@base-ui\/react(?:\/[^"']*)?)\1/g,
    (_, quote, specifier) => `from ${quote}${import.meta.resolve(specifier)}${quote}`,
  ),
);
after(() => rmSync(temporaryDirectory, { recursive: true, force: true }));

const {
  CardMedia,
  cardMediaClasses,
  cardMediaTokens,
  CardActionArea,
  cardActionAreaClasses,
  registerSlotComponent,
  renderSlotElement,
} = await import(pathToFileURL(runtimePath));
const render = (props = {}) => renderToStaticMarkup(createElement(CardMedia, { alt: 'An alpine lake', ...props }));
const classesOf = (html) => html.match(/class="([^"]*)"/)?.[1].split(/\s+/) ?? [];

function nativeRoot(props) {
  let element = CardMedia(props);

  while (typeof element.type === 'function') {
    element = element.type(element.props);
  }

  return element;
}

test('CM-S01/03 default CardMedia remains one passive image with explicit descriptive or empty alt', () => {
  const html = render();

  assert.match(html, /^<img\b/);
  assert.equal((html.match(/<img\b/g) ?? []).length, 1);
  assert.match(html, /alt="An alpine lake"/);
  assert.match(html, /class="[^"]+"/);
  assert.ok(classesOf(html).includes(cardMediaClasses.root));
  assert.equal(classesOf(html).length, 2, 'Stable and private classes must share the actual image root.');
  assert.match(html, /data-md3-card-media=""/);
  assert.doesNotMatch(html, /<(?:div|span)\b|role=|tabindex=|ownerState=|slotProps=|slots=/);
  assert.match(render({ alt: '' }), /alt=""/);
  assert.doesNotMatch(
    render({ id: 'legacy-id', className: 'legacy-class', loading: 'lazy' }),
    /legacy-id|legacy-class|loading=/,
  );
});

test('CM-S02/04/05 native root props preserve styles and the marker while own alt and explicit sources take precedence', () => {
  const states = [];
  const html = render({
    src: '/own-lake.jpg',
    srcSet: '/own-lake@2x.jpg 2x',
    slotProps: {
      root: (state) => {
        states.push(state);

        return {
          'id': 'lake-media',
          'dir': 'rtl',
          'className': 'consumer-media',
          'style': { objectFit: 'contain', objectPosition: 'top' },
          'width': 400,
          'height': 200,
          'loading': 'lazy',
          'sizes': '400px',
          'src': '/slot-lake.jpg',
          'srcSet': '/slot-lake@2x.jpg 2x',
          'alt': 'Incorrect alternate text',
          'data-md3-card-media': 'incorrect',
          'data-owner-source': state.src,
        };
      },
    },
  });

  assert.deepEqual(states, [{ alt: 'An alpine lake', src: '/own-lake.jpg', srcSet: '/own-lake@2x.jpg 2x' }]);
  assert.match(html, /<img[^>]*id="lake-media"/);
  assert.match(html, /class="[^"]*consumer-media[^"]*"/);
  assert.ok(classesOf(html).includes(cardMediaClasses.root));
  assert.notEqual(html.match(/class="([^"]*)"/)?.[1], 'consumer-media');
  assert.match(html, /style="object-fit:contain;object-position:top"/);
  assert.match(html, /dir="rtl"/);
  assert.match(html, /width="400"/);
  assert.match(html, /height="200"/);
  assert.match(html, /loading="lazy"/);
  assert.match(html, /sizes="400px"/);
  assert.match(html, /src="\/own-lake.jpg"/);
  assert.match(html, /srcSet="\/own-lake@2x.jpg 2x"/);
  assert.match(html, /alt="An alpine lake"/);
  assert.match(html, /data-md3-card-media=""/);
  assert.match(html, /data-owner-source="\/own-lake.jpg"/);
  assert.doesNotMatch(html, /slot-lake|Incorrect|incorrect|ownerState=|slotProps=|slots=/);
});

test('CM-S05 source configuration callbacks resolve once and native slot sources remain available when own sources are absent', () => {
  const states = [];
  const html = render({
    alt: '',
    slotProps: {
      root: (state) => {
        states.push(state);

        return { src: '/native-lake.jpg', srcSet: '/native-lake@2x.jpg 2x', loading: 'lazy' };
      },
    },
  });

  assert.deepEqual(states, [{ alt: '', src: undefined, srcSet: undefined }]);
  assert.match(html, /src="\/native-lake.jpg"/);
  assert.match(html, /srcSet="\/native-lake@2x.jpg 2x"/);
  assert.match(html, /alt=""/);
});

test('CM-S06 forwarding image roots receive native events and React 19 callback-ref cleanup', () => {
  const calls = [];
  const cleanups = [];
  const ref = (node) => {
    calls.push(node);

    return () => cleanups.push(node);
  };
  const root = nativeRoot({
    alt: 'An alpine lake',
    slots: { root: (props) => createElement('img', { ...props, 'data-forwarded': '' }) },
    slotProps: { root: { ref, onLoad: (event) => calls.push(event), decoding: 'async' } },
  });
  const node = { nodeType: 1 };
  const event = new Event('load');
  const cleanup = root.props.ref(node);

  root.props.onLoad(event);
  cleanup();
  assert.equal(root.type, 'img');
  assert.equal(root.props.ref, ref);
  assert.equal(root.props.alt, 'An alpine lake');
  assert.equal(root.props.decoding, 'async');
  assert.ok(root.props.className.split(/\s+/).includes(cardMediaClasses.root));
  assert.deepEqual(calls, [node, event]);
  assert.deepEqual(cleanups, [node]);
});

test('CM-S07 registered image roots and native CardMedia composition preserve native targets, handlers and both refs', () => {
  function OwnImage({ slotProps }) {
    return createElement('img', { ...slotProps.root, 'data-own-image': '' });
  }

  registerSlotComponent(OwnImage);

  const custom = render({
    slots: { root: OwnImage },
    slotProps: { root: { id: 'custom-media', loading: 'lazy' } },
  });

  assert.match(custom, /^<img\b/);
  assert.match(custom, /id="custom-media"/);
  assert.match(custom, /data-own-image=""/);
  assert.match(custom, /data-md3-card-media=""/);
  assert.match(custom, /alt="An alpine lake"/);
  assert.match(custom, /loading="lazy"/);
  assert.equal((custom.match(/<img\b/g) ?? []).length, 1);
  assert.ok(classesOf(custom).includes(cardMediaClasses.root));

  const calls = [];
  const cleanups = [];
  const composed = renderSlotElement(
    createElement(CardMedia, {
      alt: 'Composed image',
      slotProps: {
        root: (state) => ({
          'className': 'consumer-class',
          'data-owner-alt': state.alt,
          'ref': () => () => cleanups.push('consumer'),
          'onLoad': () => calls.push('consumer'),
        }),
      },
    }),
    {
      id: 'composed-image',
      className: 'primitive-class',
      ref: () => () => cleanups.push('primitive'),
      onLoad: () => calls.push('primitive'),
    },
  );
  const root = nativeRoot(composed.props);
  const cleanup = root.props.ref({ nodeType: 1 });

  root.props.onLoad(new Event('load'));
  cleanup();
  assert.equal(root.type, 'img');
  assert.equal(root.props.id, 'composed-image');
  assert.equal(root.props.alt, 'Composed image');
  assert.equal(root.props['data-owner-alt'], 'Composed image');
  assert.match(root.props.className, /consumer-class/);
  assert.match(root.props.className, /primitive-class/);
  assert.ok(root.props.className.split(/\s+/).includes(cardMediaClasses.root));
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
});

test('CM-CSS-03/06 token styles stay on native roots and ancestor tokens are never copied or defaulted inline', () => {
  const nested = renderToStaticMarkup(
    createElement(
      'section',
      { style: { [cardMediaTokens.width]: '75%', [cardMediaTokens.objectFit]: 'contain' } },
      createElement(CardMedia, { alt: '' }),
      createElement(CardMedia, {
        alt: 'Local crop',
        slotProps: {
          root: {
            className: 'local-image',
            style: { [cardMediaTokens.maxWidth]: '18rem', objectFit: 'scale-down', objectPosition: 'top' },
          },
        },
      }),
    ),
  );

  assert.equal((nested.match(/--md-comp-card-media-width:/g) ?? []).length, 1);
  assert.equal((nested.match(/--md-comp-card-media-object-fit:/g) ?? []).length, 1);
  assert.equal((nested.match(/--md-comp-card-media-max-width:/g) ?? []).length, 1);
  assert.match(nested, /<img class="[^"]*md3e-CardMedia-root[^"]*" alt="" data-md3-card-media=""\/>/);
  assert.match(nested, /--md-comp-card-media-max-width:18rem;object-fit:scale-down;object-position:top/);
  assert.doesNotMatch(render(), /style=|--md-comp-card-media-/);
});

test('CM-CSS-04/06 disabled button and link primary areas retain one selectable native media root', () => {
  function ImageRoot(props) {
    return createElement('img', { ...props, 'data-forwarded-image': '' });
  }

  for (const href of [undefined, '/unavailable']) {
    for (const root of [undefined, ImageRoot]) {
      const html = renderToStaticMarkup(
        createElement(
          CardActionArea,
          { disabled: true, disableRipple: true, ...(href === undefined ? {} : { href }) },
          createElement(CardMedia, {
            alt: '',
            ...(root === undefined ? {} : { slots: { root } }),
            slotProps: { root: { className: 'action-image' } },
          }),
        ),
      );
      const image = html.match(/<img\b[^>]*>/)?.[0];

      assert.ok(image, 'The action must still contain a native image.');
      assert.ok(classesOf(image).includes(cardMediaClasses.root));
      assert.ok(classesOf(image).includes('action-image'));
      assert.equal(classesOf(image).length, 3);
      assert.equal((html.match(/<img\b/g) ?? []).length, 1);
      assert.match(image, /data-md3-card-media=""/);
      assert.match(html, new RegExp(cardActionAreaClasses.root));

      if (href === undefined) {
        assert.match(html, /^<button\b[^>]*disabled=""/);
      } else {
        assert.match(html, /^<a\b[^>]*aria-disabled="true"/);
        assert.doesNotMatch(html, /href=|role="button"/);
      }
    }
  }
});
