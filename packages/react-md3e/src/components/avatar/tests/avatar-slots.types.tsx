import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Avatar } from '../avatar.component';
import type { AvatarOwnerState, AvatarProps, AvatarSlotProps, AvatarSlots } from '../avatar.types';

const rootRef = createRef<HTMLSpanElement>();
const imageRef = createRef<HTMLImageElement>();
const fallbackRef = createRef<HTMLSpanElement>();

function Root(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} />;
}

function Img(props: ComponentPropsWithRef<'img'>) {
  return <img {...props} alt="" />;
}

function Fallback(props: ComponentPropsWithRef<'span'>) {
  return <span {...props} />;
}

export const slots: AvatarSlots = { root: Root, img: Img, fallback: Fallback };
export const slotProps: AvatarSlotProps = {
  root: (state: AvatarOwnerState) => ({
    'ref': rootRef,
    'id': 'avatar',
    'dir': 'rtl',
    'aria-label': state.alt,
    'data-has-image': state.hasImage,
    'className': `avatar-${state.size}`,
    'style': { marginInline: 8 },
    'onClick': (event) => event.currentTarget.focus(),
  }),
  img: (state) => ({
    'ref': imageRef,
    'loading': state.hasImage ? 'lazy' : 'eager',
    'sizes': '(max-width: 600px) 32px, 40px',
    'onLoad': (event) => event.currentTarget.decode(),
    'onError': (event) => event.currentTarget.focus(),
    'data-avatar-image': true,
  }),
  fallback: (state) => ({ ref: fallbackRef, title: state.alt, className: `fallback-${state.variant}` }),
};

export const example = (
  <Avatar
    src="/avatar.svg"
    srcSet="/avatar.svg 1x"
    alt="Alex Morgan"
    size="large"
    variant="rounded"
    imgProps={{ decoding: 'async', ref: imageRef }}
    slots={slots}
    slotProps={slotProps}
  >
    AM
  </Avatar>
);

// @ts-expect-error Generic native events belong to slotProps.root.
export const topLevelEvent = <Avatar onClick={() => {}} />;
// @ts-expect-error Native refs belong to slotProps.root.
export const topLevelRef = <Avatar ref={rootRef} />;
// @ts-expect-error Native ids belong to slotProps.root.
export const topLevelId = <Avatar id="avatar" />;
// @ts-expect-error Native direction belongs to slotProps.root.
export const topLevelDir = <Avatar dir="rtl" />;
// @ts-expect-error Native classes belong to slotProps.root.
export const topLevelClass = <Avatar className="avatar" />;
// @ts-expect-error Native styles belong to slotProps.root.
export const topLevelStyle = <Avatar style={{ color: 'red' }} />;
// @ts-expect-error Component content is owned by Avatar.
export const injectedChildren = <Avatar slotProps={{ fallback: { children: 'Injected' } }} />;
// @ts-expect-error Component content cannot be supplied as raw HTML.
export const injectedHtml = <Avatar slotProps={{ root: { dangerouslySetInnerHTML: { __html: 'Injected' } } }} />;
// @ts-expect-error Image source remains an own prop.
export const injectedSource = <Avatar slotProps={{ img: { src: '/other.svg' } }} />;
// @ts-expect-error Avatar owns image accessibility through the root.
export const injectedAlt = <Avatar slotProps={{ img: { alt: 'Duplicate image name' } }} />;
// @ts-expect-error Only actual anatomy is replaceable.
export const invalidSlot = <Avatar slots={{ content: 'span' }} />;
// @ts-expect-error Image refs use the default img type.
export const invalidImageRef = <Avatar slotProps={{ img: { ref: rootRef } }} />;
// @ts-expect-error Live image loading state is not part of this server-resolved configuration.
export const liveState = <Avatar slotProps={{ root: (state) => ({ title: state.imageLoadingStatus }) }} />;

export const topLevelAria: AvatarProps = {
  // @ts-expect-error Raw ARIA belongs to slotProps.root, including JSX's otherwise unchecked hyphenated attributes.
  'aria-label': 'Alex',
};
