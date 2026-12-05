/** Avatar design controls. Public defaults stay in CSS var() fallbacks, never on descendants. */
export const avatarTokens = {
  containerSize: '--md-comp-avatar-container-size',
  containerShape: '--md-comp-avatar-container-shape',
  containerColor: '--md-comp-avatar-container-color',
  contentColor: '--md-comp-avatar-content-color',
  fontFamily: '--md-comp-avatar-font-family',
  fontSize: '--md-comp-avatar-font-size',
  lineHeight: '--md-comp-avatar-line-height',
  fontWeight: '--md-comp-avatar-font-weight',
  letterSpacing: '--md-comp-avatar-letter-spacing',
  iconSize: '--md-comp-avatar-icon-size',
  imageObjectFit: '--md-comp-avatar-image-object-fit',
} as const;

export type AvatarTokenKey = keyof typeof avatarTokens;
