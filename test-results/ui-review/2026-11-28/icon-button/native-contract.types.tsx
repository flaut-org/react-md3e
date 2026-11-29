import { createElement } from 'react';
import type { IconButtonProps } from '@flaut-travel/react-md3e/icon-button';

export const hiddenAccepted = {
  'aria-label': 'Hidden native icon action',
  hidden: true,
  children: createElement('svg'),
} satisfies IconButtonProps;

export const rejectedRender: IconButtonProps = {
  'aria-label': 'Rejected replacement',
  children: createElement('svg'),
  // @ts-expect-error IconButton intentionally has no polymorphic render prop.
  render: createElement('div'),
};

export const rejectedComponent: IconButtonProps = {
  'aria-label': 'Rejected replacement',
  children: createElement('svg'),
  // @ts-expect-error IconButton intentionally has no component replacement prop.
  component: 'div',
};
