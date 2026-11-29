import { createRef } from 'react';
import { CardMedia } from '@flaut-travel/react-md3e/card';

export const accepted = <CardMedia alt="Description" ref={createRef<HTMLImageElement>()} src="/image.png" srcSet="/small.png 400w, /large.png 800w" sizes="100vw" width={400} height={200} loading="lazy" decoding="async" hidden onError={(event) => event.currentTarget.decode()} data-caller="yes" style={{ height:'auto', aspectRatio:2 }} />;
export const decorative = <CardMedia alt="" />;
// @ts-expect-error Alt is deliberately required, including decorative empty alt.
export const missingAlt = <CardMedia src="/image.png" />;
// @ts-expect-error CardMedia accepts no polymorphic native component.
export const video = <CardMedia alt="Video" component="video" />;
// @ts-expect-error CardMedia accepts no iframe tag contract.
export const iframe = <CardMedia alt="Frame" component="iframe" />;
// @ts-expect-error CardMedia accepts no CSS background-image alias.
export const background = <CardMedia alt="Background" image="/image.png" />;
// @ts-expect-error Native img does not accept media-player controls.
export const controls = <CardMedia alt="Player" controls />;
