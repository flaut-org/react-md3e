import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { color } from '../../../styles/theme-tokens';
import { timelineConnectorTokens } from './timeline-connector.tokens';

const styles = {
  'display': 'block',
  'flexGrow': 1,
  'inlineSize': `var(${timelineConnectorTokens.thickness}, 2px)`,
  'backgroundColor': `var(${timelineConnectorTokens.color}, ${color('outlineVariant')})`,
  '@media (forced-colors: active)': {
    backgroundColor: 'CanvasText',
    forcedColorAdjust: 'none',
  },
} satisfies StyleObject;

export const timelineConnectorRoot = css`
  ${styles}
`;
