'use client';

import { useRef, useState } from 'react';
import type { ComponentPropsWithRef, SyntheticEvent } from 'react';
import { Button, Calendar } from '@flaut-travel/react-md3e';

function CalendarSlotIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg {...props} data-calendar-custom-icon="">
      <path fill="currentColor" d="M6 11h12v2H6z" />
    </svg>
  );
}

export function CalendarSlotsDemo() {
  const [value, setValue] = useState('2024-02-29');
  const [selection, setSelection] = useState('');
  const [veto, setVeto] = useState(true);
  const [actions, setActions] = useState<string[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const dayRef = useRef<HTMLButtonElement>(null);

  const handleAction = (name: string, event: SyntheticEvent) => {
    setActions((previous) => [...previous, name]);

    if (veto) {
      event.preventDefault();
    }
  };

  return (
    <section>
      <h2>Calendar slot composition</h2>
      <Button slotProps={{ root: { onClick: () => setVeto((previous) => !previous) } }}>
        {veto ? 'Allow calendar slots' : 'Veto calendar slots'}
      </Button>
      <Button
        slotProps={{
          root: {
            onClick: () => {
              if (rootRef.current && nextRef.current && dayRef.current) {
                rootRef.current.setAttribute('data-slot-ref-checked', 'true');
                nextRef.current.setAttribute('data-slot-ref-checked', 'true');
                dayRef.current.setAttribute('data-slot-ref-checked', 'true');
              }
            },
          },
        }}
      >
        Check calendar slot refs
      </Button>
      <Calendar
        value={value}
        valueFormat="iso"
        today="2024-02-29"
        minDate="2023-01-01"
        maxDate="2026-12-31"
        views={['year', 'month', 'day']}
        shouldDisableDate={(day) => day.day === 14}
        shouldDisableMonth={(month) => month.month === 6}
        onChange={(day, state, view) => {
          setValue(day);
          setSelection(`${day}/${state}/${view}`);
        }}
        slots={{
          root: 'section',
          calendarHeader: 'header',
          grid: 'section',
          viewTransitionContainer: 'article',
          previousIconButton: 'button',
          nextIconButton: Button,
          switchViewButton: Button,
          leftArrowIcon: CalendarSlotIcon,
          rightArrowIcon: CalendarSlotIcon,
          switchViewIcon: CalendarSlotIcon,
          monthButton: Button,
          yearButton: Button,
        }}
        slotProps={{
          root: ({ currentMonth, view }) => ({
            'aria-label': 'Calendar slots',
            'data-slot-month': currentMonth.toString(),
            'data-slot-view': view,
            'className': 'calendar-slot-consumer-root',
            'ref': rootRef,
          }),
          calendarHeader: { 'data-calendar-slot-header': '' },
          grid: { 'data-calendar-slot-grid': '', 'aria-multiselectable': true },
          viewTransitionContainer: { 'data-calendar-slot-pages': '' },
          previousIconButton: { onClick: (event) => handleAction('previous', event) },
          nextIconButton: { ref: nextRef, onClick: (event) => handleAction('next', event) },
          switchViewButton: { onClick: (event) => handleAction('switch', event) },
          leftArrowIcon: { 'data-icon-name': 'Calendar previous icon' },
          rightArrowIcon: { 'data-icon-name': 'Calendar next icon' },
          switchViewIcon: { 'data-icon-name': 'Calendar view icon' },
          day: ({ day }) => ({
            ...(day.day === 29 ? { ref: dayRef } : {}),
            'data-slot-day': day.day,
            'onClick': (event) => handleAction('day', event),
          }),
          monthButton: ({ date, selected, disabled }) => ({
            'data-slot-date': date.toString(),
            'data-slot-selected': selected,
            'data-slot-disabled': disabled,
            'onClick': (event) => handleAction('month', event),
          }),
          yearButton: ({ date, selected, disabled }) => ({
            'data-slot-date': date.toString(),
            'data-slot-selected': selected,
            'data-slot-disabled': disabled,
            'onClick': (event) => handleAction('year', event),
            'onKeyDown': (event) => {
              if (veto && event.key === 'ArrowRight') {
                event.preventDefault();
              }
            },
          }),
        }}
      />
      <output data-testid="calendar-slot-actions">{actions.join(',')}</output>
      <output data-testid="calendar-slot-selection">{selection}</output>
    </section>
  );
}
