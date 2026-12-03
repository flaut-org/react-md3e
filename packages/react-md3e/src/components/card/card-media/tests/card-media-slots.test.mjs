import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { CardMedia } from '@flaut-travel/react-md3e/card';

const { registerSlotComponent, renderSlotElement } = await import(
  new URL('../../../../../dist/node/internal/slots/render-slot-element.js', import.meta.url)
);
const render = (props = {}) => renderToStaticMarkup(createElement(CardMedia, { alt: 'An alpine lake', ...props }));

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
  assert.deepEqual(calls, ['consumer', 'primitive']);
  assert.deepEqual(cleanups, ['consumer', 'primitive']);
});
