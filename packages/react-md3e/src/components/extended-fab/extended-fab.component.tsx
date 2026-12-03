import type { ReactElement } from 'react';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { FabButton } from '../fab-button/fab-button.component';
import { extendedFab } from './extended-fab.styles';
import type { ExtendedFabProps, ExtendedFabLinkProps, ExtendedFabOwnerState } from './extended-fab.types';

export function ExtendedFab(props: ExtendedFabLinkProps): ReactElement;
export function ExtendedFab(props: ExtendedFabProps): ReactElement;

export function ExtendedFab({
  size = 'small',
  color = 'primaryContainer',
  lowered = false,
  disabled = false,
  disableRipple = false,
  extended = true,
  startIcon,
  children,
  href,
  slots,
  slotProps,
}: ExtendedFabProps | ExtendedFabLinkProps) {
  const ownerState: ExtendedFabOwnerState = {
    children,
    startIcon,
    size,
    color,
    lowered,
    disabled,
    disableRipple,
    extended,
    href,
  };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);
  const iconProps = startIcon == null ? undefined : resolveSlotProps(slotProps?.icon, ownerState);
  const labelProps = resolveSlotProps(slotProps?.label, ownerState);
  const label = rootProps?.['aria-label'] ?? (typeof children === 'string' ? children : undefined);

  if (!extended && (startIcon == null || (!label?.trim() && !rootProps?.['aria-labelledby']?.trim()))) {
    throw new TypeError(
      'A collapsed ExtendedFab needs an icon and an accessible name in slotProps.root or text children.',
    );
  }

  const Label = slots?.label ?? 'span';

  return (
    <FabButton
      size={size === 'small' ? 'regular' : size}
      color={color}
      lowered={lowered}
      disabled={disabled}
      disableRipple={disableRipple}
      {...(href === undefined ? {} : { href })}
      startIcon={startIcon}
      extended={extended}
      rootComponent={slots?.root}
      rootProps={{
        ...rootProps,
        'aria-label': rootProps?.['aria-labelledby'] ? rootProps['aria-label'] : label,
        'className': [extendedFab, rootProps?.className].filter(Boolean).join(' '),
        'data-md3-extended-fab': '',
      }}
      iconComponent={slots?.icon}
      iconProps={iconProps}
    >
      {createSlotElement(
        Label,
        {
          ...labelProps,
          'data-md3-extended-fab-label': '',
          'aria-hidden': !extended || undefined,
          ...(labelProps?.tabIndex === undefined && Label === 'span' ? {} : { tabIndex: -1 }),
        },
        children,
      )}
    </FabButton>
  );
}

registerSlotComponent(ExtendedFab);
