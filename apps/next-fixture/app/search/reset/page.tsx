'use client';

import { useState } from 'react';
import { Search, SearchBar, ThemeProvider } from '@flaut-travel/react-md3e';

export default function SearchResetPage() {
  const [prevent, setPrevent] = useState(false);
  const [controlled, setControlled] = useState('Initial');
  const [changes, setChanges] = useState(0);
  const record = () => setChanges((count) => count + 1);

  return (
    <ThemeProvider>
      <main>
        <h1>Reset search queries</h1>
        <label>
          <input type="checkbox" checked={prevent} onChange={(event) => setPrevent(event.target.checked)} />
          Prevent reset
        </label>
        <form
          id="queries"
          onReset={(event) => {
            if (prevent) {
              event.preventDefault();
            }
          }}
        >
          <input name="native" aria-label="Native" defaultValue="Initial" />
          <SearchBar label="Bar" name="bar" clearText="Clear bar" onChange={record} />
          <SearchBar
            label="Controlled"
            name="controlled"
            value={controlled}
            onChange={(_, value) => {
              setControlled(value);
              record();
            }}
          />
          <button type="reset">Reset queries</button>
        </form>
        <Search label="External" name="external" form="queries" defaultValue="Initial" onChange={record} />
        <output>{changes}</output>
      </main>
    </ThemeProvider>
  );
}
