import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { color } from '../../../styles/theme-tokens';
import { typographyClasses } from '../../typography/typography.classes';
import { timelineOppositeContentClasses } from './timeline-opposite-content.classes';
import { timelineOppositeContentTokens } from './timeline-opposite-content.tokens';
import { timelineContentTokens } from '../timeline-content/timeline-content.tokens';

const styles = {
  'flex': 1,
  'boxSizing': 'border-box',
  'minInlineSize': 0,
  'margin': 0,
  'padding': `var(${timelineOppositeContentTokens.padding}, var(${timelineContentTokens.padding}, 6px 16px))`,
  'overflowWrap': 'anywhere',
  [`&.${typographyClasses.colorInherit}` as const]: {
    color: `var(${timelineOppositeContentTokens.color}, ${color('onSurfaceVariant')})`,
  },
  [`&.${typographyClasses.alignInherit}` as const]: {
    textAlign:
      `var(${timelineOppositeContentTokens.textAlign}, var(--_md3e-timeline-opposite-align, end))` as NonNullable<
        StyleObject['textAlign']
      >,
  },
  [`&.${timelineOppositeContentClasses.gutterBottom}` as const]: {
    marginBlockEnd: `var(${timelineOppositeContentTokens.gutterBottom}, 0.35em)`,
  },
  [`&.${timelineOppositeContentClasses.paragraph}` as const]: {
    marginBlockEnd: `var(${timelineOppositeContentTokens.paragraphSpacing}, 16px)`,
  },
  '@media (forced-colors: active)': { color: 'CanvasText' },
} satisfies StyleObject;

export const timelineOppositeContentRoot = css`
  ${styles}
`;
