import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { color } from '../../../styles/theme-tokens';
import { typographyClasses } from '../../typography/typography.classes';
import { timelineContentClasses } from './timeline-content.classes';
import { timelineContentTokens } from './timeline-content.tokens';

const styles = {
  'flex': 1,
  'boxSizing': 'border-box',
  'minInlineSize': 0,
  'margin': 0,
  'padding': `var(${timelineContentTokens.padding}, 6px 16px)`,
  'overflowWrap': 'anywhere',
  [`&.${typographyClasses.colorInherit}` as const]: {
    color: `var(${timelineContentTokens.color}, ${color('onSurface')})`,
  },
  [`&.${typographyClasses.alignInherit}` as const]: {
    textAlign: `var(${timelineContentTokens.textAlign}, var(--_md3e-timeline-content-align, start))` as NonNullable<
      StyleObject['textAlign']
    >,
  },
  [`&.${timelineContentClasses.gutterBottom}` as const]: {
    marginBlockEnd: `var(${timelineContentTokens.gutterBottom}, 0.35em)`,
  },
  [`&.${timelineContentClasses.paragraph}` as const]: {
    marginBlockEnd: `var(${timelineContentTokens.paragraphSpacing}, 16px)`,
  },
  '@media (forced-colors: active)': { color: 'CanvasText' },
} satisfies StyleObject;

export const timelineContentRoot = css`
  ${styles}
`;
