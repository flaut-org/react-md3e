'use client';

import { useState } from 'react';
import { Autocomplete, Checkbox, Radio, RadioGroup, ThemeProvider } from '@flaut-travel/react-md3e';

const cities = [
  { label: 'Paris', value: 'PAR' },
  { label: 'Rome', value: 'ROM' },
  { label: 'Berlin', value: 'BER' },
];

export default function SelectionResetPage() {
  const [changes, setChanges] = useState(0);
  const [submitted, setSubmitted] = useState('');
  const [checked, setChecked] = useState(false);
  const [seat, setSeat] = useState('window');
  const [city, setCity] = useState('Paris');
  const [disabled, setDisabled] = useState(false);
  const changed = () => setChanges((count) => count + 1);

  return (
    <ThemeProvider>
      <main>
        <h1>Selection reset</h1>
        <form
          id="booking"
          aria-label="Booking"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(JSON.stringify([...new FormData(event.currentTarget)]));
          }}
        >
          <div className="fixture-row">
            <Checkbox
              name="alerts"
              defaultChecked={false}
              onChange={changed}
              slotProps={{ root: { 'aria-label': 'Alerts' } }}
            />
            <input type="checkbox" name="native" aria-label="Native alerts" />
            <Checkbox
              name="mixed"
              indeterminate
              defaultChecked
              onChange={changed}
              slotProps={{ root: { 'aria-label': 'Mixed' } }}
            />
            <RadioGroup
              row
              name="cabin"
              defaultValue="a"
              disabled={disabled}
              onChange={changed}
              slotProps={{ root: { 'aria-label': 'Cabin' } }}
            >
              <Radio value="a" slotProps={{ root: { 'aria-label': 'Economy' } }} />
              <Radio value="b" slotProps={{ root: { 'aria-label': 'Business' } }} />
            </RadioGroup>
            <input type="radio" name="bare" defaultChecked value="a" aria-label="Native economy" />
            <input type="radio" name="bare" value="b" aria-label="Native business" />
          </div>
          <Autocomplete label="City" name="city" options={cities} defaultValue={cities[0]!} onChange={changed} />
          <div className="fixture-row">
            <Checkbox
              name="controlled"
              checked={checked}
              onChange={(_, next) => setChecked(next)}
              slotProps={{ root: { 'aria-label': 'Controlled' } }}
            />
            <RadioGroup
              row
              name="seat"
              value={seat}
              onChange={(_, next) => setSeat(next)}
              slotProps={{ root: { 'aria-label': 'Seat' } }}
            >
              <Radio value="window" slotProps={{ root: { 'aria-label': 'Window' } }} />
              <Radio value="aisle" slotProps={{ root: { 'aria-label': 'Aisle' } }} />
            </RadioGroup>
            <Autocomplete
              label="Controlled city"
              name="chosen"
              options={['Paris', 'Rome']}
              value={city}
              onChange={(_, next) => setCity(next ?? 'Paris')}
            />
          </div>
          <button type="reset">Reset booking</button>
          <button type="submit">Submit booking</button>
          <button type="button" onClick={() => setDisabled(!disabled)}>
            Toggle disabled
          </button>
        </form>
        <form id="other" aria-label="Other">
          <div className="fixture-row">
            <Checkbox
              form="booking"
              name="updates"
              defaultChecked
              disabled={disabled}
              onChange={changed}
              slotProps={{ root: { 'aria-label': 'Updates' } }}
            />
            <RadioGroup
              form="booking"
              row
              name="meal"
              required
              onChange={changed}
              slotProps={{ root: { 'aria-label': 'Meal' } }}
            >
              <Radio value="veg" slotProps={{ root: { 'aria-label': 'Vegetarian' } }} />
              <Radio value="meat" slotProps={{ root: { 'aria-label': 'Meat' } }} />
            </RadioGroup>
            <button type="reset">Reset other</button>
            <Autocomplete label="Search text" name="query" defaultInputValue="Pa" options={cities} onChange={changed} />
            <Autocomplete label="No defaults" name="empty" multiple options={cities} onChange={changed} />
          </div>
          <Autocomplete
            form="booking"
            multiple
            label="Visited"
            name="visited"
            options={cities}
            defaultValue={cities.slice(0, 2)}
            disabled={disabled}
            onChange={changed}
          />
        </form>
        <p data-testid="changes">{changes}</p>
        <p data-testid="submitted">{submitted}</p>
      </main>
    </ThemeProvider>
  );
}
