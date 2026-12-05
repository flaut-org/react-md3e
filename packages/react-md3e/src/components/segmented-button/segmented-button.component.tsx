'use client';

import { useEffect, useRef, useState } from 'react';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { useInheritedDirection } from '../../internal/hooks/use-inherited-direction.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { SegmentedButtonContext } from './contexts/segmented-button.context';
import { segmentedButtonClasses } from './segmented-button.classes';
import { segmentedButtonRoot } from './segmented-button.styles';
import type { SegmentedButtonOwnerState, SegmentedButtonProps } from './segmented-button.types';

const toValues = (value: string | readonly string[] | null | undefined): string[] =>
  typeof value === 'string' ? [value] : [...(value ?? [])];

/** Base UI owns roving focus and activation; Material's selection roles are applied by the adapter. */
export function SegmentedButton({
  disabled = false,
  readOnly = false,
  allowEmpty = false,
  fullWidth = false,
  hideSelectionIndicator = false,
  selectedIcon,
  name,
  form,
  children,
  slots,
  slotProps,
  ...props
}: SegmentedButtonProps) {
  const { selectionMode = 'single', value, defaultValue, onChange } = props;
  const [internalValue, setInternalValue] = useState(() => toValues(defaultValue));
  const formAnchor = useRef<HTMLInputElement>(null);
  const multiple = selectionMode === 'multiple';
  const selectedValues = value === undefined ? internalValue : toValues(value);
  const ownerState: SegmentedButtonOwnerState = {
    children,
    selectionMode,
    value: multiple ? selectedValues : (selectedValues[0] ?? null),
    defaultValue,
    onChange,
    disabled,
    readOnly,
    allowEmpty,
    fullWidth,
    hideSelectionIndicator,
    selectedIcon,
    name,
    form,
  };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: `${segmentedButtonRoot} ${segmentedButtonClasses.root}${fullWidth ? ` ${segmentedButtonClasses.fullWidth}` : ''}`,
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const { anchorRef, direction } = useInheritedDirection(rootProps.dir);
  const config = { disabled, readOnly, multiple, hideSelectionIndicator, selectedIcon, name, form };
  const attributes = {
    'data-md3-segmented-button': '',
    'data-full-width': fullWidth,
    'data-selection-mode': selectionMode,
  } as const;

  useEffect(() => {
    const owner = formAnchor.current?.form;
    const timers = new Set<ReturnType<typeof setTimeout>>();
    const reset = (event: Event) => {
      // A browser-dispatched event can flush microtasks between listeners. Wait for all vetoes.
      const timer = setTimeout(() => {
        timers.delete(timer);

        if (!event.defaultPrevented && value === undefined) {
          setInternalValue(toValues(defaultValue));
        }
      }, 0);

      timers.add(timer);
    };

    owner?.addEventListener('reset', reset);

    return () => {
      owner?.removeEventListener('reset', reset);

      for (const timer of timers) {
        clearTimeout(timer);
      }
    };
  }, [defaultValue, form, value]);

  if (!rootProps['aria-label']?.trim() && !rootProps['aria-labelledby']?.trim()) {
    throw new TypeError('SegmentedButton requires a non-empty aria-label or aria-labelledby.');
  }

  return (
    <DirectionProvider direction={direction === 'rtl' ? 'rtl' : 'ltr'}>
      <SegmentedButtonContext value={config}>
        <ToggleGroup
          {...rootProps}
          {...attributes}
          role={multiple ? 'group' : 'radiogroup'}
          aria-disabled={disabled || undefined}
          aria-readonly={!multiple && readOnly ? true : undefined}
          value={selectedValues}
          defaultValue={undefined}
          multiple={multiple}
          disabled={disabled}
          orientation="horizontal"
          render={(primitiveProps, state) =>
            createSlotElement(slots?.root ?? 'div', {
              ...primitiveProps,
              ...attributes,
              'role': multiple ? 'group' : 'radiogroup',
              'aria-disabled': state.disabled || undefined,
              'aria-readonly': !multiple && readOnly ? true : undefined,
              'aria-orientation': undefined,
              'aria-multiselectable': undefined,
              'data-disabled': state.disabled ? '' : undefined,
              'data-multiple': state.multiple ? '' : undefined,
              'data-orientation': state.orientation,
            })
          }
          onValueChange={(next, details) => {
            if (readOnly || (!multiple && !allowEmpty && next.length === 0)) {
              details.cancel();
            } else {
              const prevented = details.event.defaultPrevented;
              const cancelled =
                onChange &&
                (props.selectionMode === 'multiple'
                  ? props.onChange?.(details.event, next)
                  : props.onChange?.(details.event, next[0] ?? null));

              if (cancelled === false || (!prevented && details.event.defaultPrevented)) {
                details.cancel();
              } else if (value === undefined) {
                setInternalValue(next);
              }
            }
          }}
        >
          <span hidden ref={anchorRef} />
          {children}
          <input ref={formAnchor} type="hidden" form={form} disabled />
        </ToggleGroup>
      </SegmentedButtonContext>
    </DirectionProvider>
  );
}

registerSlotComponent(SegmentedButton);
