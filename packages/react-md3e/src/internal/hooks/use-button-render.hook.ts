'use client';

import { createElement } from 'react';
import type { ElementType, Ref } from 'react';
import { mergeSlotRefs } from '../slots/merge-slot-refs';
import { renderSlotElement } from '../slots/render-slot-element';
import { useNativeButton } from './use-native-button.hook';

/** Keep the consumer ref attached independently of the primitive's host detection. */
export function useButtonRender(root: ElementType | undefined, ref: Ref<HTMLElement> | undefined) {
  const { nativeButton, buttonRef } = useNativeButton(root);

  if (!root) {
    return { nativeButton, ref };
  }

  const element = createElement(root);

  return {
    nativeButton,
    ref: undefined,
    render: (props: { ref?: Ref<HTMLElement> | undefined }) =>
      renderSlotElement(element, { ...props, ref: mergeSlotRefs(ref, buttonRef(props.ref)) }),
  };
}
