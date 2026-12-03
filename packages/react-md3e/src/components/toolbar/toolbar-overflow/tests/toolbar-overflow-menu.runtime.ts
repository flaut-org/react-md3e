import { createElement, Fragment } from 'react';
import { Menu as ActualMenu } from '../../../menu/menu.component';
import type { MenuProps } from '../../../menu/menu.types';

export const menuSnapshots: MenuProps[] = [];

let actual = true;

export function useActualMenu(value: boolean) {
  actual = value;
  menuSnapshots.length = 0;
}

/** Source-only native transport adapter; real primitive rendering remains the default. */
export function Menu(props: MenuProps) {
  menuSnapshots.push(props);

  return actual ? createElement(ActualMenu, props) : createElement(Fragment, null, props.trigger, props.children);
}
