import { css } from '@linaria/core';
import { nativeHidden } from '../../../styles/native-hidden';
import type { StyleObject } from '../../../styles/style-object.types';
import { cardActionsClasses } from './card-actions.classes';
import { cardActionsTokens } from './card-actions.tokens';

const actionsStyles = {
  ...nativeHidden,
  display: 'flex',
  alignItems: `var(${cardActionsTokens.alignItems}, center)`,
  justifyContent: `var(${cardActionsTokens.justifyContent}, flex-end)`,
  flexWrap: 'wrap',
  gap: `var(${cardActionsTokens.gap}, 8px)`,
  padding: `var(${cardActionsTokens.padding}, 16px)`,
  [`&.${cardActionsClasses.disableSpacing}` as const]: { gap: `var(${cardActionsTokens.gap}, 0px)` },
} satisfies StyleObject;

export const cardActions = css`
  ${actionsStyles}
`;
