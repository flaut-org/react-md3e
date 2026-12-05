import { css } from '@linaria/core';
import { motion, color } from '../../styles/theme-tokens';
import { elevationShadow } from '../../styles/elevation';
import type { StyleObject } from '../../styles/style-object.types';
import { surfaceTokens } from '../surface/surface.tokens';
import { cardActionAreaClasses } from './card-action-area/card-action-area.classes';
import { cardClasses } from './card.classes';
import { cardTokens } from './card.tokens';

// Keep primitive-owned unavailable inputs in CSS, while structure uses the public native class.
const action = `> :where(.${cardActionAreaClasses.root}:not(:disabled):not([aria-disabled="true"]))` as const;
const root = `&.${cardClasses.root}` as const;
const restingShadow = `var(${surfaceTokens.elevation0Shadow}, var(${surfaceTokens.boxShadow}, none))`;
const elevatedRestingShadow = `var(${surfaceTokens.elevation1Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(1)}))`;
const hoverShadow = `var(${cardTokens.hoverBoxShadow}, var(${surfaceTokens.elevation1Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(1)})))`;
const elevatedHoverShadow = `var(${cardTokens.elevatedHoverBoxShadow}, var(${cardTokens.hoverBoxShadow}, var(${surfaceTokens.elevation2Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(2)}))))`;
const draggedShadow = `var(${cardTokens.draggedBoxShadow}, var(${surfaceTokens.elevation3Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(3)})))`;
const elevatedDraggedShadow = `var(${cardTokens.elevatedDraggedBoxShadow}, var(${cardTokens.draggedBoxShadow}, var(${surfaceTokens.elevation4Shadow}, var(${surfaceTokens.boxShadow}, ${elevationShadow(4)}))))`;
const rootStyles = {
  '--_card-disabled-background': `var(${cardTokens.disabledContainerColor}, ${color('surfaceContainerHighest')})`,
  'position': 'relative',
  'textAlign': 'start',
  'transition': `box-shadow ${motion('effects')}`,
  [`&.${cardClasses.elevated}, &.${cardClasses.outlined}` as const]: {
    '--_card-disabled-background': `var(${cardTokens.disabledContainerColor}, ${color('surface')})`,
  },
  [`${root}:has(${action}:focus-visible)` as const]: { boxShadow: restingShadow },
  [`${root}:where(.${cardClasses.elevated}):has(${action}:focus-visible)` as const]: {
    boxShadow: elevatedRestingShadow,
  },
  [`${root}:where(.${cardClasses.outlined}):has(${action}:focus-visible)` as const]: {
    borderColor: `var(${cardTokens.focusOutlineColor}, var(${surfaceTokens.outlineColor}, ${color('onSurface')}))`,
  },
  '@media (hover: hover)': {
    [`${root}:has(${action}:hover:where(:not(:focus-visible)))` as const]: { boxShadow: hoverShadow },
    [`${root}:where(.${cardClasses.elevated}):has(${action}:hover:where(:not(:focus-visible)))` as const]: {
      boxShadow: elevatedHoverShadow,
    },
  },
  [`${root}:has(${action}:active)` as const]: { boxShadow: restingShadow },
  [`${root}:where(.${cardClasses.elevated}):has(${action}:active)` as const]: {
    boxShadow: elevatedRestingShadow,
  },
  [`${root}.${cardClasses.dragged}` as const]: { boxShadow: draggedShadow },
  [`${root}.${cardClasses.dragged}:where(.${cardClasses.elevated})` as const]: {
    boxShadow: elevatedDraggedShadow,
  },
  '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
  '@media (forced-colors: active)': {
    [`${root}:is(.${cardClasses.filled}, .${cardClasses.elevated}, .${cardClasses.outlined})` as const]: {
      boxShadow: 'none',
      borderColor: 'CanvasText',
    },
  },
} satisfies StyleObject;

export const cardRoot = css`
  ${rootStyles}
`;
