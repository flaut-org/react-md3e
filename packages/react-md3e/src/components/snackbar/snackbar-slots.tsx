import type { Toast as BaseToast } from '@base-ui/react/toast';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, renderSlotElement } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import type { SlotProps } from '../../internal/slots/slots.types';
import { IconButton } from '../icon-button/icon-button.component';
import { snackbarClasses } from './snackbar.classes';
import { snackbarActions, snackbarRoot } from './snackbar.styles';
import type {
  SnackbarCloseReason,
  SnackbarOwnerState,
  SnackbarResolvedSlotProps,
  SnackbarSlotProps,
  SnackbarSlots,
} from './snackbar.types';

export function resolveSnackbarSlotProps(
  slotProps: SnackbarSlotProps | undefined,
  ownerState: SnackbarOwnerState,
): SnackbarResolvedSlotProps {
  return {
    portal: resolveSlotProps(slotProps?.portal, ownerState),
    root: resolveSlotProps(slotProps?.root, ownerState),
    content: resolveSlotProps(slotProps?.content, ownerState),
    message: resolveSlotProps(slotProps?.message, ownerState),
    action: resolveSlotProps(slotProps?.action, ownerState),
    closeButton: resolveSlotProps(slotProps?.closeButton, ownerState),
    closeIcon: resolveSlotProps(slotProps?.closeIcon, ownerState),
  };
}

type SnackbarClose = (event: Event | null, reason: SnackbarCloseReason) => void;
interface SnackbarTimer {
  pause: (reason: string) => void;
  resume: (reason: string) => void;
}

/** Keep the primitive event extension private and preserve the existing timer/close ordering. */
export function snackbarContentProps(
  nativeProps: SlotProps<'div'> | undefined,
  dir: string | undefined,
  timer: SnackbarTimer,
  close: SnackbarClose,
): Omit<BaseToast.Root.Props, 'toast'> & { readonly 'data-md3-snackbar': string } {
  const props = mergeSlotProps<'div'>({ className: `${snackbarRoot} ${snackbarClasses.content}` }, nativeProps);

  return {
    ...props,
    'role': 'group',
    'aria-modal': undefined,
    'data-md3-snackbar': '',
    dir,
    'onPointerEnter': (event) => {
      nativeProps?.onPointerEnter?.(event);
      timer.pause('pointer');
    },
    'onPointerLeave': (event) => {
      nativeProps?.onPointerLeave?.(event);
      timer.resume('pointer');
    },
    'onFocus': (event) => {
      nativeProps?.onFocus?.(event);
      timer.pause('focus');
    },
    'onBlur': (event) => {
      nativeProps?.onBlur?.(event);

      if (!event.currentTarget.contains(event.relatedTarget)) {
        timer.resume('focus');
      }
    },
    'onKeyDown': (event) => {
      nativeProps?.onKeyDown?.(event);

      if (!event.defaultPrevented && event.key === 'Escape') {
        event.stopPropagation();
        event.preventBaseUIHandler();
        close(event.nativeEvent, 'escapeKeyDown');
      }
    },
  };
}

function snackbarCloseButton(
  ownerState: SnackbarOwnerState,
  slots: SnackbarSlots | undefined,
  props: SnackbarResolvedSlotProps,
  close: SnackbarClose,
) {
  const icon = createSlotElement(
    slots?.closeIcon ?? 'svg',
    {
      ...mergeSlotProps<'svg'>({ className: snackbarClasses.closeIcon }, props.closeIcon),
      'viewBox': props.closeIcon?.viewBox ?? '0 0 24 24',
      'focusable': 'false',
      'aria-hidden': true,
      'tabIndex': props.closeIcon?.tabIndex === undefined ? undefined : -1,
    },
    <path d="m6 6 12 12M6 18 18 6" fill="none" stroke="currentColor" strokeWidth="2" />,
  );
  const buttonProps: SlotProps<'button'> = {
    ...mergeSlotProps<'button'>({ className: snackbarClasses.closeButton }, props.closeButton),
    'type': 'button',
    'role': 'button',
    'aria-label': ownerState.closeText,
    'onClick': (event) => {
      props.closeButton?.onClick?.(event);

      if (!event.defaultPrevented) {
        close(event.nativeEvent, 'closeButtonClick');
      }
    },
  };

  return renderSlotElement(
    <IconButton
      variant="standard"
      {...(slots?.closeButton ? { slots: { root: slots.closeButton } } : {})}
      slotProps={{ root: { 'aria-label': ownerState.closeText } }}
    >
      {icon}
    </IconButton>,
    buttonProps,
  );
}

/** The existing single action wrapper owns both consumer action content and the optional close control. */
export function snackbarActionElement(
  ownerState: SnackbarOwnerState,
  slots: SnackbarSlots | undefined,
  props: SnackbarResolvedSlotProps,
  close: SnackbarClose,
) {
  if (ownerState.action == null && !ownerState.showCloseButton) {
    return null;
  }

  return createSlotElement(
    slots?.action ?? 'div',
    mergeSlotProps<'div'>({ className: `${snackbarActions} ${snackbarClasses.action}` }, props.action),
    ownerState.action,
    ownerState.showCloseButton ? snackbarCloseButton(ownerState, slots, props, close) : null,
  );
}
