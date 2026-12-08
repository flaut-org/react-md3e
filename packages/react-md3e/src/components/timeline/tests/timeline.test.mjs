import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as root from '@flaut-travel/react-md3e';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
  timelineClasses,
  timelineItemClasses,
  timelineDotClasses,
} from '@flaut-travel/react-md3e/timeline';

test('TL-001 native chronological composition retains source order and public identities', () => {
  for (const [fromRoot, fromSubpath] of [
    [root.Timeline, Timeline],
    [root.TimelineItem, TimelineItem],
    [root.TimelineSeparator, TimelineSeparator],
    [root.TimelineDot, TimelineDot],
    [root.TimelineConnector, TimelineConnector],
    [root.TimelineContent, TimelineContent],
    [root.TimelineOppositeContent, TimelineOppositeContent],
  ]) {
    assert.equal(fromRoot, fromSubpath);
  }

  const html = renderToStaticMarkup(
    createElement(
      Timeline,
      { 'aria-label': 'Events' },
      createElement(
        Fragment,
        undefined,
        createElement(
          TimelineItem,
          undefined,
          createElement(TimelineOppositeContent, undefined, '09:00'),
          createElement(TimelineSeparator, undefined, createElement(TimelineDot), createElement(TimelineConnector)),
          createElement(TimelineContent, undefined, 'Depart'),
        ),
        createElement(
          TimelineItem,
          undefined,
          createElement(TimelineSeparator, undefined, createElement(TimelineDot)),
          createElement(TimelineContent, undefined, 'Arrive'),
        ),
      ),
    ),
  );

  assert.match(html, /^<ul /);
  assert.match(html, /aria-label="Events"/);
  assert.match(html, /role="list"/);
  assert.equal((html.match(/<li /g) ?? []).length, 2);
  assert.ok(html.indexOf('09:00') < html.indexOf('Depart'));
  assert.ok(html.indexOf('Depart') < html.indexOf('Arrive'));
  assert.match(html, /aria-hidden="true"/);
  assert.doesNotMatch(html, /tabindex=|style=|slotProps=|classes=|position=/);
});

test('TL-001 root and item positions preserve the MUI values without client context', () => {
  for (const [position, key] of [
    ['right', 'positionRight'],
    ['left', 'positionLeft'],
    ['alternate', 'positionAlternate'],
    ['alternate-reverse', 'positionAlternateReverse'],
  ]) {
    const html = renderToStaticMarkup(
      createElement(
        Timeline,
        { position, classes: { [key]: 'custom-position' } },
        createElement(TimelineItem, { position }, 'Event'),
      ),
    );

    assert.ok(html.includes(timelineClasses[key]));
    assert.ok(html.includes(timelineItemClasses[key]));
    assert.ok(html.includes('custom-position'));
  }

  const defaultHtml = renderToStaticMarkup(
    createElement(Timeline, undefined, createElement(TimelineItem, undefined, 'Event')),
  );

  assert.ok(defaultHtml.includes(timelineClasses.positionRight));
  assert.ok(!defaultHtml.includes(timelineItemClasses.positionRight));
});

test('TL-004 dot defaults and all color/variant combinations retain native markup', () => {
  const defaults = renderToStaticMarkup(createElement(TimelineDot));

  assert.match(defaults, /^<span /);
  assert.ok(defaults.includes(timelineDotClasses.filledGrey));

  for (const color of ['grey', 'inherit', 'primary', 'secondary', 'error', 'info', 'success', 'warning']) {
    for (const variant of ['filled', 'outlined']) {
      const html = renderToStaticMarkup(
        createElement(TimelineDot, { color, variant, classes: { [variant]: 'consumer-variant' } }, '✓'),
      );

      assert.ok(html.includes(timelineDotClasses[variant]));
      assert.match(html, /consumer-variant/);
      assert.match(html, />✓<\/span>/);
      assert.doesNotMatch(html, /aria-hidden|tabindex=|color=|variant=/);
    }
  }
});

test('TL-007 native compatibility props and slot callbacks merge on the actual polymorphic root', () => {
  const states = [];
  const Replacement = (props) => createElement('ol', { ...props, 'data-custom-root': '' });
  const html = renderToStaticMarkup(
    createElement(
      Timeline,
      {
        'position': 'left',
        'component': 'div',
        'className': 'native-class',
        'style': { padding: 4, color: 'red' },
        'aria-label': 'Native name',
        'slots': { root: Replacement },
        'classes': { root: 'mapped-root' },
        'slotProps': {
          root: (state) => {
            states.push(state);

            return { 'className': 'slot-class', 'style': { padding: 8 }, 'aria-label': 'Slot name' };
          },
        },
      },
      createElement(TimelineItem, undefined, 'Event'),
    ),
  );

  assert.deepEqual(states, [{ position: 'left' }]);
  assert.match(html, /^<ol /);
  assert.match(html, /aria-label="Slot name"/);
  assert.match(html, /style="padding:8px;color:red"/);

  for (const className of ['md3e-Timeline-root', 'native-class', 'mapped-root', 'slot-class']) {
    assert.ok(html.includes(className));
  }
});

test('TL-007 content composes MD3 typography while keeping native and paragraph semantics', () => {
  for (const Content of [TimelineContent, TimelineOppositeContent]) {
    const html = renderToStaticMarkup(
      createElement(
        Content,
        {
          variant: 'bodyMedium',
          color: 'primary',
          align: 'center',
          noWrap: true,
          gutterBottom: true,
          paragraph: true,
        },
        'Event',
      ),
    );

    assert.match(html, /^<p /);
    assert.match(html, /md3e-Typography-bodyMedium/);
    assert.match(html, /md3e-Typography-colorPrimary/);
    assert.match(html, /md3e-Typography-alignCenter/);
    assert.match(html, /md3e-Typography-noWrap/);
    assert.match(html, /gutterBottom/);
    assert.match(html, /paragraph/);
    assert.doesNotMatch(html, /gutterBottom=|paragraph=|noWrap=/);

    const explicit = renderToStaticMarkup(createElement(Content, { paragraph: true, component: 'section' }, 'Event'));

    assert.match(explicit, /^<section /);
  }
});
