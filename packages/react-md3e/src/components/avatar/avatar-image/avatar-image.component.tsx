'use client';

import { Avatar as BaseAvatar } from '@base-ui/react/avatar';
import { createElement } from 'react';
import type { ComponentPropsWithRef, ReactNode } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { slotRender } from '../../../internal/slots/render-slot-element';
import type { SlotProps } from '../../../internal/slots/slots.types';
import { avatarClasses } from '../avatar.classes';
import type { AvatarFallbackSlotProps, AvatarImgSlotProps, AvatarSlots } from '../avatar.types';
import { avatarImage, avatarFallback } from './avatar-image.styles';

interface AvatarImageProps {
  readonly src?: string | undefined;
  readonly srcSet?: string | undefined;
  readonly children?: ReactNode;
  readonly slots?: AvatarSlots | undefined;
  readonly rootProps: SlotProps<'span'>;
  readonly imgProps: AvatarImgSlotProps;
  readonly fallbackProps?: AvatarFallbackSlotProps | undefined;
}

export function AvatarImage({ src, srcSet, imgProps, fallbackProps, rootProps, slots, children }: AvatarImageProps) {
  const imageProps: ComponentPropsWithRef<'img'> & Record<`data-${string}`, string | number | boolean | undefined> =
    mergeSlotProps<'img'>({ className: `${avatarImage} ${avatarClasses.img}` }, imgProps);
  const mergedFallbackProps = mergeSlotProps<'span'>(
    { className: `${avatarFallback} ${avatarClasses.fallback}` },
    fallbackProps,
  );

  delete imageProps.children;
  delete imageProps.dangerouslySetInnerHTML;
  delete imageProps['data-loading'];
  delete imageProps['data-error'];
  delete imageProps['data-starting-style'];
  delete imageProps['data-ending-style'];

  return (
    <BaseAvatar.Root {...rootProps} render={slotRender(slots?.root ? createElement(slots.root) : undefined)}>
      <BaseAvatar.Fallback
        {...mergedFallbackProps}
        dangerouslySetInnerHTML={undefined}
        render={slotRender(slots?.fallback ? createElement(slots.fallback) : undefined)}
        aria-hidden="true"
      >
        {children}
      </BaseAvatar.Fallback>
      <BaseAvatar.Image
        {...imageProps}
        render={slotRender(slots?.img ? createElement(slots.img) : undefined)}
        keepMounted
        src={src}
        srcSet={srcSet}
        alt=""
        aria-hidden="true"
      />
    </BaseAvatar.Root>
  );
}
