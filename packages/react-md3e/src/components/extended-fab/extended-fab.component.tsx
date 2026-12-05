import type { ReactElement } from 'react';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { FabButton } from '../fab-button/fab-button.component';
import type { FabColor } from '../fab/fab.types';
import { extendedFabClasses } from './extended-fab.classes';
import { extendedFab } from './extended-fab.styles';
import type {
  ExtendedFabProps,
  ExtendedFabLinkProps,
  ExtendedFabOwnerState,
  ExtendedFabSize,
} from './extended-fab.types';

const sizeClasses = {
  small: extendedFabClasses.sizeSmall,
  medium: extendedFabClasses.sizeMedium,
  large: extendedFabClasses.sizeLarge,
} satisfies Record<ExtendedFabSize, string>;

const colorClasses = {
  primaryContainer: extendedFabClasses.colorPrimaryContainer,
  secondaryContainer: extendedFabClasses.colorSecondaryContainer,
  tertiaryContainer: extendedFabClasses.colorTertiaryContainer,
  primary: extendedFabClasses.colorPrimary,
  secondary: extendedFabClasses.colorSecondary,
  tertiary: extendedFabClasses.colorTertiary,
  surface: extendedFabClasses.colorSurface,
} satisfies Record<FabColor, string>;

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
        'className': [
          extendedFab,
          extendedFabClasses.root,
          sizeClasses[size],
          colorClasses[color],
          extended ? extendedFabClasses.expanded : extendedFabClasses.collapsed,
          lowered && extendedFabClasses.lowered,
          disabled && extendedFabClasses.disabled,
          rootProps?.className,
        ]
          .filter(Boolean)
          .join(' '),
        'data-md3-extended-fab': '',
      }}
      iconComponent={slots?.icon}
      iconProps={{
        ...iconProps,
        className: [extendedFabClasses.icon, iconProps?.className].filter(Boolean).join(' '),
      }}
    >
      {createSlotElement(
        Label,
        {
          ...labelProps,
          'className': [extendedFabClasses.label, labelProps?.className].filter(Boolean).join(' '),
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
