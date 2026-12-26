import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { color, motion, typography } from '../../styles/theme-tokens';
import { componentValue } from '../../styles/component-value';
import type { StyleObject } from '../../styles/style-object.types';
import { calendarClasses } from './calendar.classes';
import { calendarTokens } from './calendar.tokens';
import { calendarDayClasses } from './calendar-day/calendar-day.classes';
import { calendarDayTokens } from './calendar-day/calendar-day.tokens';

function calendarTypography(role: 'bodyLarge' | 'labelLarge' | 'labelSmall', heading = false) {
  const defaults = typography(role);

  return {
    fontFamily: componentValue(
      heading ? [calendarTokens.headingFontFamily, calendarTokens.fontFamily] : [calendarTokens.fontFamily],
      defaults.fontFamily,
      [],
    ),
    fontSize: componentValue(
      heading ? [calendarTokens.headingFontSize, calendarTokens.fontSize] : [calendarTokens.fontSize],
      defaults.fontSize,
      [],
    ),
    lineHeight: componentValue(
      heading ? [calendarTokens.headingLineHeight, calendarTokens.lineHeight] : [calendarTokens.lineHeight],
      defaults.lineHeight,
      [],
    ),
    fontWeight: componentValue(
      heading ? [calendarTokens.headingFontWeight, calendarTokens.fontWeight] : [calendarTokens.fontWeight],
      defaults.fontWeight,
      [],
    ),
    letterSpacing: componentValue(
      heading ? [calendarTokens.headingLetterSpacing, calendarTokens.letterSpacing] : [calendarTokens.letterSpacing],
      defaults.letterSpacing,
      [],
    ),
  } satisfies StyleObject;
}

const targetSize = 'var(--_calendar-target-size, 48px)';
const indicatorSize = 'var(--_calendar-day-size, 40px)';
const indicatorInset = `calc((${targetSize} - ${indicatorSize}) / 2)`;
const viewBlockSize = `calc(7 * ${targetSize})`;
const iconSelector =
  `& .${calendarClasses.leftArrowIcon}, & .${calendarClasses.rightArrowIcon}, & .${calendarClasses.switchViewIcon}` as const;
const arrowSelector = `.${calendarClasses.leftArrowIcon}, .${calendarClasses.rightArrowIcon}` as const;
const choiceSelector = `& .${calendarClasses.monthButton}, & .${calendarClasses.yearButton}` as const;
const focusOutline = `var(${calendarTokens.focusRingWidth}, 3px) solid var(${calendarTokens.focusRingColor}, ${color('secondary')})`;

const rootStyles = {
  ...calendarTypography('bodyLarge'),
  '--_calendar-target-size': componentValue([calendarDayTokens.targetSize, calendarTokens.cellSize], '48px', []),
  '--_calendar-day-size': componentValue(
    [calendarDayTokens.indicatorSize, calendarTokens.cellIndicatorSize],
    '40px',
    [],
  ),
  '--_calendar-padding': `var(${calendarTokens.padding}, 12px)`,
  '--_calendar-columns': '7',
  '--_calendar-inline-size': `var(${calendarTokens.containerInlineSize}, calc(var(--_calendar-columns) * ${targetSize} + 2 * var(--_calendar-padding)))`,
  'boxSizing': 'border-box',
  'inlineSize': 'var(--_calendar-inline-size)',
  'maxInlineSize': '100%',
  'padding': 'var(--_calendar-padding)',
  'color': `var(${calendarTokens.color}, ${color('onSurface')})`,
  'colorScheme': 'inherit',
  [`&.${calendarClasses.root}` as const]: { minInlineSize: 'var(--_calendar-inline-size)' },
  [`&.${calendarClasses.root}.${calendarClasses.weekNumbers}` as const]: { '--_calendar-columns': '8' },
  '& *, & *::before, & *::after': { boxSizing: 'border-box' },
  [`&&[dir='rtl'] :is(${arrowSelector})` as const]: { transform: 'scaleX(-1)' },
  [`&&[dir='ltr'] :is(${arrowSelector})` as const]: { transform: 'scaleX(1)' },
} satisfies StyleObject;

const headerStyles = {
  'display': 'grid',
  'gridTemplateColumns': `minmax(0, 1fr) ${targetSize} ${targetSize}`,
  'alignItems': 'center',
  'minBlockSize': `var(${calendarTokens.headerMinBlockSize}, 56px)`,
  'paddingInlineStart': `var(${calendarTokens.headerPaddingInlineStart}, 12px)`,
  'gap': `var(${calendarTokens.headerGap}, 4px)`,
  '& > *': { gridRow: 1 },
  [`& .${calendarClasses.heading}` as const]: {
    ...calendarTypography('labelLarge', true),
    gridColumn: 1,
    minInlineSize: 0,
    color: componentValue([calendarTokens.headingColor, calendarTokens.color], color('onSurface'), []),
  },
  [`& .${calendarClasses.previousIconButton}` as const]: { gridColumn: 2 },
  [`& .${calendarClasses.nextIconButton}` as const]: { gridColumn: 3 },
  [`& .${calendarClasses.switchViewButton}` as const]: {
    ...calendarTypography('labelLarge', true),
    'display': 'inline-flex',
    'alignItems': 'center',
    'gap': `var(${calendarTokens.switchViewGap}, 8px)`,
    'minBlockSize': targetSize,
    'padding': '8px',
    'marginInlineStart': '-8px',
    'border': 0,
    'borderRadius': `var(${calendarTokens.switchViewShape}, 20px)`,
    'background': 'transparent',
    'color': componentValue([calendarTokens.headingColor, calendarTokens.color], color('onSurfaceVariant'), []),
    'cursor': 'pointer',
    '&:hover': {
      backgroundColor: `var(${calendarTokens.switchViewHoverColor}, color-mix(in srgb, ${color('onSurfaceVariant')} 8%, transparent))`,
    },
    '&:focus-visible': { outline: focusOutline, outlineOffset: '2px' },
    '&:disabled': { cursor: 'default', opacity: `var(${calendarTokens.disabledOpacity}, 0.38)` },
  },
  [iconSelector]: {
    inlineSize: `var(${calendarTokens.iconSize}, 24px)`,
    blockSize: `var(${calendarTokens.iconSize}, 24px)`,
    flexShrink: 0,
  },
  [`& :is(${arrowSelector}):dir(rtl)` as const]: { transform: 'scaleX(-1)' },
} satisfies StyleObject;

const weekdaysStyles = {
  ...calendarTypography('bodyLarge'),
  display: 'grid',
  gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
  alignItems: 'center',
  blockSize: targetSize,
  textAlign: 'center',
  color: componentValue([calendarTokens.weekdayColor, calendarTokens.color], color('onSurface'), []),
  [`&.${calendarClasses.weekNumbers}` as const]: { gridTemplateColumns: 'repeat(8, minmax(0, 1fr))' },
  [`& .${calendarClasses.weekNumber}` as const]: {
    ...calendarTypography('labelSmall'),
    color: componentValue([calendarTokens.weekNumberColor, calendarTokens.color], color('onSurfaceVariant'), []),
  },
} satisfies StyleObject;

const previewIndexStyles = Object.fromEntries(
  Array.from({ length: 8 }, (_, index) => [
    [
      `& .${calendarClasses.weekRow}[data-preview-first='${index}']`,
      { '--_calendar-preview-first': String(index) } satisfies StyleObject,
    ],
    [
      `& .${calendarClasses.weekRow}[data-preview-last='${index}']`,
      { '--_calendar-preview-last': String(index) } satisfies StyleObject,
    ],
  ]).flat(),
) as Record<`&${string}`, StyleObject>;

const tableStyles = {
  'display': 'block',
  'inlineSize': '100%',
  [`& .${calendarClasses.tableBody}` as const]: { display: 'block' },
  [`& .${calendarClasses.weekRow} > .${calendarClasses.weekNumber}` as const]: {
    blockSize: targetSize,
    padding: 0,
    textAlign: 'center',
  },
  [`& .${calendarClasses.dayCell}` as const]: {
    position: 'relative',
    blockSize: targetSize,
    padding: 0,
    textAlign: 'center',
    isolation: 'isolate',
  },
  [`& .${calendarClasses.weekNumber}` as const]: {
    ...calendarTypography('labelSmall'),
    color: componentValue([calendarTokens.weekNumberColor, calendarTokens.color], color('onSurfaceVariant'), []),
  },
  [`& .${calendarClasses.dayCell}.${calendarClasses.cellInRange}::before` as const]: {
    content: '""',
    position: 'absolute',
    insetBlockStart: indicatorInset,
    insetInline: 0,
    blockSize: indicatorSize,
    backgroundColor: `var(${calendarTokens.rangeContainerColor}, ${color('secondaryContainer')})`,
    zIndex: -1,
  },
  [`& .${calendarClasses.dayCell}.${calendarClasses.cellRangeStart}::before` as const]: { insetInlineStart: '50%' },
  [`& .${calendarClasses.dayCell}.${calendarClasses.cellRangeEnd}::before` as const]: { insetInlineEnd: '50%' },
  [`& .${calendarClasses.dayCell}.${calendarClasses.cellRangeStart}.${calendarClasses.cellRangeEnd}::before` as const]:
    {
      display: 'none',
    },
  '--_calendar-columns': '7',
  [`&.${calendarClasses.weekNumbers}` as const]: { '--_calendar-columns': '8' },
  ...previewIndexStyles,
  [`& .${calendarClasses.weekRow}` as const]: {
    position: 'relative',
    display: 'grid',
    gridTemplateColumns: 'repeat(var(--_calendar-columns), minmax(0, 1fr))',
  },
  [`& .${calendarClasses.weekRow}.${calendarClasses.previewRow}::after` as const]: {
    content: '""',
    position: 'absolute',
    insetBlockStart: indicatorInset,
    blockSize: indicatorSize,
    insetInlineStart: 'calc(100% * var(--_calendar-preview-first) / var(--_calendar-columns))',
    insetInlineEnd:
      'calc(100% * (var(--_calendar-columns) - var(--_calendar-preview-last) - 1) / var(--_calendar-columns))',
    borderBlock: `1px dashed var(${calendarTokens.previewColor}, ${color('outline')})`,
    pointerEvents: 'none',
    zIndex: 1,
  },
  [`& .${calendarClasses.weekRow}.${calendarClasses.previewStart}::after` as const]: {
    insetInlineStart: `calc(100% * (var(--_calendar-preview-first) + 0.5) / var(--_calendar-columns) - ${indicatorSize} / 2)`,
    borderInlineStart: `1px dashed var(${calendarTokens.previewColor}, ${color('outline')})`,
    borderStartStartRadius: `calc(${indicatorSize} / 2)`,
    borderEndStartRadius: `calc(${indicatorSize} / 2)`,
  },
  [`& .${calendarClasses.weekRow}.${calendarClasses.previewEnd}::after` as const]: {
    insetInlineEnd: `calc(100% * (var(--_calendar-columns) - var(--_calendar-preview-last) - 0.5) / var(--_calendar-columns) - ${indicatorSize} / 2)`,
    borderInlineEnd: `1px dashed var(${calendarTokens.previewColor}, ${color('outline')})`,
    borderStartEndRadius: `calc(${indicatorSize} / 2)`,
    borderEndEndRadius: `calc(${indicatorSize} / 2)`,
  },
  [`& .${calendarClasses.weekRow}.${calendarClasses.previewStart}.${calendarClasses.previewStartSelected}::after` as const]:
    {
      insetInlineStart: 'calc(100% * (var(--_calendar-preview-first) + 0.5) / var(--_calendar-columns))',
      borderInlineStart: 0,
      borderStartStartRadius: 0,
      borderEndStartRadius: 0,
    },
  [`& .${calendarClasses.weekRow}.${calendarClasses.previewEnd}.${calendarClasses.previewEndSelected}::after` as const]:
    {
      insetInlineEnd:
        'calc(100% * (var(--_calendar-columns) - var(--_calendar-preview-last) - 0.5) / var(--_calendar-columns))',
      borderInlineEnd: 0,
      borderStartEndRadius: 0,
      borderEndEndRadius: 0,
    },
  '@media (forced-colors: active)': {
    [`& .${calendarClasses.dayCell}.${calendarClasses.cellInRange}::before` as const]: {
      backgroundColor: 'Highlight',
      opacity: 0.25,
      forcedColorAdjust: 'none',
    },
    [`& .${calendarClasses.weekRow}.${calendarClasses.previewRow}::after` as const]: { borderColor: 'CanvasText' },
  },
} satisfies StyleObject;

const dayTypography = typography('bodyLarge');
const dayTargetSize = 'var(--_calendar-day-effective-target-size)';
const dayIndicatorSize = 'var(--_calendar-day-effective-indicator-size)';
const dayIndicatorInset = `calc((${dayTargetSize} - ${dayIndicatorSize}) / 2)`;
const dayUnavailable = `:is(:disabled, [data-disabled], .${calendarDayClasses.disabled})` as const;
const daySelectedContainerColor = componentValue(
  [calendarDayTokens.selectedContainerColor, calendarDayTokens.containerColor],
  color('primary'),
  [],
);
const dayFocusRingWidth = componentValue([calendarDayTokens.focusRingWidth, calendarTokens.focusRingWidth], '3px', []);

const dayStyles = {
  ...nativeHidden,
  '--_calendar-day-effective-target-size': componentValue(
    [calendarDayTokens.targetSize, calendarTokens.cellSize],
    targetSize,
    [],
  ),
  '--_calendar-day-effective-indicator-size': componentValue(
    [calendarDayTokens.indicatorSize, calendarTokens.cellIndicatorSize],
    indicatorSize,
    [],
  ),
  'fontFamily': componentValue([calendarDayTokens.fontFamily, calendarTokens.fontFamily], dayTypography.fontFamily, []),
  'fontSize': componentValue([calendarDayTokens.fontSize, calendarTokens.fontSize], dayTypography.fontSize, []),
  'lineHeight': componentValue([calendarDayTokens.lineHeight, calendarTokens.lineHeight], dayTypography.lineHeight, []),
  'fontWeight': componentValue([calendarDayTokens.fontWeight, calendarTokens.fontWeight], dayTypography.fontWeight, []),
  'letterSpacing': componentValue(
    [calendarDayTokens.letterSpacing, calendarTokens.letterSpacing],
    dayTypography.letterSpacing,
    [],
  ),
  'position': 'relative',
  'display': 'inline-flex',
  'alignItems': 'center',
  'justifyContent': 'center',
  'isolation': 'isolate',
  'inlineSize': '100%',
  'blockSize': dayTargetSize,
  'padding': 0,
  'border': 0,
  'borderRadius': `calc(${dayTargetSize} / 2)`,
  'appearance': 'none',
  'background': 'transparent',
  'color': componentValue([calendarDayTokens.color, calendarTokens.color], color('onSurface'), []),
  'cursor': 'pointer',
  'touchAction': 'manipulation',
  'WebkitTapHighlightColor': 'transparent',
  '&::before, &::after': {
    content: '""',
    position: 'absolute',
    insetBlockStart: dayIndicatorInset,
    insetInlineStart: `calc(50% - ${dayIndicatorSize} / 2)`,
    inlineSize: dayIndicatorSize,
    blockSize: dayIndicatorSize,
    borderRadius: `var(${calendarDayTokens.indicatorShape}, var(--md-sys-shape-corner-full, 9999px))`,
    zIndex: -1,
  },
  '&::before': {
    backgroundColor: `var(${calendarDayTokens.containerColor}, transparent)`,
    transition: `border-color ${motion('effects')}`,
  },
  '&::after': {
    backgroundColor: `var(${calendarDayTokens.stateLayerColor}, currentColor)`,
    opacity: 0,
    transition: `opacity ${motion('effects')}`,
  },
  [`&.${calendarDayClasses.outsideCurrentMonth}` as const]: {
    color: componentValue(
      [calendarDayTokens.outsideMonthColor, calendarDayTokens.color, calendarTokens.color],
      color('onSurfaceVariant'),
      [],
    ),
  },
  [`&.${calendarDayClasses.inRange}` as const]: {
    color: componentValue(
      [calendarDayTokens.inRangeColor, calendarDayTokens.color, calendarTokens.color],
      color('onSecondaryContainer'),
      [],
    ),
  },
  [`&.${calendarDayClasses.today}::before` as const]: {
    border: `var(${calendarDayTokens.todayOutlineWidth}, 1px) solid ${componentValue(
      [
        calendarDayTokens.todayOutlineColor,
        calendarDayTokens.todayColor,
        calendarDayTokens.color,
        calendarTokens.color,
      ],
      color('primary'),
      [],
    )}`,
  },
  [`&.${calendarDayClasses.today}` as const]: {
    color: componentValue(
      [calendarDayTokens.todayColor, calendarDayTokens.color, calendarTokens.color],
      color('primary'),
      [],
    ),
  },
  [`&.${calendarDayClasses.selected}` as const]: {
    color: componentValue(
      [calendarDayTokens.selectedColor, calendarDayTokens.color, calendarTokens.color],
      color('onPrimary'),
      [],
    ),
  },
  [`&.${calendarDayClasses.selected}::before` as const]: {
    backgroundColor: daySelectedContainerColor,
    borderColor: daySelectedContainerColor,
  },
  [`&:hover:not(${dayUnavailable})::after` as const]: { opacity: `var(${calendarDayTokens.hoverOpacity}, 0.08)` },
  [`&:active:not(${dayUnavailable})::after` as const]: { opacity: `var(${calendarDayTokens.pressedOpacity}, 0.12)` },
  '&:focus-visible': {
    outline: `${dayFocusRingWidth} solid ${componentValue(
      [calendarDayTokens.focusRingColor, calendarDayTokens.color, calendarTokens.focusRingColor, calendarTokens.color],
      color('secondary'),
      [],
    )}`,
    outlineOffset: `calc(${dayFocusRingWidth} * -1)`,
  },
  [`&${dayUnavailable}` as const]: {
    color: componentValue(
      [calendarDayTokens.disabledColor, calendarDayTokens.color, calendarTokens.color],
      `color-mix(in srgb, ${color('onSurface')} 38%, transparent)`,
      [],
    ),
    cursor: 'default',
  },
  [`&${dayUnavailable}.${calendarDayClasses.selected}::before` as const]: {
    backgroundColor: componentValue(
      [calendarDayTokens.disabledSelectedContainerColor, calendarDayTokens.containerColor],
      `color-mix(in srgb, ${color('onSurface')} 12%, transparent)`,
      [],
    ),
  },
  '@media (prefers-reduced-motion: reduce)': { '&::before, &::after': { transition: 'none' } },
  '@media (forced-colors: active)': {
    'color': 'ButtonText',
    [`&.${calendarDayClasses.today}::before` as const]: { borderColor: 'ButtonText' },
    [`&.${calendarDayClasses.selected}` as const]: { color: 'HighlightText', forcedColorAdjust: 'none' },
    [`&.${calendarDayClasses.selected}::before` as const]: { backgroundColor: 'Highlight', forcedColorAdjust: 'none' },
    '&:focus-visible': { outlineColor: 'Highlight' },
    [`&${dayUnavailable}` as const]: { color: 'GrayText' },
  },
} satisfies StyleObject;

const choicesStyles = {
  '--_calendar-choice-width': `var(${calendarTokens.choiceIndicatorWidth}, 72px)`,
  '--_calendar-choice-height': `var(${calendarTokens.choiceIndicatorHeight}, 36px)`,
  'position': 'relative',
  'display': 'grid',
  'gridTemplateColumns': 'repeat(3, minmax(0, 1fr))',
  'gap': `var(${calendarTokens.choiceRowGap}, 4px) var(${calendarTokens.choiceColumnGap}, 8px)`,
  'maxBlockSize': viewBlockSize,
  'blockSize': viewBlockSize,
  'overflowY': 'auto',
  'scrollPaddingBlock': '12px',
  'padding': `var(${calendarTokens.choicePadding}, 8px)`,
  [`&.${calendarClasses.fourColumns}` as const]: { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
  [choiceSelector]: {
    ...calendarTypography('bodyLarge'),
    'position': 'relative',
    'isolation': 'isolate',
    'minBlockSize': targetSize,
    'padding': '4px',
    'border': 0,
    'borderRadius': `calc(${targetSize} / 2)`,
    'background': 'transparent',
    'color': componentValue([calendarTokens.choiceColor, calendarTokens.color], color('onSurfaceVariant'), []),
    'cursor': 'pointer',
    '&::before': {
      content: '""',
      position: 'absolute',
      insetBlockStart: 'calc(50% - var(--_calendar-choice-height) / 2)',
      insetInlineStart: 'calc(50% - var(--_calendar-choice-width) / 2)',
      inlineSize: 'var(--_calendar-choice-width)',
      blockSize: 'var(--_calendar-choice-height)',
      borderRadius: `var(${calendarTokens.choiceIndicatorShape}, calc(var(--_calendar-choice-height) / 2))`,
      zIndex: -1,
      transition: `background-color ${motion('effects')}`,
    },
    "&[aria-checked='true']": {
      color: componentValue([calendarTokens.choiceSelectedColor, calendarTokens.color], color('onPrimary'), []),
    },
    "&[aria-checked='true']::before": {
      backgroundColor: `var(${calendarTokens.choiceSelectedContainerColor}, ${color('primary')})`,
    },
    '&:hover:not(:disabled)': {
      color: componentValue([calendarTokens.choiceHoverColor, calendarTokens.color], color('onSecondaryContainer'), []),
    },
    '&:hover:not(:disabled)::before': {
      backgroundColor: `var(${calendarTokens.choiceHoverContainerColor}, ${color('secondaryContainer')})`,
    },
    '&:focus-visible': {
      outline: focusOutline,
      outlineOffset: `calc(var(${calendarTokens.focusRingWidth}, 3px) * -1)`,
    },
    '&:disabled': { opacity: `var(${calendarTokens.disabledOpacity}, 0.38)`, cursor: 'default' },
  },
  '@media (prefers-reduced-motion: reduce)': {
    [`& .${calendarClasses.monthButton}::before, & .${calendarClasses.yearButton}::before` as const]: {
      transition: 'none',
    },
  },
  '@media (forced-colors: active)': {
    [`& .${calendarClasses.monthButton}[aria-checked='true'], & .${calendarClasses.yearButton}[aria-checked='true']` as const]:
      {
        color: 'HighlightText',
        forcedColorAdjust: 'none',
      },
    [`& .${calendarClasses.monthButton}[aria-checked='true']::before, & .${calendarClasses.yearButton}[aria-checked='true']::before` as const]:
      {
        backgroundColor: 'Highlight',
        forcedColorAdjust: 'none',
      },
    [`& .${calendarClasses.monthButton}:focus-visible, & .${calendarClasses.yearButton}:focus-visible` as const]: {
      outlineColor: 'Highlight',
    },
  },
} satisfies StyleObject;

const transitionStyles = {
  'display': 'grid',
  'position': 'relative',
  'overflow': 'clip',
  '--_calendar-travel': '100%',
  [`&.${calendarClasses.transitionBackward}:not([data-slide-rtl]), &.${calendarClasses.transitionForward}[data-slide-rtl]` as const]:
    { '--_calendar-travel': '-100%' },
  [`& > .${calendarClasses.currentView}, & > .${calendarClasses.previousView}` as const]: {
    position: 'relative',
    gridArea: '1 / 1',
    minInlineSize: 0,
  },
  [`& .${calendarClasses.dayView}` as const]: { minBlockSize: `calc(6 * ${targetSize})` },
  [`&:where(.${calendarClasses.transitionActive}) > .${calendarClasses.currentView}` as const]: {
    animation: `md3-calendar-enter var(${calendarTokens.slideDuration}, var(--md-calendar-slide-duration, 375ms)) var(${calendarTokens.slideEasing}, var(--md-calendar-slide-easing, cubic-bezier(0.35, 0.8, 0.4, 1))) both`,
  },
  [`& > .${calendarClasses.previousView}` as const]: {
    position: 'absolute',
    insetBlockStart: 0,
    insetInlineStart: 0,
    inlineSize: '100%',
    pointerEvents: 'none',
    animation: `md3-calendar-exit var(${calendarTokens.slideDuration}, var(--md-calendar-slide-duration, 375ms)) var(${calendarTokens.slideEasing}, var(--md-calendar-slide-easing, cubic-bezier(0.35, 0.8, 0.4, 1))) both`,
  },
  [`&.${calendarClasses.reduceAnimations} > .${calendarClasses.currentView}` as const]: { animation: 'none' },
  [`&.${calendarClasses.reduceAnimations} > .${calendarClasses.previousView}` as const]: { display: 'none' },
  '@media (prefers-reduced-motion: reduce)': {
    [`& > .${calendarClasses.currentView}` as const]: { animation: 'none' },
    [`& > .${calendarClasses.previousView}` as const]: { display: 'none' },
  },
  '@keyframes md3-calendar-enter': {
    from: { transform: 'translateX(var(--_calendar-travel))' },
    to: { transform: 'translateX(0)' },
  },
  '@keyframes md3-calendar-exit': {
    from: { transform: 'translateX(0)' },
    to: { transform: 'translateX(calc(var(--_calendar-travel) * -1))' },
  },
} satisfies StyleObject;

const loadingStyles = { display: 'grid', minBlockSize: viewBlockSize, placeItems: 'center' } satisfies StyleObject;

export const calendarRoot = css`
  ${rootStyles}
`;
export const calendarHeader = css`
  ${headerStyles}
`;
export const calendarTable = css`
  ${tableStyles}
`;
export const calendarWeekdays = css`
  ${weekdaysStyles}
`;
export const calendarDay = css`
  ${dayStyles}
`;
export const calendarChoices = css`
  ${choicesStyles}
`;
export const calendarTransition = css`
  ${transitionStyles}
`;
export const calendarLoading = css`
  ${loadingStyles}
`;
