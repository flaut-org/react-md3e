'use client';

import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { DatePicker, DateRangePicker } from '@flaut-travel/react-md3e';
import type { DatePickerOwnerState } from '@flaut-travel/react-md3e';

function fitTrigger(id: string) {
  return ({ modal }: DatePickerOwnerState) => ({
    'data-testid': `open-fit-${id}`,
    'ref': (button: HTMLButtonElement | null) => button?.setAttribute('data-fit-trigger', modal ? 'modal' : 'docked'),
  });
}

function ForwardingPaper(props: ComponentPropsWithRef<'section'>) {
  return <section {...props} />;
}

/** Isolated public-package examples for calendar footprint/fallback regression checks. */
export function PickerFitDemo() {
  const [changes, setChanges] = useState(0);

  return (
    <section aria-label="Picker calendar fit">
      <h2>Complete calendar targets and compact input fallback</h2>
      <DatePicker
        label="Week fit modal"
        variant="modal"
        displayWeekNumber
        defaultValue="2024-02-29"
        today="2024-02-29"
        onChange={() => setChanges((count) => count + 1)}
        slotProps={{
          openPickerButton: fitTrigger('single-week'),
          layout: { 'data-testid': 'fit-single-week-paper' },
        }}
      />
      <DatePicker
        label="Week fit constrained"
        variant="modal"
        fullScreen={false}
        displayWeekNumber
        defaultValue="2024-02-29"
        today="2024-02-29"
        slotProps={{
          openPickerButton: fitTrigger('constrained-week'),
          layout: { 'data-testid': 'fit-constrained-week-paper' },
        }}
      />
      <DatePicker
        label="Week fit full screen"
        variant="modal"
        fullScreen
        displayWeekNumber
        defaultValue="2024-02-29"
        today="2024-02-29"
        slotProps={{
          openPickerButton: fitTrigger('fullscreen-week'),
          layout: { 'data-testid': 'fit-fullscreen-week-paper' },
        }}
      />
      <DatePicker
        label="Ordinary fit modal"
        variant="modal"
        defaultValue="2024-02-29"
        today="2024-02-29"
        slotProps={{
          openPickerButton: fitTrigger('single-ordinary'),
          layout: { 'data-testid': 'fit-single-ordinary-paper' },
        }}
      />
      <DatePicker
        label="Forwarding week fit full screen"
        variant="modal"
        fullScreen
        displayWeekNumber
        defaultValue="2024-02-29"
        today="2024-02-29"
        slots={{ layout: ForwardingPaper }}
        slotProps={{
          openPickerButton: fitTrigger('fullscreen-forwarding-week'),
          layout: { 'data-testid': 'fit-fullscreen-forwarding-week-paper' },
        }}
      />
      {[false, true].map((forwarding) => {
        const id = forwarding ? 'fullscreen-range-forwarding-week' : 'fullscreen-range-week';

        return (
          <DateRangePicker
            key={id}
            label={forwarding ? 'Forwarding week fit full screen range' : 'Week fit full screen range'}
            variant="modal"
            fullScreen
            displayWeekNumber
            defaultValue={['2024-02-29', '2024-03-04']}
            today="2024-02-29"
            slots={forwarding ? { layout: ForwardingPaper } : {}}
            slotProps={{
              openPickerButton: fitTrigger(id),
              layout: { 'data-testid': `fit-${id}-paper` },
            }}
          />
        );
      })}
      <DateRangePicker
        label="Week fit range"
        variant="docked"
        calendars={2}
        displayWeekNumber
        defaultValue={['2024-02-29', '2024-03-04']}
        today="2024-02-29"
        slotProps={{
          openPickerButton: fitTrigger('range-week'),
          layout: { 'data-testid': 'fit-range-week-paper' },
        }}
      />
      <p data-testid="picker-fit-changes">{changes}</p>
    </section>
  );
}
