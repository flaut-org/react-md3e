import { createElement } from 'react';
import type { ReactNode } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { renderSlotElement } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { chipClasses } from './chip.classes';
import { chipRoot } from './chip.styles';
import type { ChipOwnerState, ChipProps } from './chip.types';

export function chipOwnerState(
  props: ChipProps,
  selected = props.selected ?? props.defaultSelected ?? false,
): ChipOwnerState {
  return {
    kind: props.kind,
    variant: props.variant ?? 'outlined',
    shape: props.shape ?? 'standard',
    selected,
    disabled: props.disabled ?? false,
    dragged: props.dragged ?? false,
    disableRipple: props.disableRipple ?? false,
    readOnly: props.readOnly ?? false,
    removable: !props.readOnly && (props.removable ?? Boolean(props.onDelete)),
  };
}

/** Shared static attributes; selection and deletion behavior belong to the interaction parts. */
export function chipRootProps(props: ChipProps, state = chipOwnerState(props)) {
  const { kind, label, icon, trailingIcon, avatar } = props;
  const { variant, shape, selected, disabled, dragged, readOnly, removable } = state;
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [
        chipRoot,
        chipClasses.root,
        kind === 'assist' && chipClasses.kindAssist,
        kind === 'filter' && chipClasses.kindFilter,
        kind === 'input' && chipClasses.kindInput,
        kind === 'suggestion' && chipClasses.kindSuggestion,
        chipClasses[variant],
        shape === 'expressive' ? chipClasses.shapeExpressive : chipClasses.shapeStandard,
        selected && chipClasses.selected,
        disabled && chipClasses.disabled,
        dragged && chipClasses.dragged,
        readOnly && chipClasses.readOnly,
        removable && chipClasses.removable,
        avatar != null && chipClasses.hasAvatar,
        (icon != null || avatar != null) && chipClasses.hasLeadingIcon,
        trailingIcon != null && chipClasses.hasTrailingIcon,
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(props.slotProps?.root, state),
  );
  const group = kind === 'input' || removable;

  return {
    ...rootProps,
    'data-md3-chip': '',
    'data-kind': kind,
    'data-variant': variant,
    'data-shape': shape,
    'data-selected': selected,
    'data-disabled': disabled,
    'data-dragged': dragged,
    'data-read-only': readOnly,
    'data-removable': removable && !readOnly,
    'data-avatar': avatar != null,
    'data-leading-icon': icon != null || avatar != null,
    'data-trailing-icon': trailingIcon != null,
    'role': group ? 'group' : rootProps.role,
    'aria-label': rootProps['aria-label'] ?? (group && typeof label === 'string' ? label : undefined),
    'aria-disabled': disabled || undefined,
  };
}

export function renderChipRoot(props: ChipProps, state: ChipOwnerState, children: ReactNode) {
  return renderSlotElement(createElement(props.slots?.root ?? 'div', undefined, children), chipRootProps(props, state));
}

export function validateChip(props: ChipProps) {
  if (!['assist', 'filter', 'input', 'suggestion'].includes(props.kind)) {
    throw new TypeError('Chip kind must be assist, filter, input or suggestion.');
  }

  if (props.variant !== undefined && !['outlined', 'elevated'].includes(props.variant)) {
    throw new TypeError('Chip variant must be outlined or elevated.');
  }

  if (props.kind === 'input' && props.variant === ('elevated' as string)) {
    throw new TypeError('MD3 input chips do not have an elevated variant.');
  }

  if (
    (props.kind === 'input' || props.kind === 'filter') &&
    ((props.type && props.type !== ('button' as string)) ||
      props.name !== undefined ||
      props.value !== undefined ||
      props.form !== undefined)
  ) {
    throw new TypeError(
      'Native form actions belong to assist and suggestion chips. Serialize input/filter values in application-owned fields.',
    );
  }

  if (props.shape !== undefined && !['standard', 'expressive'].includes(props.shape)) {
    throw new TypeError('Chip shape must be standard or expressive.');
  }

  if (props.kind === 'assist' || props.kind === 'suggestion') {
    if (
      props.selected !== undefined ||
      props.defaultSelected !== undefined ||
      props.onSelectedChange !== undefined ||
      props.shape === ('expressive' as string)
    ) {
      throw new TypeError('Selection and Expressive state shapes belong to filter and input chips.');
    }
  }

  if (
    (props.removable ?? Boolean(props.onDelete)) &&
    !props.readOnly &&
    !props.deleteLabel &&
    typeof props.label !== 'string'
  ) {
    throw new TypeError('Removable chips with a complex label require deleteLabel.');
  }
}
