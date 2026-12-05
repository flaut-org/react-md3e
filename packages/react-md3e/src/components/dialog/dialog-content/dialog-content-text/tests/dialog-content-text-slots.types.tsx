import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { DialogContentText } from '../dialog-content-text.component';
import { dialogContentTextClasses } from '../dialog-content-text.classes';
import type { DialogContentTextClassKey } from '../dialog-content-text.classes';
import { dialogContentTextTokens } from '../dialog-content-text.tokens';
import type { DialogContentTextTokenKey } from '../dialog-content-text.tokens';
import type { ComponentStyle } from '../../../../../styles/component-style.types';
import type {
  DialogContentTextOwnerState,
  DialogContentTextProps,
  DialogContentTextSlotProps,
  DialogContentTextSlots,
} from '../dialog-content-text.types';

function Paragraph(props: ComponentPropsWithRef<'p'>) {
  return <p {...props} />;
}

export const replacements: DialogContentTextSlots = { root: Paragraph };
export const rootProps: DialogContentTextSlotProps = {
  root: (state) => ({
    'id': state.children == null ? 'empty-description' : 'description',
    'className': 'description',
    'style': { marginBlock: 12 },
    'dir': 'rtl',
    'aria-label': 'Description',
    'data-description': 'travel',
    'ref': createRef<HTMLParagraphElement>(),
    'onClick': (event) => event.currentTarget.focus(),
  }),
};
export const content = (
  <DialogContentText slots={replacements} slotProps={rootProps}>
    Choose a journey.
  </DialogContentText>
);
export const nativeRoot = <DialogContentText slots={{ root: 'div' }} slotProps={{ root: { id: 'details' } }} />;
export const state: DialogContentTextOwnerState = { children: undefined };
export const stableRoot: 'md3e-DialogContentText-root' = dialogContentTextClasses.root;
export const classKey: DialogContentTextClassKey = 'root';
export const sizeToken: '--md-comp-dialog-content-text-font-size' = dialogContentTextTokens.fontSize;
export const tokenKey: DialogContentTextTokenKey = 'margin';
export const descriptionStyle: ComponentStyle = {
  [dialogContentTextTokens.fontSize]: '1rem',
  [dialogContentTextTokens.fontWeight]: 500,
  [dialogContentTextTokens.margin]: '0 0 12px',
  color: 'rebeccapurple',
};
export const customized = (
  <DialogContentText
    slotProps={{ root: { className: dialogContentTextClasses.root, style: descriptionStyle, dir: 'rtl' } }}
  >
    Оберіть подорож.
  </DialogContentText>
);
// @ts-expect-error The paragraph has no public focus/open state class.
export const unknownClass: DialogContentTextClassKey = 'focused';
// @ts-expect-error Tokens are finite documented text controls.
export const unknownToken: DialogContentTextTokenKey = 'padding';
// @ts-expect-error Public class names are readonly literal constants.
dialogContentTextClasses.root = 'other';
// @ts-expect-error Public token names are readonly literal constants.
dialogContentTextTokens.margin = '--different-token';
// @ts-expect-error Ordinary CSS properties remain checked alongside custom properties.
export const misspelledStyle: ComponentStyle = { fontWieght: 500 };
// @ts-expect-error Native className belongs to the root slot.
export const nativeClass: DialogContentTextProps = { className: 'legacy' };
// @ts-expect-error Native style belongs to the root slot.
export const nativeStyle: DialogContentTextProps = { style: { padding: 4 } };
// @ts-expect-error Native refs belong to the root slot.
export const nativeRef: DialogContentTextProps = { ref: createRef<HTMLParagraphElement>() };
// @ts-expect-error Native identifiers belong to the root slot.
export const nativeId: DialogContentTextProps = { id: 'legacy' };
// @ts-expect-error Native directions belong to the root slot.
export const nativeDir: DialogContentTextProps = { dir: 'rtl' };
// @ts-expect-error Generic native event handlers belong to the root slot.
export const nativeClick: DialogContentTextProps = { onClick: () => {} };
// @ts-expect-error Native ARIA attributes belong to the root slot.
export const nativeAria: DialogContentTextProps = { 'aria-describedby': 'legacy' };
// @ts-expect-error There is no generic data-attribute index on own props.
export const nativeData: DialogContentTextProps = { 'data-description': 'legacy' };
// @ts-expect-error The component owns its content.
export const overriddenChildren: DialogContentTextSlotProps = { root: { children: 'Other' } };
// @ts-expect-error The component owns its content and does not accept raw HTML.
export const rawHtml: DialogContentTextSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Other' } } };
// @ts-expect-error There is no additional part in this paragraph-only anatomy.
export const unknownPart: DialogContentTextSlots = { text: 'span' };
