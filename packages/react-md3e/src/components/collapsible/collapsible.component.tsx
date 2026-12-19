'use client';

import { useId } from 'react';
import type { MouseEvent } from 'react';
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible';
import { useNativeButton } from '../../internal/hooks/use-native-button.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import {
  createSlotElement,
  getSlotElementId,
  registerSlotComponent,
  renderSlotElement,
  resolveSlotElement,
} from '../../internal/slots/render-slot-element';
import { collapsiblePanel, collapsibleContent } from './collapsible.styles';
import { collapsibleClasses } from './collapsible.classes';
import type { CollapsibleOwnerState, CollapsibleProps } from './collapsible.types';

// Non-native hosts still dispatch clicks, including to handlers on the supplied element.
function blockDisabledClick(event: MouseEvent<HTMLElement>) {
  event.preventDefault();
  event.stopPropagation();
}

function disclosureAttributes(state: {
  readonly open: boolean;
  readonly disabled: boolean;
  readonly transitionStatus?: 'idle' | 'starting' | 'ending' | undefined;
}) {
  return {
    'data-open': state.open ? '' : undefined,
    'data-closed': state.open ? undefined : '',
    'data-disabled': state.disabled ? '' : undefined,
    'data-starting-style': state.transitionStatus === 'starting' ? '' : undefined,
    'data-ending-style': state.transitionStatus === 'ending' ? '' : undefined,
  };
}

export function Collapsible({
  open,
  defaultOpen,
  onOpenChange,
  trigger: triggerProp,
  disabled = false,
  keepMounted = false,
  panelProps = {},
  children,
  slots = {},
  slotProps = {},
}: CollapsibleProps) {
  const generatedId = useId();
  const trigger = triggerProp && resolveSlotElement(triggerProp);
  const { nativeButton, buttonRef } = useNativeButton(trigger?.type);

  return (
    <BaseCollapsible.Root
      open={open}
      defaultOpen={defaultOpen}
      disabled={disabled}
      onOpenChange={(next, details) => {
        const prevented = details.event.defaultPrevented;

        if (onOpenChange?.(next, details.event) === false || (!prevented && details.event.defaultPrevented)) {
          details.cancel();
        }
      }}
      render={(rootAttributes, state) => {
        const ownerState: CollapsibleOwnerState = { open: state.open, disabled: state.disabled, keepMounted };
        const rootProps = resolveSlotProps(slotProps.root, ownerState);
        const triggerProps = trigger ? resolveSlotProps(slotProps.trigger, ownerState) : undefined;
        const triggerDisabled = state.disabled || triggerProps?.disabled;
        const wrapperSlotProps = resolveSlotProps(slotProps.wrapper, ownerState);
        const wrapperProps = mergeSlotProps<'div'>(panelProps, wrapperSlotProps);
        const wrapperRef = mergeSlotRefs(panelProps.ref, wrapperSlotProps?.ref);
        const triggerId = triggerProps?.id ?? getSlotElementId(trigger) ?? `${rootProps?.id ?? generatedId}-trigger`;
        const labelledBy =
          wrapperProps['aria-labelledby'] ??
          (wrapperProps['aria-label'] === undefined && trigger ? triggerId : undefined);

        return createSlotElement(
          slots.root ?? 'div',
          {
            ...mergeSlotProps<'div'>(
              {
                ...rootAttributes,
                className: [collapsibleClasses.root, rootAttributes.className].filter(Boolean).join(' '),
              },
              rootProps,
            ),
            ...disclosureAttributes(state),
            'ref': mergeSlotRefs(rootAttributes.ref, rootProps?.ref),
            'data-md3-collapsible': '',
          },
          <>
            {trigger && (
              <BaseCollapsible.Trigger
                id={triggerId}
                nativeButton={nativeButton}
                disabled={triggerDisabled}
                render={(attributes) =>
                  renderSlotElement(trigger, {
                    ...mergeSlotProps<'button'>(
                      {
                        ...attributes,
                        className: [collapsibleClasses.trigger, attributes.className].filter(Boolean).join(' '),
                      },
                      triggerProps,
                    ),
                    'ref': mergeSlotRefs(buttonRef(attributes.ref), triggerProps?.ref),
                    'id': triggerId,
                    // Composed controls such as Button still need their own disabled prop.
                    'disabled': nativeButton || typeof trigger.type !== 'string' ? triggerDisabled : undefined,
                    ...(!nativeButton && triggerDisabled
                      ? { 'aria-disabled': true, 'tabIndex': -1, 'onClickCapture': blockDisabledClick }
                      : {}),
                    'aria-expanded': state.open,
                    'aria-controls': state.open ? wrapperProps.id || attributes['aria-controls'] : undefined,
                    'data-panel-open': state.open ? '' : undefined,
                    'data-disabled': triggerDisabled ? '' : undefined,
                    'data-starting-style': state.transitionStatus === 'starting' ? '' : undefined,
                    'data-ending-style': state.transitionStatus === 'ending' ? '' : undefined,
                  })
                }
              />
            )}
            <BaseCollapsible.Panel
              id={wrapperProps.id}
              keepMounted={keepMounted}
              className={`${collapsibleClasses.wrapper} ${collapsiblePanel}`}
              style={wrapperProps.style}
              render={(attributes, panelState) =>
                createSlotElement(
                  slots.wrapper ?? 'div',
                  {
                    ...mergeSlotProps<'div'>(attributes, wrapperProps),
                    ...disclosureAttributes(panelState),
                    'ref': mergeSlotRefs(attributes.ref, wrapperRef),
                    'id': attributes.id,
                    'hidden': attributes.hidden,
                    // Retain Base UI's temporary initial-open animation suppression after user styles.
                    'style': attributes.style,
                    'role': wrapperProps.role ?? (trigger ? 'region' : undefined),
                    'aria-labelledby': labelledBy,
                    'data-md3-collapsible-panel': '',
                  },
                  createSlotElement(
                    slots.wrapperInner ?? 'div',
                    mergeSlotProps<'div'>(
                      { className: `${collapsibleClasses.wrapperInner} ${collapsibleContent}` },
                      resolveSlotProps(slotProps.wrapperInner, {
                        ...ownerState,
                        open: panelState.open,
                        disabled: panelState.disabled,
                      }),
                    ),
                    children,
                  ),
                )
              }
            />
          </>,
        );
      }}
    />
  );
}

registerSlotComponent(Collapsible);
