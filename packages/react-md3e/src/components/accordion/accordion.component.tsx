'use client';

import { Children, Fragment, isValidElement, useId } from 'react';
import type { ElementType, ReactElement, ReactNode } from 'react';
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import { createSlotElement, registerSlotComponent, resolveSlotElement } from '../../internal/slots/render-slot-element';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { AccordionContext } from './contexts/accordion.context';
import { AccordionPanel } from './accordion-panel/accordion-panel.component';
import { accordionClasses } from './accordion.classes';
import { accordionHeading, accordionRoot } from './accordion.styles';
import type { AccordionOwnerState, AccordionProps } from './accordion.types';
import type { AccordionSummaryProps } from './accordion-summary/accordion-summary.types';

function collectAccordionParts(children: ReactNode): ReactNode[] {
  const parts: ReactNode[] = [];

  Children.forEach(children, (child) => {
    if (isValidElement<{ readonly children?: ReactNode }>(child) && child.type === Fragment) {
      parts.push(...collectAccordionParts(child.props.children));
    } else if (child != null && typeof child !== 'boolean') {
      parts.push(child);
    }
  });

  return parts;
}

export function Accordion<C extends ElementType = 'div'>({
  children,
  component,
  defaultExpanded = false,
  expanded,
  disabled = false,
  disableGutters = false,
  square = false,
  elevation = 1,
  variant = 'elevation',
  onChange,
  classes,
  slots,
  slotProps,
  ...nativeProps
}: AccordionProps<C>) {
  const generatedId = useId();
  const parts = collectAccordionParts(children);
  const summary = resolveSlotElement(parts[0] as ReactElement<AccordionSummaryProps>);
  const content = Children.toArray(parts.slice(1));

  return (
    <BaseCollapsible.Root
      open={expanded}
      defaultOpen={defaultExpanded}
      disabled={disabled}
      render={(attributes, state) => {
        const ownerState: AccordionOwnerState = {
          expanded: state.open,
          disabled: state.disabled,
          disableGutters,
          square,
        };
        const rootSlot = resolveSlotProps(slotProps?.root, ownerState);
        const rootProps = mergeSlotProps<ElementType>(nativeProps, rootSlot);
        const summarySlotProps = resolveSlotProps(summary.props.slotProps?.root, {
          expanded: state.open,
          disabled: state.disabled || summary.props.disabled === true,
          disableGutters,
        });
        const regionProps = resolveSlotProps(slotProps?.region, ownerState);
        const summaryId = summarySlotProps?.id ?? summary.props.id ?? `${generatedId}-summary`;
        const regionId =
          summarySlotProps?.['aria-controls'] ??
          summary.props['aria-controls'] ??
          regionProps?.id ??
          `${generatedId}-region`;
        const { component: headingComponent, ...headingProps } = resolveSlotProps(slotProps?.heading, ownerState) ?? {};
        const className = [
          accordionRoot,
          accordionClasses.root,
          classes?.root,
          state.open && accordionClasses.expanded,
          state.open && classes?.expanded,
          state.disabled && accordionClasses.disabled,
          state.disabled && classes?.disabled,
          !disableGutters && accordionClasses.gutters,
          !disableGutters && classes?.gutters,
          !square && accordionClasses.rounded,
          !square && classes?.rounded,
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <AccordionContext
            value={{
              ...ownerState,
              summaryId,
              regionId,
              summarySlotSource: summary.props.slotProps?.root,
              summarySlotProps,
              onChange,
            }}
          >
            {createSlotElement(
              slots?.root ?? component ?? 'div',
              {
                ...mergeSlotProps<ElementType>({ ...attributes, className }, rootProps),
                'ref': mergeSlotRefs(attributes.ref, mergeSlotRefs(nativeProps.ref, rootSlot?.ref)),
                'data-md3-accordion': '',
                'data-elevation': elevation,
                'data-variant': variant,
              },
              createSlotElement(
                slots?.heading ?? headingComponent ?? 'h3',
                mergeSlotProps<'h3'>(
                  { className: `${accordionHeading} ${accordionClasses.heading} ${classes?.heading ?? ''}` },
                  headingProps,
                ),
                summary,
              ),
              <AccordionPanel
                ownerState={ownerState}
                classes={classes}
                slots={slots}
                slotProps={slotProps}
                regionProps={regionProps}
                regionId={regionId}
                summaryId={summaryId}
              >
                {content}
              </AccordionPanel>,
            )}
          </AccordionContext>
        );
      }}
    />
  );
}

registerSlotComponent(Accordion);
