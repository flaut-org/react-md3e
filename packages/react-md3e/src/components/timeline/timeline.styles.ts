import { css } from '@linaria/core';
import type { StyleObject } from '../../styles/style-object.types';
import { timelineClasses } from './timeline.classes';
import { timelineTokens } from './timeline.tokens';
import { timelineItemClasses } from './timeline-item/timeline-item.classes';

const explicit = [
  timelineItemClasses.positionRight,
  timelineItemClasses.positionLeft,
  timelineItemClasses.positionAlternate,
  timelineItemClasses.positionAlternateReverse,
]
  .map((name) => `.${name}`)
  .join(', ');
const inheritedItem = `:where(.${timelineItemClasses.root}:not(${explicit}))`;
const reversed = {
  '--_md3e-timeline-direction': 'row-reverse',
  '--_md3e-timeline-content-align': 'end',
  '--_md3e-timeline-opposite-align': 'start',
} satisfies StyleObject;
const inheritedPositions = {
  [`&.${timelineClasses.positionLeft} > ${inheritedItem}`]: reversed,
  [`&.${timelineClasses.positionAlternate} > ${inheritedItem}:nth-child(even)`]: reversed,
  [`&.${timelineClasses.positionAlternateReverse} > ${inheritedItem}:nth-child(odd)`]: reversed,
} as Record<`&${string}`, StyleObject>;
const styles = {
  '--_md3e-timeline-direction': 'row',
  '--_md3e-timeline-content-align': 'start',
  '--_md3e-timeline-opposite-align': 'end',
  'display': 'flex',
  'flexDirection': 'column',
  'boxSizing': 'border-box',
  'minInlineSize': 0,
  'margin': 0,
  'padding': `var(${timelineTokens.padding}, 6px 16px)`,
  'listStyle': 'none',
  ...inheritedPositions,
} satisfies StyleObject;

export const timelineRoot = css`
  ${styles}
`;
