import type { CSSProperties } from 'react';
import { Typography } from '../typography.component';
import { typographyClasses } from '../typography.classes';
import type { TypographyClassKey } from '../typography.classes';
import { typographyTokens } from '../typography.tokens';
import type { TypographyTokenKey } from '../typography.tokens';

export const classKey: TypographyClassKey = 'colorOnPrimaryContainer';
export const tokenKey: TypographyTokenKey = 'letterSpacing';

const tokenStyle: CSSProperties & Partial<Record<(typeof typographyTokens)[TypographyTokenKey], string | number>> = {
  [typographyTokens.fontSize]: '20px',
  [typographyTokens.fontWeight]: 600,
};

export const customized = (
  <Typography
    component="h2"
    variant="titleLarge"
    emphasized
    slotProps={{ root: { className: typographyClasses.root, style: tokenStyle } }}
  >
    A heading
  </Typography>
);

// @ts-expect-error stable class keys are a finite public contract.
export const unknownClass: TypographyClassKey = 'arbitrary';
// @ts-expect-error component tokens are a finite public contract.
export const unknownToken: TypographyTokenKey = 'arbitrary';
// @ts-expect-error readonly literal maps cannot be assigned a generated class.
typographyClasses.root = 'generated-root';
