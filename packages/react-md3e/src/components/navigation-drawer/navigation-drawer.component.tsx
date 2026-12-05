import { Navigation } from '../navigation/navigation.component';
import { resolveNavigationSlotProps } from '../navigation/navigation.helpers';
import type { NavigationModalOptions } from '../navigation/navigation.types';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import {
  navigationDrawer,
  navigationDrawerPortal,
  navigationDrawerBackdrop,
  navigationDrawerPaper,
} from './navigation-drawer.styles';
import { navigationDrawerClasses } from './navigation-drawer.classes';
import type { NavigationDrawerOwnerState, NavigationDrawerProps } from './navigation-drawer.types';

export function NavigationDrawer({
  variant = 'modal',
  children,
  header,
  footer,
  value,
  defaultValue,
  onChange,
  slots,
  slotProps,
  ...modalOptions
}: NavigationDrawerProps) {
  const modal = variant === 'modal';
  const modalProps: NavigationModalOptions = modal ? modalOptions : {};
  const ownerState: NavigationDrawerOwnerState = {
    children,
    header,
    footer,
    value,
    defaultValue,
    onChange,
    variant,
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
    { className: `${navigationDrawer} ${navigationDrawerClasses[variant]}` },
    resolved.root,
  );

  return (
    <Navigation
      kind="drawer"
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
      classNames={navigationDrawerClasses}
      slots={slots}
      slotProps={{
        ...resolved,
        portal: mergeSlotProps<'div'>({ className: navigationDrawerPortal }, resolved.portal),
        backdrop: mergeSlotProps<'div'>({ className: navigationDrawerBackdrop }, resolved.backdrop),
        paper: mergeSlotProps<'div'>({ className: navigationDrawerPaper }, resolved.paper),
        root: { ...rootProps, 'data-variant': variant },
      }}
    >
      {children}
    </Navigation>
  );
}

registerSlotComponent(NavigationDrawer, 'root');
