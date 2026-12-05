'use client';

import { useContext } from 'react';
import type { ReactNode } from 'react';
import { Toggle } from '@base-ui/react/toggle';
import { useRipple } from '../../../internal/hooks/use-ripple.hook';
import { rippleSurface } from '../../../internal/ripple/ripple.styles';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../../internal/slots/slots.types';
import { SegmentedButtonContext } from '../contexts/segmented-button.context';
import {
  buttonSegmentRoot,
  buttonSegmentContainer,
  buttonSegmentContent,
  buttonSegmentIcon,
  buttonSegmentIconSlot,
  buttonSegmentSelectedIcon,
  buttonSegmentUnselectedIcon,
  buttonSegmentLabel,
} from '../segmented-button.styles';
import type { ButtonSegmentOwnerState, ButtonSegmentProps } from '../segmented-button.types';
import { buttonSegmentClasses } from './button-segment.classes';

type SpanSlot = 'container' | 'ripple' | 'content' | 'iconContainer' | 'selectedIcon' | 'icon' | 'label';

export function ButtonSegment({
  value,
  icon,
  disabled = false,
  disableRipple = false,
  children,
  slots,
  slotProps,
}: ButtonSegmentProps) {
  const group = useContext(SegmentedButtonContext);
  const unavailable = disabled || Boolean(group?.disabled);
  const { ref: rippleRef, handlers } = useRipple(unavailable || Boolean(group?.readOnly) || disableRipple);
  const iconOnly = children == null;
  const leadingIcon = icon != null && !iconOnly;

  if (!group) {
    throw new TypeError('ButtonSegment must be inside SegmentedButton.');
  }

  if (!value.trim()) {
    throw new TypeError('ButtonSegment requires a non-empty, stable value.');
  }

  return (
    <Toggle
      {...handlers}
      value={value}
      disabled={unavailable}
      onPressedChange={(_pressed, details) => {
        if (details.event.defaultPrevented) {
          details.cancel();
        }
      }}
      render={(nativeProps, state) => {
        const ownerState: ButtonSegmentOwnerState = {
          value,
          children,
          icon,
          selected: state.pressed,
          disabled: state.disabled,
          disableRipple,
          readOnly: group.readOnly,
          selectionMode: group.multiple ? 'multiple' : 'single',
          hideSelectionIndicator: group.hideSelectionIndicator,
          selectedIcon: group.selectedIcon,
          iconOnly,
          leadingIcon,
          name: group.name,
          form: group.form,
        };
        const root = resolveSlotProps(slotProps?.root, ownerState);
        const rootClassName = [
          buttonSegmentRoot,
          buttonSegmentClasses.root,
          state.pressed && buttonSegmentClasses.selected,
          state.disabled && buttonSegmentClasses.disabled,
          group.readOnly && buttonSegmentClasses.readOnly,
          iconOnly && buttonSegmentClasses.iconOnly,
          leadingIcon && buttonSegmentClasses.leadingIcon,
          group.hideSelectionIndicator && buttonSegmentClasses.hideSelectionIndicator,
        ]
          .filter(Boolean)
          .join(' ');
        const rootProps = mergeSlotProps<'button'>(
          mergeSlotProps<'button'>({ className: rootClassName }, nativeProps),
          root,
        );

        if (iconOnly && !rootProps['aria-label']?.trim() && !rootProps['aria-labelledby']?.trim()) {
          throw new TypeError('An icon-only ButtonSegment requires a non-empty aria-label or aria-labelledby.');
        }

        const renderSpan = (
          name: SpanSlot,
          defaults: SlotProps<'span'>,
          owned: SlotProps<'span'>,
          ...content: ReactNode[]
        ) => {
          const external = resolveSlotProps(slotProps?.[name], ownerState);

          return createSlotElement(
            slots?.[name] ?? 'span',
            {
              ...mergeSlotProps<'span'>(
                mergeSlotProps<'span'>({ className: buttonSegmentClasses[name] }, defaults),
                external,
              ),
              ...owned,
              children: undefined,
              dangerouslySetInnerHTML: undefined,
              ...(external?.tabIndex !== undefined ? { tabIndex: -1 } : {}),
              ref: mergeSlotRefs(defaults.ref, external?.ref),
            },
            ...content,
          );
        };
        const iconContainer =
          (!group.hideSelectionIndicator || leadingIcon) &&
          renderSpan(
            'iconContainer',
            { className: buttonSegmentIconSlot },
            { 'aria-hidden': true },
            !group.hideSelectionIndicator &&
              renderSpan(
                'selectedIcon',
                { className: buttonSegmentSelectedIcon },
                { 'data-md3-segment-check': '' },
                group.selectedIcon === undefined ? (
                  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m3 9 4 4 8-8" />
                  </svg>
                ) : (
                  group.selectedIcon
                ),
              ),
            leadingIcon &&
              renderSpan('icon', { className: buttonSegmentUnselectedIcon }, { 'data-md3-segment-icon': '' }, icon),
          );
        const visual = renderSpan(
          'container',
          { className: buttonSegmentContainer },
          { 'data-md3-segment-container': '' },
          renderSpan('ripple', { className: rippleSurface, ref: rippleRef }, { 'aria-hidden': true }),
          renderSpan(
            'content',
            { className: buttonSegmentContent },
            { 'data-md3-segment-content': '' },
            iconContainer,
            iconOnly
              ? renderSpan(
                  'icon',
                  { className: buttonSegmentIcon },
                  { 'aria-hidden': true, 'data-md3-segment-icon': '' },
                  icon,
                )
              : renderSpan('label', { className: buttonSegmentLabel }, {}, children),
          ),
        );
        let input: ReactNode;

        if (group.name !== undefined) {
          input = createSlotElement(slots?.input ?? 'input', {
            ...mergeSlotProps<'input'>(
              { className: buttonSegmentClasses.input },
              resolveSlotProps(slotProps?.input, ownerState),
            ),
            type: 'hidden',
            children: undefined,
            dangerouslySetInnerHTML: undefined,
            name: group.name,
            form: group.form,
            value,
            defaultValue: undefined,
            disabled: !state.pressed || state.disabled,
          });
        }

        return createSlotElement(
          slots?.root ?? 'button',
          {
            ...rootProps,
            'dangerouslySetInnerHTML': undefined,
            'ref': mergeSlotRefs(nativeProps.ref, root?.ref),
            'type': 'button',
            'value': undefined,
            'defaultValue': undefined,
            'name': undefined,
            'form': undefined,
            'disabled': state.disabled,
            'tabIndex': nativeProps.tabIndex,
            'role': group.multiple ? 'checkbox' : 'radio',
            'aria-pressed': undefined,
            'aria-checked': state.pressed,
            'aria-disabled': nativeProps['aria-disabled'],
            'aria-readonly': (group.multiple && group.readOnly) || undefined,
            'data-disabled': state.disabled ? '' : undefined,
            'data-pressed': state.pressed ? '' : undefined,
            'data-md3-button-segment': '',
            'data-with-icon': leadingIcon,
            'data-icon-only': iconOnly,
            'data-selection-indicator': !group.hideSelectionIndicator,
            'data-readonly': group.readOnly,
          },
          visual,
          input,
        );
      }}
    />
  );
}

registerSlotComponent(ButtonSegment);
