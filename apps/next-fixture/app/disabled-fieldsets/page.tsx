'use client';

import { useState } from 'react';
import {
  Checkbox,
  Radio,
  RadioGroup,
  Search,
  SearchBar,
  Slider,
  Switch,
  ThemeProvider,
} from '@flaut-travel/react-md3e';

export default function DisabledFieldsetsPage() {
  const [events, setEvents] = useState<string[]>([]);
  const [query, setQuery] = useState('Kyiv');
  const record = (name: string) => setEvents((previous) => [...previous, name]);

  return (
    <ThemeProvider>
      <main>
        <form aria-label="Preferences">
          <fieldset id="outer" disabled style={{ minInlineSize: 0 }}>
            <legend>
              <label>
                <Checkbox name="legend" /> Edit preferences
              </label>
            </legend>
            <a href="#help">Help</a>
            <div className="fixture-row">
              <label>
                <input type="checkbox" name="native" /> Native
              </label>
              <label>
                <Checkbox name="accept" required onChange={() => record('checkbox')} /> Terms
              </label>
              <label>
                <Switch name="updates" onChange={() => record('switch')} /> Updates
              </label>
              <label>
                <Switch name="locked" disabled onChange={() => record('locked')} /> Locked
              </label>
            </div>
            <RadioGroup
              name="seat"
              row
              defaultValue="aisle"
              onChange={() => record('radio')}
              slotProps={{ root: { 'aria-label': 'Seat' } }}
            >
              <label>
                <Radio value="aisle" /> Aisle
              </label>
              <label>
                <Radio value="window" /> Window
              </label>
            </RadioGroup>
            <Slider
              name="price"
              label="Price"
              defaultValue={30}
              onChange={() => record('slider')}
              onChangeCommitted={() => record('commit')}
            />
            <Search
              label="Destination"
              name="city"
              value={query}
              onOpenChange={() => record('open')}
              onChange={(_event, value) => {
                record('query');
                setQuery(value);
              }}
            />
            <fieldset id="inner" disabled style={{ minInlineSize: 0 }}>
              <legend>
                <label>
                  <Switch name="nested" /> Nested legend
                </label>
              </legend>
              <SearchBar label="Standalone" name="standalone" />
            </fieldset>
          </fieldset>
          <button type="button" onClick={() => setQuery('Riga')}>
            Set destination
          </button>
        </form>
        <output data-testid="events">{events.join(',')}</output>
      </main>
    </ThemeProvider>
  );
}
