import { Navigation } from '../navigation/navigation.component';
import { resolveNavigationSlotProps } from '../navigation/navigation.helpers';
import type { NavigationModalOptions } from '../navigation/navigation.types';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import {
  navigationRail,
  navigationRailPortal,
  navigationRailBackdrop,
  navigationRailPaper,
} from './navigation-rail.styles';
import { navigationRailClasses } from './navigation-rail.classes';
import type { NavigationRailOwnerState, NavigationRailProps } from './navigation-rail.types';

const alignmentClasses = {
  start: navigationRailClasses.alignmentStart,
  center: navigationRailClasses.alignmentCenter,
  end: navigationRailClasses.alignmentEnd,
} as const;
const indicatorClasses = {
  content: navigationRailClasses.indicatorContent,
  fullWidth: navigationRailClasses.indicatorFullWidth,
} as const;

export function NavigationRail({
  variant = 'standard',
  appearance = 'expressive',
  expanded = false,
  hideWhenCollapsed = false,
  alignment = 'start',
  indicator = 'content',
  children,
  header,
  footer,
  value,
  defaultValue,
  onChange,
  slots,
  slotProps,
  ...modalOptions
}: NavigationRailProps) {
  if (appearance === 'baseline' && expanded) {
    throw new TypeError('Baseline navigation rails do not expand. Use the expressive appearance.');
  }

  const modal = variant === 'modal';
  const modalProps: NavigationModalOptions = modal ? modalOptions : {};
  const ownerState: NavigationRailOwnerState = {
    children,
    header,
    footer,
    value,
    defaultValue,
    onChange,
    variant,
    appearance,
    expanded: expanded || modal,
    hideWhenCollapsed,
    alignment,
    indicator,
    open: modalProps.open,
    defaultOpen: modalProps.defaultOpen,
    trigger: modalProps.trigger,
    onOpenChange: modalProps.onOpenChange,
    onOpenChangeComplete: modalProps.onOpenChangeComplete,
    onClose: modalProps.onClose,
    keepMounted: modalProps.keepMounted ?? false,
    disableEscapeKeyDown: modalProps.disableEscapeKeyDown ?? false,
    disableSwipe: modalProps.disableSwipe ?? false,
    container: modalProps.container,
    initialFocus: modalProps.initialFocus,
    finalFocus: modalProps.finalFocus,
  };
  const resolved = resolveNavigationSlotProps(slotProps, ownerState, {
    modal,
    header: header != null,
    footer: footer != null,
    trigger: Boolean(modalProps.trigger),
  });
  const rootProps = mergeSlotProps<'nav'>(
    {
      className: `${navigationRail} ${navigationRailClasses[variant]} ${navigationRailClasses[appearance]} ${
        expanded || modal ? navigationRailClasses.expanded : navigationRailClasses.collapsed
      }${hideWhenCollapsed ? ` ${navigationRailClasses.hideWhenCollapsed}` : ''} ${alignmentClasses[alignment]} ${indicatorClasses[indicator]}`,
    },
    resolved.root,
  );

  return (
    <Navigation
      kind="rail"
      modal={modal}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      header={header}
      footer={footer}
      open={modalProps.open}
      defaultOpen={modalProps.defaultOpen}
      trigger={modalProps.trigger}
      onOpenChange={modalProps.onOpenChange}
      onOpenChangeComplete={modalProps.onOpenChangeComplete}
      onClose={modalProps.onClose}
      keepMounted={modalProps.keepMounted}
      disableEscapeKeyDown={modalProps.disableEscapeKeyDown}
      disableSwipe={modalProps.disableSwipe}
      container={modalProps.container}
      initialFocus={modalProps.initialFocus}
      finalFocus={modalProps.finalFocus}
      classNames={navigationRailClasses}
      slots={slots}
      slotProps={{
        ...resolved,
        portal: mergeSlotProps<'div'>({ className: navigationRailPortal }, resolved.portal),
        backdrop: mergeSlotProps<'div'>({ className: navigationRailBackdrop }, resolved.backdrop),
        paper: mergeSlotProps<'div'>({ className: navigationRailPaper }, resolved.paper),
        root: {
          ...rootProps,
          'data-variant': variant,
          'data-appearance': appearance,
          'data-expanded': expanded || modal,
          'data-hide-when-collapsed': hideWhenCollapsed,
          'data-alignment': alignment,
          'data-indicator': indicator,
        },
      }}
    >
      {children}
    </Navigation>
  );
}

registerSlotComponent(NavigationRail, 'root');
