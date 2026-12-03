'use client';

import { createElement } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { renderSlotElement } from '../../../internal/slots/render-slot-element';
import { Button } from '../../button/button.component';
import type { ButtonProps } from '../../button/button.types';

interface SplitButtonMenuTriggerProps extends ComponentPropsWithRef<'button'> {
  readonly buttonProps: ButtonProps;
}

/** Native render adapter also works when its element crosses a React Server Component boundary. */
export function SplitButtonMenuTrigger({ buttonProps, children, ...nativeProps }: SplitButtonMenuTriggerProps) {
  return renderSlotElement(createElement(Button, buttonProps, children), nativeProps);
}
