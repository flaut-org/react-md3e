import { css } from '@linaria/core';
import type { StyleObject } from '../../../styles/style-object.types';
import { timelineSeparatorTokens } from './timeline-separator.tokens';
import { timelineDotClasses } from '../timeline-dot/timeline-dot.classes';
import { timelineConnectorClasses } from '../timeline-connector/timeline-connector.classes';

const styles = {
  display: 'grid',
  justifyItems: 'center',
  flexShrink: 0,
  gridAutoRows: 'minmax(0, 1fr)',
  gap: `var(${timelineSeparatorTokens.gap}, 0px)`,
  // An intrinsic dot row transfers its full circular width into the axis column.
  [`&:has(> .${timelineDotClasses.root})` as const]: {
    gridTemplateRows: 'max-content',
  },
  [`&:has(> .${timelineDotClasses.root}):has(> .${timelineConnectorClasses.root}:last-child)` as const]: {
    gridTemplateRows: 'max-content minmax(0, 1fr)',
  },
  [`&:has(> .${timelineDotClasses.root}):has(> .${timelineConnectorClasses.root}:first-child)` as const]: {
    gridTemplateRows: 'minmax(0, 1fr) max-content',
  },
  [`&:has(> .${timelineDotClasses.root}):has(> .${timelineConnectorClasses.root}:first-child):has(> .${timelineConnectorClasses.root}:last-child)` as const]:
    {
      gridTemplateRows: 'minmax(0, 1fr) max-content minmax(0, 1fr)',
    },
  [`& > .${timelineDotClasses.root}` as const]: {
    alignSelf: 'stretch',
  },
} satisfies StyleObject;

export const timelineSeparatorRoot = css`
  ${styles}
`;
