'use client';

import { ToggleGroup } from '@base-ui/react/toggle-group';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { useInheritedDirection } from '../../internal/hooks/use-inherited-direction.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { ButtonGroupContext } from './contexts/button-group.context';
import { buttonGroupClasses } from './button-group.classes';
import { buttonGroupRoot } from './button-group.styles';
import type { ButtonGroupOwnerState, ButtonGroupProps } from './button-group.types';

const values = (value: string | readonly string[] | null | undefined) =>
  typeof value === 'string' ? [value] : (value ?? []);

export function ButtonGroup({
  variant = 'connected',
  size = 'small',
  buttonVariant = 'tonal',
  disabled = false,
  allowEmpty = false,
  fullWidth = false,
  orientation = 'horizontal',
  children,
  slots,
  slotProps,
  ...props
}: ButtonGroupProps) {
  const { selectionMode = 'single', value, defaultValue, onChange } = props;
  const ownerState: ButtonGroupOwnerState = {
    children,
    variant,
    size,
    buttonVariant,
    disabled,
    allowEmpty,
    fullWidth,
    orientation,
    selectionMode,
    value,
    defaultValue,
    onChange,
  };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [
        buttonGroupRoot,
        buttonGroupClasses.root,
        buttonGroupClasses[variant],
        buttonGroupClasses[orientation],
        fullWidth && buttonGroupClasses.fullWidth,
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const { anchorRef, direction } = useInheritedDirection(rootProps.dir);
  const config = { size, variant: buttonVariant, disabled, selectionMode };
  const attributes = {
    'data-md3-button-group': '',
    'data-group-variant': variant,
    'data-orientation': orientation,
    'data-full-width': fullWidth,
  } as const;

  if (!rootProps['aria-label']?.trim() && !rootProps['aria-labelledby']?.trim()) {
    throw new TypeError('ButtonGroup requires an accessible name.');
  }

  return (
    <DirectionProvider direction={direction === 'rtl' ? 'rtl' : 'ltr'}>
      <span hidden ref={anchorRef} />
      <ButtonGroupContext value={config}>
        {selectionMode === 'none' ? (
          createSlotElement(slots?.root ?? 'div', { ...rootProps, ...attributes, role: 'group' }, children)
        ) : (
          <ToggleGroup
            {...rootProps}
            {...attributes}
            value={value === undefined ? undefined : values(value)}
            defaultValue={values(defaultValue)}
            multiple={selectionMode === 'multiple'}
            disabled={disabled}
            orientation={orientation}
            render={(primitiveProps, state) =>
              createSlotElement(slots?.root ?? 'div', {
                ...primitiveProps,
                ...attributes,
                'role': 'group',
                'data-disabled': state.disabled ? '' : undefined,
                'data-multiple': state.multiple ? '' : undefined,
                'data-orientation': state.orientation,
              })
            }
            onValueChange={(next, details) => {
              if (!allowEmpty && selectionMode === 'single' && next.length === 0) {
                details.cancel();
              } else {
                const prevented = details.event.defaultPrevented;
                let cancelled = false;

                if (onChange) {
                  if (props.selectionMode === 'multiple') {
                    cancelled = props.onChange?.(details.event, next) === false;
                  } else {
                    cancelled = props.onChange?.(details.event, next[0] ?? null) === false;
                  }
                }

                if (cancelled || (!prevented && details.event.defaultPrevented)) {
                  details.cancel();
                }
              }
            }}
          >
            {children}
          </ToggleGroup>
        )}
      </ButtonGroupContext>
    </DirectionProvider>
  );
}

registerSlotComponent(ButtonGroup);
