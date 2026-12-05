'use client';

import { Toolbar } from '@base-ui/react/toolbar';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { useInheritedDirection } from '../../../internal/hooks/use-inherited-direction.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { ChipSetContext } from '../contexts/chip-set.context';
import { chipSet } from '../chip.styles';
import type { ChipSetOwnerState, ChipSetProps } from '../chip.types';
import { chipSetClasses } from './chip-set.classes';

export function ChipSet({
  children,
  disabled = false,
  orientation = 'horizontal',
  loopFocus = true,
  slots,
  slotProps,
}: ChipSetProps) {
  const ownerState: ChipSetOwnerState = { disabled, orientation, loopFocus };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: `${chipSet} ${chipSetClasses.root}`,
      onKeyDown(event) {
        if (!event.defaultPrevented && (event.key === 'Home' || event.key === 'End')) {
          const controls = [
            ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
              '[data-md3-chip-action], [data-md3-chip-delete]',
            ),
          ].filter(
            (control) =>
              !control.disabled &&
              control.getAttribute('aria-disabled') !== 'true' &&
              control.closest('[data-md3-chip-set]') === event.currentTarget,
          );
          const target = event.key === 'Home' ? controls[0] : controls.at(-1);

          if (target) {
            event.preventDefault();
            target.focus();
          }
        }
      },
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const { anchorRef, direction } = useInheritedDirection(rootProps.dir);

  if (!rootProps['aria-label']?.trim() && !rootProps['aria-labelledby']?.trim()) {
    throw new TypeError('ChipSet requires a non-empty aria-label or aria-labelledby in slotProps.root.');
  }

  return (
    <DirectionProvider direction={direction === 'rtl' ? 'rtl' : 'ltr'}>
      <ChipSetContext value={{ disabled }}>
        <Toolbar.Root
          {...rootProps}
          disabled={disabled}
          orientation={orientation}
          loopFocus={loopFocus}
          role="toolbar"
          aria-orientation={orientation}
          aria-disabled={disabled || undefined}
          data-md3-chip-set=""
          render={(primitiveProps, state) =>
            createSlotElement(slots?.root ?? 'div', {
              ...primitiveProps,
              'role': 'toolbar',
              'aria-orientation': state.orientation,
              'aria-disabled': state.disabled || undefined,
              'data-disabled': state.disabled ? '' : undefined,
              'data-orientation': state.orientation,
              'data-md3-chip-set': '',
              'dangerouslySetInnerHTML': undefined,
            })
          }
        >
          <span hidden ref={anchorRef} />
          {children}
        </Toolbar.Root>
      </ChipSetContext>
    </DirectionProvider>
  );
}

registerSlotComponent(ChipSet);
