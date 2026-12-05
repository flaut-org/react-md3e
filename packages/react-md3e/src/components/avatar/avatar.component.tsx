import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { mergeSlotRefs } from '../../internal/slots/merge-slot-refs';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { AvatarImage } from './avatar-image/avatar-image.component';
import { avatarClasses } from './avatar.classes';
import { avatarRoot } from './avatar.styles';
import type { AvatarOwnerState, AvatarProps, AvatarSize } from './avatar.types';

const sizeClasses = {
  small: avatarClasses.sizeSmall,
  medium: avatarClasses.sizeMedium,
  large: avatarClasses.sizeLarge,
} as const satisfies Record<AvatarSize, string>;

export function Avatar({
  src,
  srcSet,
  alt = '',
  size = 'medium',
  variant = 'circular',
  imgProps,
  children,
  slots,
  slotProps,
}: AvatarProps) {
  const hasImage = Boolean(src || srcSet);
  const ownerState: AvatarOwnerState = { src, srcSet, alt, size, variant, hasImage };
  const rootSlotProps = resolveSlotProps(slotProps?.root, ownerState);
  const imageSlotProps = resolveSlotProps(slotProps?.img, ownerState);
  const fallbackSlotProps = resolveSlotProps(slotProps?.fallback, ownerState);
  const className = [
    avatarRoot,
    avatarClasses.root,
    sizeClasses[size],
    avatarClasses[variant],
    hasImage && avatarClasses.hasImage,
  ]
    .filter(Boolean)
    .join(' ');
  const mergedRootProps = mergeSlotProps<'span'>({ className }, rootSlotProps);
  const imageProps = mergeSlotProps<'img'>(imgProps ?? {}, imageSlotProps);
  const imageRef = mergeSlotRefs(imgProps?.ref, imageSlotProps?.ref);
  const fallback =
    children ??
    (Array.from(alt.trim())[0] || (
      <svg className={avatarClasses.icon} viewBox="0 0 24 24" focusable="false">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 22v-2a8 8 0 0 1 16 0v2z" />
      </svg>
    ));
  const accessibleName = mergedRootProps['aria-label'] ?? alt;
  const named = Boolean(accessibleName || mergedRootProps['aria-labelledby']);
  const rootProps = {
    ...mergedRootProps,
    'dangerouslySetInnerHTML': undefined,
    'data-md3-avatar': '',
    'data-size': size,
    'data-variant': variant,
    'role': named ? 'img' : undefined,
    'aria-label': accessibleName || undefined,
    'aria-hidden': mergedRootProps['aria-hidden'] ?? (!named || undefined),
  } as const;

  if (hasImage) {
    return (
      <AvatarImage
        src={src}
        srcSet={srcSet}
        slots={slots}
        rootProps={rootProps}
        imgProps={{ ...imageProps, ref: imageRef }}
        fallbackProps={fallbackSlotProps}
      >
        {fallback}
      </AvatarImage>
    );
  }

  const content =
    slots?.fallback || fallbackSlotProps
      ? createSlotElement(
          slots?.fallback ?? 'span',
          {
            ...mergeSlotProps<'span'>({ className: avatarClasses.fallback }, fallbackSlotProps),
            'dangerouslySetInnerHTML': undefined,
            'aria-hidden': true,
          },
          fallback,
        )
      : fallback;

  return createSlotElement(slots?.root ?? 'span', rootProps, content);
}

registerSlotComponent(Avatar, 'root');
