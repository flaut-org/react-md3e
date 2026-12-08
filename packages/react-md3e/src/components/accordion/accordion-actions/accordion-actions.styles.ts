import { css } from '@linaria/core';
import { color } from '../../../styles/theme-tokens';
import type { StyleObject } from '../../../styles/style-object.types';
import { accordionTokens } from '../accordion.tokens';
import { accordionActionsClasses } from './accordion-actions.classes';
import { accordionActionsTokens } from './accordion-actions.tokens';

const root = {
  'display': 'flex',
  'flexWrap': 'wrap',
  'alignItems': 'center',
  'justifyContent': 'safe flex-end',
  'overflowX': 'auto',
  'boxSizing': 'border-box',
  'padding': `var(${accordionActionsTokens.padding}, 16px 24px)`,
  'gap': 0,
  '& > *': { flexShrink: 0 },
  'borderBlockStart': `1px solid var(${accordionTokens.dividerColor}, ${color('outlineVariant')})`,
  [`&.${accordionActionsClasses.spacing}` as const]: { gap: `var(${accordionActionsTokens.spacing}, 8px)` },
  '@media (forced-colors: active)': { borderBlockStartColor: 'CanvasText' },
} satisfies StyleObject;

export const accordionActionsRoot = css`
  ${root}
`;
