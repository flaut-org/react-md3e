'use client';

import { useState } from 'react';
import { Calendar, RangeCalendar, ThemeProvider } from '@flaut-travel/react-md3e';

export default function CalendarMotionPage() {
  const [reduced, setReduced] = useState(false);
  const [months, setMonths] = useState(0);
  const [values, setValues] = useState(0);
  const props = {
    today: '2026-11-20',
    reduceAnimations: reduced,
    onMonthChange: () => setMonths((count) => count + 1),
    onChange: () => setValues((count) => count + 1),
  };

  return (
    <ThemeProvider>
      <label>
        <input type="checkbox" checked={reduced} onChange={(event) => setReduced(event.target.checked)} />
        Reduce animations
      </label>
      <output>
        {months} months, {values} values
      </output>
      <div className="fixture-row">
        <Calendar {...props} defaultValue="2026-11-18" />
        <RangeCalendar {...props} calendars={2} defaultValue={['2026-11-18', '2026-11-20']} />
      </div>
    </ThemeProvider>
  );
}
