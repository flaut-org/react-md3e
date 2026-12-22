'use client';

import { useRef, useState } from 'react';
import { Button, Calendar, CalendarDay, RangeCalendar } from '@flaut-travel/react-md3e';
import type {
  CalendarDayProps,
  CalendarDaySlotProps,
  RangeCalendarValue,
  RangePosition,
} from '@flaut-travel/react-md3e';

type DecoratedDayProps = Omit<CalendarDayProps & CalendarDaySlotProps, 'slots' | 'slotProps'>;

function DecoratedDay({
  day,
  selected,
  today,
  outsideCurrentMonth,
  disabled,
  isHighlighting,
  isStartOfHighlighting,
  isEndOfHighlighting,
  isPreviewing,
  isStartOfPreviewing,
  isEndOfPreviewing,
  children,
  ...native
}: DecoratedDayProps) {
  const semantic = {
    day,
    selected,
    today,
    outsideCurrentMonth,
    disabled,
    ...(isHighlighting === undefined ? {} : { isHighlighting }),
    ...(isStartOfHighlighting === undefined ? {} : { isStartOfHighlighting }),
    ...(isEndOfHighlighting === undefined ? {} : { isEndOfHighlighting }),
    ...(isPreviewing === undefined ? {} : { isPreviewing }),
    ...(isStartOfPreviewing === undefined ? {} : { isStartOfPreviewing }),
    ...(isEndOfPreviewing === undefined ? {} : { isEndOfPreviewing }),
  };

  return (
    <CalendarDay {...semantic} slotProps={{ root: native }}>
      {children}
      {day.day === 20 && <span aria-hidden="true"> ·</span>}
    </CalendarDay>
  );
}

export function CalendarDemo() {
  const [single, setSingle] = useState<string | null>('2024-02-28');
  const [selection, setSelection] = useState('');
  const [viewSelection, setViewSelection] = useState('');
  const [yearDate, setYearDate] = useState<string | null>('2024-02-29');
  const [reduceAnimations, setReduceAnimations] = useState(false);
  const [choices, setChoices] = useState<string[]>([]);
  const [range, setRange] = useState<RangeCalendarValue<'iso'>>(['2024-02-27', '2024-03-04']);
  const [position, setPosition] = useState<RangePosition>('start');
  const [rangeSelection, setRangeSelection] = useState('');
  const [loading, setLoading] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);
  const rangeRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <section>
        <h2>Single date</h2>
        <Calendar
          value={single}
          valueFormat="iso"
          today="2024-02-29"
          minDate="2024-01-01"
          maxDate="2025-12-31"
          onChange={(day, state, view) => {
            setSingle(day);
            setSelection(`${day}/${state}/${view}`);
          }}
          slots={{ day: DecoratedDay }}
          slotProps={{
            day: (state) => ({
              onClick: (event) => {
                if (state.day.day === 15) {
                  event.preventDefault();
                }
              },
            }),
            root: {
              'ref': calendarRef,
              'aria-label': 'Single date',
            },
          }}
        />
        <output data-testid="single-selection">{selection}</output>
        <Button
          slotProps={{
            root: {
              onClick: () => setSingle('2025-01-31'),
            },
          }}
        >
          Set date from code
        </Button>
        <Button
          slotProps={{
            root: {
              onClick: () => {
                calendarRef.current?.setAttribute('data-ref-checked', 'true');
                rangeRef.current?.setAttribute('data-ref-checked', 'true');
              },
            },
          }}
        >
          Check calendar refs
        </Button>
      </section>
      <section>
        <h2>Month and year selection</h2>
        <Calendar
          defaultValue="2024-02-29"
          today="2024-02-29"
          minDate="2023-01-01"
          maxDate="2026-12-31"
          views={['year', 'month', 'day']}
          onChange={(day, state, view) => setViewSelection(`${day.toString()}/${state}/${view}`)}
          slotProps={{
            root: {
              'aria-label': 'Calendar views',
            },
          }}
        />
        <output data-testid="view-selection">{viewSelection}</output>
      </section>
      <section>
        <h2>Final month and year views</h2>
        <label>
          <input
            type="checkbox"
            checked={reduceAnimations}
            onChange={(event) => setReduceAnimations(event.target.checked)}
          />
          Reduce chooser animations
        </label>
        {(['month', 'year'] as const).map((view) => (
          <Calendar
            key={view}
            views={[view]}
            openTo={view}
            reduceAnimations={reduceAnimations}
            today="2024-02-29"
            minDate="2023-01-01"
            maxDate="2026-12-31"
            valueFormat="iso"
            {...(view === 'year' ? { value: yearDate } : { defaultValue: '2024-02-29' })}
            onChange={(date, state, selectedView) => {
              if (view === 'year') {
                setYearDate(date);
              }

              setChoices((previous) => [...previous, `${date}/${state}/${selectedView}`]);
            }}
            slotProps={{ root: { 'aria-label': `Final ${view}` } }}
          />
        ))}
        <output data-testid="final-choices">{choices.join(', ')}</output>
      </section>
      <section>
        <h2>Validation and loading</h2>
        <Calendar
          referenceDate="2024-02-10"
          today="2024-02-29"
          minDate="2024-02-05"
          maxDate="2024-04-15"
          shouldDisableDate={(day) => day.day === 14}
          loading={loading}
          renderLoading={() => <span>Fetching dates</span>}
          slotProps={{
            root: {
              'aria-label': 'Limited calendar',
            },
          }}
        />
        <Button
          slotProps={{
            root: {
              onClick: () => setLoading((current) => !current),
            },
          }}
        >
          Toggle calendar loading
        </Button>
        <Calendar
          today="2024-02-15"
          referenceDate="2024-02-15"
          disablePast
          slotProps={{
            root: {
              'aria-label': 'Past calendar',
            },
          }}
        />
        <Calendar
          today="2024-02-15"
          referenceDate="2024-02-15"
          disableFuture
          slotProps={{
            root: {
              'aria-label': 'Future calendar',
            },
          }}
        />
        <Calendar
          defaultValue={Temporal.PlainDate.from('2024-02-29')}
          today="2024-02-29"
          slotProps={{
            root: {
              'aria-label': 'Temporal calendar',
            },
          }}
        />
      </section>
      <section>
        <h2>Date range</h2>
        <RangeCalendar
          value={range}
          valueFormat="iso"
          rangePosition={position}
          onRangePositionChange={setPosition}
          onChange={(next, state) => {
            setRange(next);
            setRangeSelection(`${next[0] ?? ''}/${next[1] ?? ''}/${state}`);
          }}
          today="2024-02-29"
          minDate="2024-01-01"
          maxDate="2024-12-31"
          shouldDisableDate={(day, rangePosition) => rangePosition === 'end' && day.day === 13}
          slotProps={{
            root: {
              'ref': rangeRef,
              'aria-label': 'Travel dates',
            },
          }}
        />
        <output data-testid="range-selection">{rangeSelection}</output>
        <output data-testid="range-position">{position}</output>
        <Button
          slotProps={{
            root: {
              onClick: () => {
                setRange([null, null]);
                setPosition('start');
              },
            },
          }}
        >
          Clear range
        </Button>
        <Button
          slotProps={{
            root: {
              onClick: () => setPosition('end'),
            },
          }}
        >
          Edit end date
        </Button>
        <RangeCalendar
          calendars={1}
          today="2024-02-29"
          referenceDate="2024-02-01"
          slotProps={{
            root: {
              'aria-label': 'One month range',
            },
          }}
        />
        <RangeCalendar
          calendars={3}
          currentMonthCalendarPosition={2}
          defaultValue={['2024-02-27', '2024-03-04']}
          today="2024-02-29"
          slotProps={{
            root: {
              'aria-label': 'Three month range',
            },
          }}
        />
      </section>
    </>
  );
}
