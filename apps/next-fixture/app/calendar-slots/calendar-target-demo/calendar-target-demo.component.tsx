'use client';

import { useState } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Calendar } from '@flaut-travel/react-md3e/calendar';
import { RangeCalendar } from '@flaut-travel/react-md3e/range-calendar';

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-calendar-forwarded-target-root="" />;
}

/** Constrained authored scrollers retain the calendar's actual Material interaction targets. */
export function CalendarTargetDemo() {
  const [mode, setMode] = useState('default');
  const [width, setWidth] = useState('240');
  const [rangeWidth, setRangeWidth] = useState('240');
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');
  const [weekNumbers, setWeekNumbers] = useState(false);
  const [selected, setSelected] = useState('');
  const root = mode === 'native' ? 'section' : ForwardingRoot;

  return (
    <section>
      <h2>Calendar interaction targets in a narrow container</h2>
      <label>
        Target replacement
        <select aria-label="Target replacement" value={mode} onChange={(event) => setMode(event.target.value)}>
          <option value="default">Default</option>
          <option value="native">Native root and days</option>
          <option value="forwarding">Forwarding root</option>
        </select>
      </label>
      <label>
        Target parent width
        <select aria-label="Target parent width" value={width} onChange={(event) => setWidth(event.target.value)}>
          <option value="240">240px</option>
          <option value="360">360px</option>
        </select>
      </label>
      <label>
        Target direction
        <select
          aria-label="Target direction"
          value={direction}
          onChange={(event) => setDirection(event.target.value === 'rtl' ? 'rtl' : 'ltr')}
        >
          <option value="ltr">LTR</option>
          <option value="rtl">RTL</option>
        </select>
      </label>
      <label>
        <input type="checkbox" checked={weekNumbers} onChange={(event) => setWeekNumbers(event.target.checked)} />
        Target week numbers
      </label>
      <div
        dir={direction}
        data-testid="calendar-target-scroll"
        style={{ inlineSize: Number(width), maxInlineSize: '100%', overflowX: 'auto' }}
      >
        <Calendar
          key={`${mode}-${width}-${direction}-${weekNumbers}`}
          defaultValue="2024-02-07"
          today="2024-02-07"
          views={['day']}
          showDaysOutsideCurrentMonth
          displayWeekNumber={weekNumbers}
          valueFormat="iso"
          onChange={(next) => setSelected(next ?? '')}
          slots={mode === 'default' ? {} : { root, ...(mode === 'native' ? { day: 'button' } : {}) }}
          slotProps={{
            root: { 'aria-label': 'Constrained target calendar', 'data-testid': 'calendar-target-root' },
            ...(mode === 'native' ? { day: { style: { inlineSize: '100%', blockSize: 48, padding: 0 } } } : {}),
          }}
        />
      </div>
      <output data-testid="calendar-target-selection">{selected}</output>
      <h3>Shared range-calendar panel targets</h3>
      <label>
        Range target parent width
        <select
          aria-label="Range target parent width"
          value={rangeWidth}
          onChange={(event) => setRangeWidth(event.target.value)}
        >
          <option value="240">240px</option>
          <option value="840">840px</option>
        </select>
      </label>
      <div
        dir={direction}
        data-testid="calendar-range-target-scroll"
        style={{ inlineSize: Number(rangeWidth), maxInlineSize: '100%', overflowX: 'auto' }}
      >
        <RangeCalendar
          key={`${mode}-${rangeWidth}-${direction}-${weekNumbers}`}
          calendars={2}
          defaultValue={['2024-02-07', '2024-03-07']}
          today="2024-02-07"
          displayWeekNumber={weekNumbers}
          slots={mode === 'default' ? {} : { monthContainer: root }}
          slotProps={{ root: { 'aria-label': 'Constrained target range', 'data-testid': 'calendar-target-range' } }}
        />
      </div>
    </section>
  );
}
