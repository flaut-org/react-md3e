import { css } from '@linaria/core';
import type { StyleObject } from '../../styles/style-object.types';
import { radioGroupClasses } from './radio-group.classes';
import { radioGroupTokens } from './radio-group.tokens';

const styles = {
  display: 'flex',
  flexDirection: 'column',
  gap: `var(${radioGroupTokens.gap}, 8px)`,
  [`&.${radioGroupClasses.row}` as const]: { flexDirection: 'row', flexWrap: 'wrap' },
} satisfies StyleObject;

export const radioGroup = css`
  ${styles}
`;
