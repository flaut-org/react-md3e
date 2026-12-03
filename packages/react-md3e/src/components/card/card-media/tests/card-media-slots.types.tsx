import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { CardMedia } from '../card-media.component';
import type { CardMediaProps, CardMediaSlotProps, CardMediaSlots } from '../card-media.types';

function ImageRoot({ alt, ...props }: ComponentPropsWithRef<'img'>) {
  return <img {...props} alt={alt} />;
}

export const replacements: CardMediaSlots = { root: ImageRoot };
export const decorations: CardMediaSlotProps = {
  root: (state) => ({
    'id': state.alt,
    'className': 'media',
    'style': { objectPosition: 'top' },
    'ref': createRef<HTMLImageElement>(),
    'width': 400,
    'height': 200,
    'loading': 'lazy',
    'sizes': '(max-width: 600px) 100vw, 400px',
    'onLoad': (event) => event.currentTarget.naturalWidth.toFixed(),
    'data-source': state.src,
    'data-source-set': state.srcSet,
  }),
};
export const image = (
  <CardMedia
    alt="An alpine lake"
    src="/lake.jpg"
    srcSet="/lake@2x.jpg 2x"
    slots={replacements}
    slotProps={decorations}
  />
);
export const decorative = <CardMedia alt="" slotProps={{ root: { 'aria-hidden': true } }} />;

// @ts-expect-error Alt remains an explicit required content prop.
export const missingAlt: CardMediaProps = { src: '/lake.jpg' };
// @ts-expect-error Generic native IDs belong in slotProps.root.
export const nativeId: CardMediaProps = { alt: '', id: 'media' };
// @ts-expect-error Native loading hints belong in slotProps.root.
export const nativeLoading: CardMediaProps = { alt: '', loading: 'lazy' };
// @ts-expect-error Native dimensions belong in slotProps.root.
export const nativeWidth: CardMediaProps = { alt: '', width: 400 };
// @ts-expect-error Generic style and className belong in slotProps.root.
export const nativeClass: CardMediaProps = { alt: '', className: 'media' };
// @ts-expect-error Native events belong in slotProps.root.
export const nativeEvent: CardMediaProps = { alt: '', onLoad: () => {} };
// @ts-expect-error Native refs belong in slotProps.root.
export const nativeRef: CardMediaProps = { alt: '', ref: createRef<HTMLImageElement>() };
// @ts-expect-error Raw ARIA props belong in slotProps.root.
export const nativeAria: CardMediaProps = { 'alt': '', 'aria-label': 'Lake' };
// @ts-expect-error Image-only media has no children contract.
export const children: CardMediaProps = { alt: '', children: 'Unexpected' };
// @ts-expect-error Image-only media does not add a polymorphic component prop.
export const video: CardMediaProps = { alt: '', component: 'video' };
// @ts-expect-error Root decoration cannot contradict explicit content alt.
export const replacedAlt: CardMediaSlotProps = { root: { alt: 'Other image' } };
// @ts-expect-error Image content cannot be replaced with native children.
export const rootChildren: CardMediaSlotProps = { root: { children: 'Unexpected' } };
// @ts-expect-error Image content cannot be replaced with raw HTML.
export const rootHtml: CardMediaSlotProps = { root: { dangerouslySetInnerHTML: { __html: 'Unexpected' } } };
// @ts-expect-error CardMedia has no separate image child slot.
export const imageSlot: CardMediaSlots = { img: 'img' };
