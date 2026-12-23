'use client';

import { useState } from 'react';
import { Button, Chip, Search } from '@flaut-travel/react-md3e';

const flights = [
  { city: 'Athens', stops: 0 },
  { city: 'Lisbon', stops: 1 },
  { city: 'Madrid', stops: 0 },
  { city: 'Porto', stops: 1 },
];

export function FilterFlights() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [direct, setDirect] = useState(false);
  const matches = flights.filter(
    ({ city, stops }) => (!direct || stops === 0) && city.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Search
      label="Search flights"
      layout="fullScreen"
      open={open}
      onOpenChange={setOpen}
      value={query}
      onChange={(_, value) => setQuery(value)}
      statusText={`${matches.length} flights`}
    >
      <div style={{ display: 'grid', justifyItems: 'start', gap: 8, padding: 16 }}>
        <Chip kind="filter" label="Nonstop" selected={direct} onSelectedChange={(_, selected) => setDirect(selected)} />
        {matches.length === 0 && 'No matching flights'}
        {matches.map(({ city, stops }) => (
          <Button
            key={city}
            variant="text"
            slotProps={{
              root: {
                onClick: () => {
                  setQuery(city);
                  setOpen(false);
                },
              },
            }}
          >
            {city} · {stops ? '1 stop' : 'Nonstop'}
          </Button>
        ))}
      </div>
    </Search>
  );
}
