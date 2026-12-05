import { createRef } from 'react';
import { Snackbar } from '../snackbar.component';
import type { SnackbarOwnerState, SnackbarSlotProps, SnackbarSlots } from '../snackbar.types';
import { snackbarClasses, snackbarTokens } from '..';
import type { SnackbarClassKey, SnackbarTokenKey } from '..';

const viewportRef = createRef<HTMLDivElement>();
const contentRef = createRef<HTMLDivElement>();
const messageRef = createRef<HTMLHeadingElement>();
const buttonRef = createRef<HTMLButtonElement>();
const iconRef = createRef<SVGSVGElement>();

export const slots: SnackbarSlots = { root: 'section', content: 'article', message: 'p', closeIcon: 'svg' };
export const slotProps: SnackbarSlotProps = {
  portal: { dir: 'rtl', className: 'portal' },
  root: (state: SnackbarOwnerState) => ({
    'ref': viewportRef,
    'data-open': state.open,
    'data-placement': state.anchorOrigin.vertical,
  }),
  content: { ref: contentRef, id: 'saved', onKeyDown: (event) => event.currentTarget.focus() },
  message: { ref: messageRef, title: 'Save result' },
  action: { style: { gap: 12 } },
  closeButton: { ref: buttonRef, onClick: (event) => event.currentTarget.focus() },
  closeIcon: { ref: iconRef, viewBox: '0 0 24 24' },
};

export const noticeWithSlots = <Snackbar message="Saved" showCloseButton slots={slots} slotProps={slotProps} />;

export const customizationClasses: SnackbarClassKey[] = ['root', 'content', 'closeIcon', 'anchorTop', 'anchorRight'];
export const customizationTokens: SnackbarTokenKey[] = ['viewportGutter', 'containerColor', 'actionColor'];
export const customizationStyles: SnackbarSlotProps = {
  root: { style: { [snackbarTokens.fontSize]: '18px', [snackbarTokens.viewportGutter]: '24px' } },
  content: { className: snackbarClasses.content, style: { [snackbarTokens.containerColor]: 'navy' } },
};

// @ts-expect-error Stable classes are readonly literal identifiers.
snackbarClasses.root = 'changed';
// @ts-expect-error Token names are readonly literal identifiers.
snackbarTokens.fontSize = '--changed';
// @ts-expect-error Browser-derived focus is not mirrored as styling-only React state.
export const focusedClass: SnackbarClassKey = 'focused';
// @ts-expect-error Ordinary CSS properties still reject misspellings.
export const invalidOrdinaryStyle: SnackbarSlotProps = { content: { style: { paddding: 2 } } };

// @ts-expect-error Native styling belongs on the actual content or positioning slot.
export const invalidClassName = <Snackbar message="Saved" className="notice" />;
// @ts-expect-error Native identity belongs in slotProps.content or slotProps.root.
export const invalidId = <Snackbar message="Saved" id="notice" />;
// @ts-expect-error Refs belong on the actual native slot.
export const invalidRef = <Snackbar message="Saved" ref={contentRef} />;
// @ts-expect-error Generic events belong on a native slot.
export const invalidEvent = <Snackbar message="Saved" onKeyDown={() => {}} />;
// @ts-expect-error Direction belongs in a native slot.
export const invalidDirection = <Snackbar message="Saved" dir="rtl" />;
// @ts-expect-error Snackbar owns message children and their accessible registration.
export const invalidChildren = <Snackbar message="Saved" slotProps={{ message: { children: 'Other' } }} />;
export const invalidHtml = (
  // @ts-expect-error Raw HTML cannot replace the message owned by the primitive.
  <Snackbar message="Saved" slotProps={{ content: { dangerouslySetInnerHTML: { __html: '' } } }} />
);
// @ts-expect-error The message's native node is a heading rather than an anchor.
export const invalidMessageProps = <Snackbar message="Saved" slotProps={{ message: { href: '#other' } }} />;
// @ts-expect-error No clickaway listener exists in the current interaction contract.
export const invalidSlot = <Snackbar message="Saved" slots={{ clickAwayListener: 'div' }} />;
export const invalidState = (
  // @ts-expect-error Base UI primitive details stay outside public owner state.
  <Snackbar message="Saved" slotProps={{ content: (state) => ({ title: state.transitionStatus }) }} />
);
