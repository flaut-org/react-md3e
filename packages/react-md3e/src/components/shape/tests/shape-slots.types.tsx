import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Shape } from '../shape.component';
import type { ShapeOwnerState, ShapeProps, ShapeSlotProps, ShapeSlots } from '../shape.types';

function CustomRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const slots: ShapeSlots = { root: CustomRoot };
export const callbackProps: ShapeSlotProps = {
  root: (state) => {
    const ownerState: ShapeOwnerState = state;

    return {
      'id': `illustration-${ownerState.variant}`,
      'dir': 'rtl',
      'aria-label': 'Mountain lake illustration',
      'data-morph': state.morph,
      'className': `illustration-${state.size}-${state.color}`,
      'style': { width: 160, height: 160 },
      'ref': createRef<HTMLDivElement>(),
      'onClick': (event) => {
        const root: HTMLDivElement = event.currentTarget;

        root.getBoundingClientRect();
      },
    };
  },
};
export const namedShape = (
  <Shape variant="flower" color="secondaryContainer" morph={false} slots={slots} slotProps={callbackProps}>
    <span>Visual content</span>
  </Shape>
);
export const replacement = (
  <Shape slots={{ root: 'span' }} slotProps={{ root: { 'aria-labelledby': 'illustration-name' } }} />
);
export const nativeProps: ShapeSlotProps = { root: { 'data-testid': 'shape', 'aria-hidden': true } };

// @ts-expect-error native id belongs to slotProps.root.
export const topId = <Shape id="illustration" />;
// @ts-expect-error native direction belongs to slotProps.root.
export const topDir = <Shape dir="rtl" />;
// @ts-expect-error native classes belong to slotProps.root.
export const topClass = <Shape className="illustration" />;
// @ts-expect-error native style belongs to slotProps.root.
export const topStyle = <Shape style={{ width: 120 }} />;
// @ts-expect-error generic native events belong to slotProps.root.
export const topEvent = <Shape onClick={() => undefined} />;
// @ts-expect-error native refs belong to slotProps.root.
export const topRef = <Shape ref={createRef<HTMLDivElement>()} />;
export const topAria: ShapeProps = {
  // @ts-expect-error raw ARIA names are not top-level own props.
  'aria-label': 'Lake illustration',
};
export const topData: ShapeProps = {
  // @ts-expect-error arbitrary data fields are not top-level own props.
  'data-illustration': 'lake',
};
// @ts-expect-error Shape has only a real root slot.
export const unknownSlot = <Shape slots={{ image: 'img' }} />;
// @ts-expect-error Shape has no inner image slot.
export const unknownSlotProps = <Shape slotProps={{ image: { alt: 'Lake' } }} />;
// @ts-expect-error replacements retain the default div prop contract.
export const replacementHref = <Shape slots={{ root: 'a' }} slotProps={{ root: { href: '/trips' } }} />;
// @ts-expect-error root ref remains typed to the default HTMLDivElement.
export const wrongRef = <Shape slotProps={{ root: { ref: createRef<SVGSVGElement>() } }} />;
// @ts-expect-error children belong to Shape, not its native decorations.
export const slotChildren = <Shape slotProps={{ root: { children: 'replacement' } }} />;
export const slotHtml = (
  // @ts-expect-error root HTML cannot replace Shape children.
  <Shape slotProps={{ root: { dangerouslySetInnerHTML: { __html: 'replacement' } } }} />
);
