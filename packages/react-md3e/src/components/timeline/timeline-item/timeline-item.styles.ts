import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { timelineContentTokens } from '../timeline-content/timeline-content.tokens';
import { timelineOppositeContentClasses } from '../timeline-opposite-content/timeline-opposite-content.classes';
import { timelineItemClasses } from './timeline-item.classes';
import { timelineItemTokens } from './timeline-item.tokens';

const normal = {
  '--_md3e-timeline-direction': 'row',
  '--_md3e-timeline-content-align': 'start',
  '--_md3e-timeline-opposite-align': 'end',
} satisfies StyleObject;
const reversed = {
  '--_md3e-timeline-direction': 'row-reverse',
  '--_md3e-timeline-content-align': 'end',
  '--_md3e-timeline-opposite-align': 'start',
} satisfies StyleObject;
const styles = {
  display: 'flex',
  position: 'relative',
  flexDirection: 'var(--_md3e-timeline-direction, row)' as NonNullable<StyleObject['flexDirection']>,
  minInlineSize: 0,
  minBlockSize: `var(${timelineItemTokens.minHeight}, 70px)`,
  listStyle: 'none',
  [`&:not(:has(> .${timelineOppositeContentClasses.root}))::before` as const]: {
    content: '""',
    boxSizing: 'border-box',
    flex: 1,
    minInlineSize: 0,
    padding: `var(${timelineContentTokens.padding}, 6px 16px)`,
  },
  [`&.${timelineItemClasses.positionRight}, &.${timelineItemClasses.positionAlternate}:nth-child(odd), &.${timelineItemClasses.positionAlternateReverse}:nth-child(even)` as const]:
    normal,
  [`&.${timelineItemClasses.positionLeft}, &.${timelineItemClasses.positionAlternate}:nth-child(even), &.${timelineItemClasses.positionAlternateReverse}:nth-child(odd)` as const]:
    reversed,
} satisfies StyleObject;

export const timelineItemRoot = css`
  ${styles}
`;
