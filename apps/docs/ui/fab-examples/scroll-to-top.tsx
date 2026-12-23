'use client';

import { useRef, useState } from 'react';
import { ExtendedFab } from '@flaut-travel/react-md3e';

const cities = [
  'Athens',
  'Barcelona',
  'Berlin',
  'Kyiv',
  'Lisbon',
  'London',
  'Madrid',
  'Oslo',
  'Paris',
  'Prague',
  'Rome',
  'Vienna',
];

export function ScrollToTop() {
  const list = useRef<HTMLUListElement>(null);
  const [extended, setExtended] = useState(true);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        borderRadius: 24,
        background: 'var(--md-sys-color-surface-container-low)',
      }}
    >
      <ul
        ref={list}
        aria-label="Destinations"
        onScroll={(event) => setExtended(event.currentTarget.scrollTop < 24)}
        style={{
          height: 252,
          borderRadius: 'inherit',
          overflowY: 'auto',
          margin: 0,
          padding: '12px 20px 88px',
          boxSizing: 'border-box',
          listStyle: 'none',
        }}
      >
        {cities.map((city) => (
          <li key={city} style={{ paddingBlock: 12, borderBottom: '1px solid var(--md-sys-color-outline-variant)' }}>
            {city}
          </li>
        ))}
      </ul>
      <div style={{ position: 'absolute', bottom: 16, insetInlineEnd: 16 }}>
        <ExtendedFab
          extended={extended}
          color="tertiaryContainer"
          startIcon={
            <svg viewBox="0 0 24 24">
              <path d="M11 20V7.83l-5.6 5.6L4 12l8-8 8 8-1.4 1.43L13 7.83V20Z" />
            </svg>
          }
          slotProps={{ root: { onClick: () => list.current?.scrollTo({ top: 0 }) } }}
        >
          Back to top
        </ExtendedFab>
      </div>
    </div>
  );
}
