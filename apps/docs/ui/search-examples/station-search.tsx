'use client';

import { useEffect, useState } from 'react';
import { Search } from '@flaut-travel/react-md3e';

const stations = ['London Bridge', 'London Victoria', 'Manchester Piccadilly', 'York'];

export function StationSearch() {
  const [query, setQuery] = useState('');
  const [term, setTerm] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setTerm(query), 600);

    return () => clearTimeout(timer);
  }, [query]);

  const loading = query !== term;
  const matches = stations.filter((station) => station.toLowerCase().includes(term.trim().toLowerCase()));

  return (
    <Search
      label="Search stations"
      layout="docked"
      value={query}
      onChange={(_, value) => setQuery(value)}
      loading={loading}
      loadingText="Finding stations…"
      emptyText="No matching stations"
      statusText={`${matches.length} stations`}
    >
      {!loading && matches.length ? (
        <ul style={{ padding: 24, lineHeight: 2 }}>
          {matches.map((station) => (
            <li key={station}>{station}</li>
          ))}
        </ul>
      ) : null}
    </Search>
  );
}
