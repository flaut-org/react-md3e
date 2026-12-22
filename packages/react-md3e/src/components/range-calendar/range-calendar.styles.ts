import { css } from '@linaria/core';
import { nativeHidden } from '../../styles/native-hidden';
import { calendarClasses } from '../calendar/calendar.classes';
import { calendarTokens } from '../calendar/calendar.tokens';
import { calendarDayTokens } from '../calendar/calendar-day/calendar-day.tokens';
import { rangeCalendarClasses } from './range-calendar.classes';
import { rangeCalendarTokens } from './range-calendar.tokens';
import type { StyleObject } from '../../styles/style-object.types';

const headerControlSize = `var(${rangeCalendarTokens.headerControlSize}, var(${calendarDayTokens.targetSize}, var(${calendarTokens.cellSize}, var(--_calendar-target-size, 48px))))`;

const rootStyles = {
  ...nativeHidden,
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  inlineSize: 'fit-content',
  maxInlineSize: `var(${rangeCalendarTokens.maxInlineSize}, 100%)`,
  columnGap: `var(${rangeCalendarTokens.columnGap}, var(${rangeCalendarTokens.gap}, 0px))`,
  rowGap: `var(${rangeCalendarTokens.rowGap}, var(${rangeCalendarTokens.gap}, 0px))`,
  [`& > .${rangeCalendarClasses.monthContainer}` as const]: { flexShrink: 0 },
  [`&.${rangeCalendarClasses.multipleCalendars} > .${rangeCalendarClasses.monthContainer} .${rangeCalendarClasses.calendarHeader}` as const]:
    {
      gridTemplateColumns: `${headerControlSize} minmax(0, 1fr) ${headerControlSize}`,
      paddingInlineStart: `var(${rangeCalendarTokens.headerPaddingInlineStart}, var(${calendarTokens.headerPaddingInlineStart}, 0px))`,
    },
  [`&.${rangeCalendarClasses.multipleCalendars} > .${rangeCalendarClasses.monthContainer} .${calendarClasses.heading}` as const]:
    {
      gridColumn: 2,
      textAlign: 'center',
    },
  [`&.${rangeCalendarClasses.multipleCalendars} > .${rangeCalendarClasses.monthContainer} .${rangeCalendarClasses.previousIconButton}` as const]:
    {
      gridColumn: 1,
    },
  [`& > .${rangeCalendarClasses.monthContainer}:not(:first-child) .${rangeCalendarClasses.previousIconButton}` as const]:
    {
      visibility: 'hidden',
    },
  [`& > .${rangeCalendarClasses.monthContainer}:not(:last-child) .${rangeCalendarClasses.nextIconButton}` as const]: {
    visibility: 'hidden',
  },
  [`&.${rangeCalendarClasses.dragging}` as const]: { userSelect: 'none', cursor: 'grabbing' },
} satisfies StyleObject;

export const rangeCalendarRoot = css`
  ${rootStyles}
`;
