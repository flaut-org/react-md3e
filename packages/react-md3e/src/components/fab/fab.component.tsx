import type { ReactElement } from 'react';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { FabButton } from '../fab-button/fab-button.component';
import { fabClasses } from './fab.classes';
import type { FabProps, FabLinkProps, FabOwnerState, FabSize, FabColor } from './fab.types';

const sizeClasses = {
  small: fabClasses.sizeSmall,
  regular: fabClasses.sizeRegular,
  medium: fabClasses.sizeMedium,
  large: fabClasses.sizeLarge,
} satisfies Record<FabSize, string>;

const colorClasses = {
  primaryContainer: fabClasses.colorPrimaryContainer,
  secondaryContainer: fabClasses.colorSecondaryContainer,
  tertiaryContainer: fabClasses.colorTertiaryContainer,
  primary: fabClasses.colorPrimary,
  secondary: fabClasses.colorSecondary,
  tertiary: fabClasses.colorTertiary,
  surface: fabClasses.colorSurface,
} satisfies Record<FabColor, string>;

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
      rootProps={{
        ...rootProps,
        'className': [
          fabClasses.root,
          sizeClasses[size],
          colorClasses[color],
          lowered && fabClasses.lowered,
          disabled && fabClasses.disabled,
          rootProps?.className,
        ]
          .filter(Boolean)
          .join(' '),
        'data-md3-fab': '',
      }}
      iconComponent={slots?.icon}
      iconProps={{ ...iconProps, className: [fabClasses.icon, iconProps?.className].filter(Boolean).join(' ') }}
    >
      {children}
    </FabButton>
  );
}

registerSlotComponent(Fab);
