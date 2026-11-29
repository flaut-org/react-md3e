import type { CalendarDayProps } from '@flaut-travel/react-md3e';

export const hasRenderReplacement: 'render' extends keyof CalendarDayProps ? true : false = false;
export const hasComponentReplacement: 'component' extends keyof CalendarDayProps ? true : false = false;
export const hasAsReplacement: 'as' extends keyof CalendarDayProps ? true : false = false;
export const acceptsNativeHidden: Pick<CalendarDayProps, 'hidden'> = { hidden: true };
