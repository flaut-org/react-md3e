'use client';

import { useState } from 'react';
import { DateField, DatePicker, DateRangeField, DateRangePicker, ThemeProvider } from '@flaut-travel/react-md3e';

const date = '2024-02-29';
const range = [date, '2024-03-10'] as const;

export default function DateResetPage() {
  const [prevent, setPrevent] = useState(false);
  const [controlled, setControlled] = useState<string | null>(date);
  const [callbacks, setCallbacks] = useState(0);
  const record = () => setCallbacks((count) => count + 1);
  const common = { today: date, onChange: record };

  return (
    <ThemeProvider>
      <main>
        <h1>Date reset</h1>
        <label>
          <input type="checkbox" checked={prevent} onChange={(event) => setPrevent(event.target.checked)} />
          Prevent reset
        </label>
        <form
          id="dates"
          className="fixture-row"
          onReset={(event) => {
            if (prevent) {
              event.preventDefault();
            }
          }}
        >
          <input aria-label="Native date" defaultValue="02/29/2024" name="native" />
          <DateField {...common} name="date" label="Date" defaultValue={date} />
          <DatePicker {...common} name="picker" label="Picker" defaultValue={date} onAccept={record} />
          <DateRangeField {...common} name="range" label="Range" defaultValue={range} />
          <DateRangePicker {...common} name="trip" label="Trip" fullWidth defaultValue={range} onAccept={record} />
          <DateField
            name="controlled"
            label="Controlled"
            today={date}
            value={controlled}
            valueFormat="iso"
            onChange={(value) => {
              setControlled(value);
              record();
            }}
          />
          <button type="reset">Reset dates</button>
        </form>
        <DateRangeField
          {...common}
          form="dates"
          fieldType="multi-input"
          name="external"
          startLabel="Start"
          endLabel="End"
          defaultValue={range}
        />
        <output>{callbacks}</output>
      </main>
    </ThemeProvider>
  );
}
