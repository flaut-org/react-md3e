'use client';

import type { ElementType, MouseEvent } from 'react';
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { useRipple } from '../../../internal/hooks/use-ripple.hook';
import { rippleSurface } from '../../../internal/ripple/ripple.styles';
import { useAccordionContext } from '../contexts/accordion.context';
import { accordionSummaryClasses } from './accordion-summary.classes';
import { accordionSummaryRoot, accordionSummaryContent, accordionSummaryIcon } from './accordion-summary.styles';
import type { AccordionSummaryOwnerState, AccordionSummaryProps } from './accordion-summary.types';

export function AccordionSummary<C extends ElementType = 'button'>({
  component,
  children,
  disabled = false,
  expandIcon,
  disableRipple = false,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: AccordionSummaryProps<C>) {
  const context = useAccordionContext();
  const ownerState: AccordionSummaryOwnerState = {
    expanded: context.expanded,
    disabled: context.disabled || disabled,
    disableGutters: context.disableGutters,
  };
  const rootSlot =
    slotProps?.root === context.summarySlotSource
      ? context.summarySlotProps
      : resolveSlotProps(slotProps?.root, ownerState);
  const unavailable = ownerState.disabled || rootSlot?.disabled === true;
  const { ref: rippleRef, handlers } = useRipple(unavailable || disableRipple);
  const rootProps = mergeSlotProps<'button'>(mergeSlotProps<'button'>(handlers, nativeProps), rootSlot);
  const rootComponent = slots?.root ?? component ?? 'button';
  const expandedClass = context.expanded && accordionSummaryClasses.expanded;
  const expandedOverride = context.expanded && classes?.expanded;
  const className = [
    accordionSummaryRoot,
    accordionSummaryClasses.root,
    classes?.root,
    expandedClass,
    expandedOverride,
    unavailable && accordionSummaryClasses.disabled,
    unavailable && classes?.disabled,
    !context.disableGutters && accordionSummaryClasses.gutters,
    !context.disableGutters && classes?.gutters,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <BaseCollapsible.Trigger
      disabled={unavailable}
      nativeButton={typeof rootComponent !== 'string' || rootComponent === 'button'}
      render={(attributes) =>
        createSlotElement(
          rootComponent,
          {
            ...mergeSlotProps<'button'>(attributes, {
              ...rootProps,
              className: [className, rootProps.className].filter(Boolean).join(' '),
            }),
            'ref': mergeSlotRefs(attributes.ref, mergeSlotRefs(nativeProps.ref, rootSlot?.ref)),
            'id': context.summaryId,
            'aria-controls': context.regionId,
            'aria-expanded': context.expanded,
            'type': rootProps.type ?? 'button',
            'disabled': unavailable,
            'onClick': (event: MouseEvent<HTMLButtonElement>) => {
              rootProps.onClick?.(event);

              if (!unavailable && !event.defaultPrevented) {
                context.onChange?.(event, !context.expanded);

                if (!event.defaultPrevented) {
                  attributes.onClick?.(event);
                }
              }
            },
          },
          <span ref={rippleRef} className={rippleSurface} aria-hidden="true" />,
          createSlotElement(
            slots?.content ?? 'span',
            mergeSlotProps<'span'>(
              { className: `${accordionSummaryContent} ${accordionSummaryClasses.content} ${classes?.content ?? ''}` },
              resolveSlotProps(slotProps?.content, ownerState),
            ),
            children,
          ),
          expandIcon != null &&
            createSlotElement(
              slots?.expandIconWrapper ?? 'span',
              {
                ...mergeSlotProps<'span'>(
                  {
                    className: [
                      accordionSummaryIcon,
                      accordionSummaryClasses.expandIconWrapper,
                      classes?.expandIconWrapper,
                      expandedClass,
                      expandedOverride,
                    ]
                      .filter(Boolean)
                      .join(' '),
                  },
                  resolveSlotProps(slotProps?.expandIconWrapper, ownerState),
                ),
                'aria-hidden': true,
              },
              expandIcon,
            ),
        )
      }
    />
  );
}

registerSlotComponent(AccordionSummary);
