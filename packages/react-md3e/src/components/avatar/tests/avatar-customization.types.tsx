import { Avatar, avatarClasses, avatarTokens } from '..';
import type { AvatarClassKey, AvatarTokenKey } from '..';

export const classKey: AvatarClassKey = 'icon';
export const stateKey: AvatarClassKey = 'hasImage';
export const tokenKey: AvatarTokenKey = 'containerSize';
export const customized = (
  <Avatar
    src="/avatar.svg"
    alt="Alex"
    slotProps={{
      root: {
        className: avatarClasses.root,
        style: { [avatarTokens.containerSize]: '48px', [avatarTokens.fontSize]: '19px', color: 'navy' },
      },
      img: { className: avatarClasses.img, style: { [avatarTokens.imageObjectFit]: 'contain' } },
      fallback: { className: avatarClasses.fallback, style: { [avatarTokens.contentColor]: 'blue' } },
    }}
  />
);

// @ts-expect-error Class keys are a finite public contract.
export const unknownClass: AvatarClassKey = 'imaginary';
// @ts-expect-error Token keys are a finite public contract.
export const unknownToken: AvatarTokenKey = 'imaginary';
// @ts-expect-error Class maps are readonly.
avatarClasses.root = 'other';
// @ts-expect-error Token maps are readonly.
avatarTokens.containerSize = '--other';
// @ts-expect-error Custom-property support must not accept misspelled ordinary properties.
export const misspelled = <Avatar slotProps={{ root: { style: { colro: 'blue' } } }} />;
