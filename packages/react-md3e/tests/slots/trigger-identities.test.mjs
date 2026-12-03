import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  Button,
  Menu,
  Popover,
  Tooltip,
  Collapsible,
  BottomSheet,
  SideSheet,
  NavigationDrawer,
} from '@flaut-travel/react-md3e';

const parents = [
  ['Menu', (trigger, decorations) => createElement(Menu, { trigger, slotProps: { trigger: decorations } })],
  [
    'Popover',
    (trigger, decorations) =>
      createElement(Popover, { trigger, slotProps: { paper: { 'aria-label': 'Details' }, trigger: decorations } }),
  ],
  [
    'Tooltip',
    (trigger, decorations) =>
      createElement(Tooltip, { title: 'Details', slotProps: { trigger: decorations } }, trigger),
  ],
  [
    'Collapsible',
    (trigger, decorations) => createElement(Collapsible, { trigger, slotProps: { trigger: decorations } }, 'Details'),
  ],
  [
    'BottomSheet',
    (trigger, decorations) =>
      createElement(BottomSheet, { trigger, slotProps: { paper: { 'aria-label': 'Details' }, trigger: decorations } }),
  ],
  [
    'SideSheet',
    (trigger, decorations) =>
      createElement(SideSheet, { trigger, slotProps: { paper: { 'aria-label': 'Details' }, trigger: decorations } }),
  ],
  [
    'NavigationDrawer',
    (trigger, decorations) =>
      createElement(NavigationDrawer, {
        variant: 'modal',
        trigger,
        slotProps: { root: { 'aria-label': 'Navigation' }, trigger: decorations },
      }),
  ],
];

for (const [name, parent] of parents) {
  test(`TIS-001 ${name} preserves static nested trigger IDs and registers explicit parent overrides`, () => {
    for (const native of [false, true]) {
      const trigger = native
        ? createElement('button', { id: 'consumer-trigger' }, 'Open')
        : createElement(Button, { slotProps: { root: { id: 'consumer-trigger' } } }, 'Open');
      const ordinary = renderToStaticMarkup(parent(trigger, undefined));

      assert.equal(
        (ordinary.match(/\sid="consumer-trigger"/g) ?? []).length,
        1,
        `${name}: native=${native}: ${ordinary}`,
      );

      const overridden = renderToStaticMarkup(parent(trigger, { id: 'parent-trigger' }));

      assert.equal(
        (overridden.match(/\sid="parent-trigger"/g) ?? []).length,
        1,
        `${name}: native=${native}: ${overridden}`,
      );
      assert.doesNotMatch(overridden, /\sid="consumer-trigger"/);
    }
  });
}
