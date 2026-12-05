import { css } from '@linaria/core';
import { componentValue } from '../../styles/component-value';
import type { StyleObject } from '../../styles/style-object.types';
import { calendarClasses } from '../calendar/calendar.classes';
import { dateEntryRoot } from '../date-entry/date-entry.styles';
import { createDatePickerPanelStyles } from '../date-picker-panel/date-picker-panel-recipe.styles';
import { popoverTokens } from '../popover/popover.tokens';
import { rangeCalendarClasses } from '../range-calendar/range-calendar.classes';
import { dateRangePickerClasses as classes } from './date-range-picker.classes';
import { dateRangePickerTokens as tokens } from './date-range-picker.tokens';

const fieldStyles = { gap: `var(${tokens.fieldGap}, 16px)` } satisfies StyleObject;
const entryStyles = { [`&.${classes.root}` as const]: fieldStyles } satisfies StyleObject;
const panelStyles = {
  ...createDatePickerPanelStyles(classes, tokens),
  [`&.${classes.docked}, &.${classes.docked}.${classes.calendarMode}.${classes.weekNumbers}` as const]: {
    inlineSize: componentValue([tokens.containerWidth, popoverTokens.width], 'fit-content', []),
    width: componentValue([tokens.containerWidth, popoverTokens.width], 'max-content', []),
    maxInlineSize: `var(${popoverTokens.maxWidth}, min(100vw - 16px, var(--available-width)))`,
  },
  [`&.${classes.modal} .${classes.content}` as const]: { overflow: 'auto', flexShrink: 1 },
  [`& .${classes.inputView} .${dateEntryRoot}` as const]: fieldStyles,
  [`& .${classes.monthNavigation}` as const]: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingInline: `var(${tokens.monthNavigationPaddingInline}, 12px)`,
  },
  [`& .${classes.monthNavigation}:dir(rtl) .${classes.previousMonthsIcon}, & .${classes.monthNavigation}:dir(rtl) .${classes.nextMonthsIcon}` as const]:
    { transform: 'scaleX(-1)' },
  [`&.${classes.modal} .${rangeCalendarClasses.root}` as const]: {
    flexDirection: 'column',
    alignItems: 'center',
    inlineSize: '100%',
  },
  [`&.${classes.modal} .${rangeCalendarClasses.root} > .${calendarClasses.root}` as const]: { maxInlineSize: '100%' },
  [`&.${classes.modal} .${rangeCalendarClasses.root} .${calendarClasses.previousIconButton}, &.${classes.modal} .${rangeCalendarClasses.root} .${calendarClasses.nextIconButton}` as const]:
    { visibility: 'hidden' },
} satisfies StyleObject;

export const dateRangePickerField = css`
  ${entryStyles}
`;

export const dateRangePickerPanel = css`
  ${panelStyles}
`;
