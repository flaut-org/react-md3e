'use client';

import { useState } from 'react';
import type { ReactNode } from 'react';
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../../internal/slots/slots.types';
import { accordionClasses } from '../accordion.classes';
import { accordionRegion, accordionTransition } from '../accordion.styles';
import type { AccordionOwnerState, AccordionProps } from '../accordion.types';

interface AccordionPanelProps {
  readonly classes: AccordionProps['classes'];
  readonly slots: Pick<NonNullable<AccordionProps['slots']>, 'transition' | 'region'> | undefined;
  readonly slotProps: Pick<NonNullable<AccordionProps['slotProps']>, 'transition'> | undefined;
  readonly children: ReactNode;
  readonly ownerState: AccordionOwnerState;
  readonly regionProps: SlotProps<'div'> | undefined;
  readonly regionId: string;
  readonly summaryId: string;
}

export function AccordionPanel({
  children,
  ownerState,
  classes,
  slots,
  slotProps,
  regionProps,
  regionId,
  summaryId,
}: AccordionPanelProps) {
  const {
    unmountOnExit = false,
    mountOnEnter = false,
    ...transitionProps
  } = resolveSlotProps(slotProps?.transition, ownerState) ?? {};
  const [entered, setEntered] = useState(ownerState.expanded);

  if (ownerState.expanded && !entered) {
    setEntered(true);
  }

  return (
    <BaseCollapsible.Panel
      keepMounted={!unmountOnExit && (!mountOnEnter || entered)}
      className={`${accordionTransition} ${accordionClasses.transition} ${classes?.transition ?? ''}`}
      style={transitionProps.style}
      render={(attributes) =>
        createSlotElement(
          slots?.transition ?? 'div',
          {
            ...mergeSlotProps<'div'>(attributes, transitionProps),
            ref: mergeSlotRefs(attributes.ref, transitionProps.ref),
            hidden: attributes.hidden,
            style: attributes.style,
          },
          createSlotElement(
            slots?.region ?? 'div',
            {
              ...mergeSlotProps<'div'>(
                {
                  'className': `${accordionRegion} ${accordionClasses.region} ${classes?.region ?? ''}`,
                  'role': 'region',
                  'aria-labelledby': regionProps?.['aria-label'] === undefined ? summaryId : undefined,
                },
                regionProps,
              ),
              id: regionId,
            },
            children,
          ),
        )
      }
    />
  );
}
