import { Navigation } from '../navigation/navigation.component';
import { navigationBar } from './navigation-bar.styles';
import type { NavigationBarOwnerState, NavigationBarProps } from './navigation-bar.types';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { navigationBarClasses } from './navigation-bar.classes';

const iconPositionClasses = {
  top: navigationBarClasses.iconPositionTop,
  start: navigationBarClasses.iconPositionStart,
  auto: navigationBarClasses.iconPositionAuto,
} as const;
const positionClasses = {
  static: navigationBarClasses.positionStatic,
  fixed: navigationBarClasses.positionFixed,
  sticky: navigationBarClasses.positionSticky,
} as const;

export function NavigationBar({
  variant = 'flexible',
  iconPosition = 'auto',
  position = 'static',
  children,
  value,
  defaultValue,
  onChange,
  slots,
  slotProps,
}: NavigationBarProps) {
  const resolvedIconPosition = variant === 'baseline' ? 'top' : iconPosition;
  const ownerState: NavigationBarOwnerState = {
    children,
    value,
    defaultValue,
    onChange,
    variant,
    iconPosition: resolvedIconPosition,
    position,
  };
  const rootProps = mergeSlotProps<'nav'>(
    {
      className: `${navigationBar} ${navigationBarClasses[variant]} ${iconPositionClasses[resolvedIconPosition]} ${positionClasses[position]}`,
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const itemsProps = resolveSlotProps(slotProps?.items, ownerState);

  return (
    <Navigation
      kind="bar"
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      classNames={navigationBarClasses}
      slots={slots}
      slotProps={{
        root: {
          ...rootProps,
          'data-variant': variant,
          'data-icon-position': resolvedIconPosition,
          'data-position': position,
        },
        ...(itemsProps ? { items: itemsProps } : {}),
      }}
    >
      {children}
    </Navigation>
  );
}

registerSlotComponent(NavigationBar, 'root');
