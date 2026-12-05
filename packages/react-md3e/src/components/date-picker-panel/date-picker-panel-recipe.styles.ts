import { componentValue } from '../../styles/component-value';
import { color, motion, typography } from '../../styles/theme-tokens';
import type { StyleObject } from '../../styles/style-object.types';
import { dialogTokens } from '../dialog/dialog.tokens';
import { popoverTokens } from '../popover/popover.tokens';
import { typographyTokens } from '../typography/typography.tokens';

interface PanelClasses {
  readonly toolbar: string;
  readonly toolbarLabel: string;
  readonly headlineRow: string;
  readonly headline: string;
  readonly content: string;
  readonly inputView: string;
  readonly actionBar: string;
  readonly clearAction: string;
  readonly modal: string;
  readonly docked: string;
  readonly calendarMode: string;
  readonly fullScreen: string;
  readonly weekNumbers: string;
  readonly reduceAnimations: string;
}

interface PanelTokens {
  readonly containerColor: `--md-comp-${string}`;
  readonly color: `--md-comp-${string}`;
  readonly containerShape: `--md-comp-${string}`;
  readonly containerWidth: `--md-comp-${string}`;
  readonly toolbarMinHeight: `--md-comp-${string}`;
  readonly toolbarPadding: `--md-comp-${string}`;
  readonly headlineColor: `--md-comp-${string}`;
  readonly labelColor: `--md-comp-${string}`;
  readonly headlineGap: `--md-comp-${string}`;
  readonly headlineMinHeight: `--md-comp-${string}`;
  readonly inputPadding: `--md-comp-${string}`;
  readonly actionGap: `--md-comp-${string}`;
  readonly actionPadding: `--md-comp-${string}`;
}

/** Refine dynamic selector keys without widening the checked declaration values. */
function panelParts<const Rules extends StyleObject>(
  rules: Readonly<Record<`&${string}`, Rules>>,
): Readonly<Record<`&${string}`, Rules>> {
  return rules;
}

/** Build-only shared recipe. Each public picker extracts selectors using its own literal maps. */
export function createDatePickerPanelStyles(classes: PanelClasses, tokens: PanelTokens) {
  const label = typography('labelLarge');
  const width = 'var(--md-date-picker-container-width, 360px)';
  const weekWidth = 'var(--md-date-picker-container-width, 408px)';
  const shape = 'var(--md-date-picker-container-shape, var(--md-sys-shape-corner-extra-large, 28px))';
  const container = `var(--md-date-picker-container-color, ${color('surfaceContainerHigh')})`;
  const reducedMotionStyles = panelParts({
    [`& .${classes.inputView}`]: { animation: 'none' },
  });

  const selectors = panelParts({
    [`&.${classes.modal}`]: {
      backgroundColor: componentValue([tokens.containerColor, dialogTokens.containerColor], container, []),
      color: componentValue([tokens.color, dialogTokens.color], color('onSurface'), []),
      borderRadius: componentValue([tokens.containerShape, dialogTokens.borderRadius], shape, []),
      inlineSize: componentValue([tokens.containerWidth, dialogTokens.width], width, []),
    },
    [`&.${classes.docked}`]: {
      backgroundColor: componentValue([tokens.containerColor, popoverTokens.containerColor], container, []),
      color: componentValue([tokens.color, popoverTokens.color], color('onSurface'), []),
      borderRadius: componentValue([tokens.containerShape, popoverTokens.borderRadius], shape, []),
      inlineSize: componentValue([tokens.containerWidth, popoverTokens.width], width, []),
      maxInlineSize: `var(${popoverTokens.maxWidth}, min(100vw - 16px, var(--available-width)))`,
      maxBlockSize: `var(${popoverTokens.maxHeight}, none)`,
      overflow: 'visible',
    },
    [`&.${classes.calendarMode}.${classes.weekNumbers}:where(:not(.${classes.fullScreen}))`]: {
      inlineSize: `var(${tokens.containerWidth}, ${weekWidth})`,
    },
    [`&.${classes.calendarMode}.${classes.weekNumbers}:where(:not(.${classes.fullScreen})).${classes.modal}`]: {
      inlineSize: componentValue([tokens.containerWidth, dialogTokens.width], weekWidth, []),
    },
    [`&.${classes.calendarMode}.${classes.weekNumbers}:where(:not(.${classes.fullScreen})).${classes.docked}`]: {
      inlineSize: componentValue([tokens.containerWidth, popoverTokens.width], weekWidth, []),
    },
    [`&.${classes.fullScreen}`]: {
      inlineSize: '100%',
      maxInlineSize: 'none',
      borderRadius: `var(${dialogTokens.fullScreenBorderRadius}, 0px)`,
    },
    [`& .${classes.toolbar}`]: {
      boxSizing: 'border-box',
      flexShrink: 0,
      minBlockSize: `var(${tokens.toolbarMinHeight}, var(--md-date-picker-header-height, 120px))`,
      padding: `var(${tokens.toolbarPadding}, 16px 24px 12px)`,
    },
    [`& .${classes.headlineRow}`]: {
      display: 'flex',
      alignItems: 'center',
      gap: `var(${tokens.headlineGap}, 8px)`,
      minBlockSize: `var(${tokens.headlineMinHeight}, 48px)`,
    },
    [`& .${classes.headline}`]: {
      flex: '1 1 0',
      minInlineSize: 0,
      color: componentValue(
        [typographyTokens.color, tokens.headlineColor, tokens.color],
        `var(--md-date-picker-headline-color, ${color('onSurface')})`,
        [],
      ),
    },
    [`& .${classes.toolbarLabel}`]: {
      fontFamily: `var(${typographyTokens.fontFamily}, ${label.fontFamily})`,
      fontSize: `var(${typographyTokens.fontSize}, ${label.fontSize})`,
      lineHeight: `var(${typographyTokens.lineHeight}, ${label.lineHeight})`,
      fontWeight: `var(${typographyTokens.fontWeight}, ${label.fontWeight})`,
      letterSpacing: `var(${typographyTokens.letterSpacing}, ${label.letterSpacing})`,
      color: componentValue([typographyTokens.color, tokens.labelColor, tokens.color], color('onSurfaceVariant'), []),
    },
    [`& .${classes.content}`]: {
      minBlockSize: 0,
      overflowY: 'auto',
      overscrollBehavior: 'contain',
      flex: '1 1 auto',
      outline: 'none',
    },
    [`&.${classes.docked} .${classes.content}, &.${classes.calendarMode} .${classes.content}`]: {
      overflow: 'visible',
      flexShrink: 0,
    },
    [`& .${classes.inputView}`]: {
      padding: `var(${tokens.inputPadding}, 24px)`,
      animation: `md3-picker-input-enter ${motion('effects')}`,
    },
    [`& .${classes.inputView}[hidden]`]: { display: 'none' },
    [`& .${classes.actionBar}`]: {
      display: 'flex',
      flexShrink: 0,
      alignItems: 'center',
      justifyContent: 'flex-end',
      gap: `var(${tokens.actionGap}, 8px)`,
      padding: `var(${tokens.actionPadding}, 8px 12px 12px)`,
    },
    [`& .${classes.clearAction}`]: { marginInlineEnd: 'auto' },
    [`&.${classes.reduceAnimations} .${classes.inputView}`]: { animation: 'none' },
    [`&.${classes.reduceAnimations}`]: { transition: 'none' },
  } as const);

  return {
    'boxSizing': 'border-box',
    'backgroundColor': `var(${tokens.containerColor}, ${container})`,
    'color': `var(${tokens.color}, ${color('onSurface')})`,
    'borderRadius': `var(${tokens.containerShape}, ${shape})`,
    'inlineSize': `var(${tokens.containerWidth}, ${width})`,
    'maxInlineSize': '100%',
    'minInlineSize': 0,
    ...selectors,
    '@media (prefers-reduced-motion: reduce)': reducedMotionStyles,
    '@keyframes md3-picker-input-enter': { from: { opacity: 0 }, to: { opacity: 1 } },
    '@media (forced-colors: active)': { border: '1px solid CanvasText' },
  } satisfies StyleObject;
}
