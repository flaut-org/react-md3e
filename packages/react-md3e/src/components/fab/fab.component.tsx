import type { ReactElement } from 'react';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { FabButton } from '../fab-button/fab-button.component';
import type { FabProps, FabLinkProps, FabOwnerState } from './fab.types';

export function Fab(props: FabLinkProps): ReactElement;
export function Fab(props: FabProps): ReactElement;

export function Fab({
  size = 'regular',
  color = 'primaryContainer',
  lowered = false,
  disabled = false,
  disableRipple = false,
  href,
  children,
  slots,
  slotProps,
}: FabProps | FabLinkProps) {
  const ownerState: FabOwnerState = { children, size, color, lowered, disabled, disableRipple, href };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);
  const iconProps = resolveSlotProps(slotProps?.icon, ownerState);

  if (!rootProps?.['aria-label']?.trim() && !rootProps?.['aria-labelledby']?.trim()) {
    throw new TypeError('Fab requires a non-empty aria-label or aria-labelledby in slotProps.root.');
  }

  return (
    <FabButton
      size={size}
      color={color}
      lowered={lowered}
      disabled={disabled}
      disableRipple={disableRipple}
      {...(href === undefined ? {} : { href })}
      iconOnly
      rootComponent={slots?.root}
      rootProps={{ ...rootProps, 'data-md3-fab': '' }}
      iconComponent={slots?.icon}
      iconProps={iconProps}
    >
      {children}
    </FabButton>
  );
}

registerSlotComponent(Fab);
