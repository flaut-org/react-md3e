import assert from 'node:assert/strict';
import { test } from 'node:test';
import { execFileSync } from 'node:child_process';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Accordion, AccordionSummary, AccordionDetails, AccordionActions } from '@flaut-travel/react-md3e/accordion';

function panel(props = {}) {
  return createElement(
    Accordion,
    props,
    createElement(AccordionSummary, { 'id': 'summary', 'aria-controls': 'content' }, 'Panel title'),
    createElement(AccordionDetails, null, 'Body'),
    createElement(AccordionActions, null, 'Actions'),
  );
}

test('AccordionSummary rejects rendering outside an Accordion', () => {
  assert.throws(
    () => renderToStaticMarkup(createElement(AccordionSummary, null, 'Panel title')),
    /AccordionSummary must be rendered inside Accordion/,
  );
});

test('Accordion server markup preserves heading and MUI-provided panel relationships while closed', () => {
  const html = renderToStaticMarkup(panel());

  assert.match(html, /<h3[^>]*><button[^>]*id="summary"/);
  assert.match(html, /aria-controls="content"/);
  assert.match(html, /aria-expanded="false"/);
  assert.match(html, /hidden=""/);
  assert.match(html, /role="region"[^>]*aria-labelledby="summary"[^>]*id="content"/);
  assert.match(html, /md3e-AccordionDetails-root/);
  assert.match(html, /Body/);
});

test('Accordion supports default expansion and explicit content unmounting in server output', () => {
  const expanded = renderToStaticMarkup(panel({ defaultExpanded: true }));
  const unmounted = renderToStaticMarkup(panel({ slotProps: { transition: { unmountOnExit: true } } }));

  assert.match(expanded, /aria-expanded="true"/);
  assert.doesNotMatch(expanded, /hidden=""/);
  assert.doesNotMatch(unmounted, /Body|role="region"/);
});

test('Accordion resolves owner-state slot identities once and preserves native customization', () => {
  let calls = 0;
  const html = renderToStaticMarkup(
    createElement(
      Accordion,
      { component: 'section', slotProps: { heading: { component: 'h2' } } },
      createElement(
        AccordionSummary,
        {
          slotProps: {
            root: ({ expanded }) => {
              calls += 1;

              return { 'id': 'callback-summary', 'aria-controls': 'callback-region', 'data-expanded': expanded };
            },
          },
        },
        'Callback',
      ),
      createElement(AccordionDetails, { className: 'native' }, 'Callback body'),
    ),
  );

  assert.equal(calls, 1);
  assert.match(html, /^<section/);
  assert.match(html, /<h2/);
  assert.match(html, /id="callback-summary"/);
  assert.match(html, /aria-labelledby="callback-summary"/);
  assert.match(html, /id="callback-region"/);
  assert.match(html, /native/);
});

test('passive Accordion parts remain importable in the native react-server graph', () => {
  execFileSync(process.execPath, [
    '--conditions=react-server',
    '--input-type=module',
    '--eval',
    "await import('@flaut-travel/react-md3e/accordion-details'); await import('@flaut-travel/react-md3e/accordion-actions');",
  ]);
});
