'use client';

import { useState } from 'react';
import { ExtendedFab, Switch } from '@flaut-travel/react-md3e';

export function ExtendedSizes() {
  const [extended, setExtended] = useState(true);
  const [drafts, setDrafts] = useState(0);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 20 }}>
      {(['small', 'medium', 'large'] as const).map((size) => (
        <div
          key={size}
          style={{ display: 'grid', width: 180, gridTemplateRows: '96px auto', placeItems: 'center', gap: 12 }}
        >
          <ExtendedFab
            size={size}
            extended={extended}
            startIcon={
              <svg viewBox="0 0 24 24">
                <path d="M3 17.25V21h3.75L18 9.75 14.25 6 3 17.25ZM21 6.75 17.25 3 15.5 4.75l3.75 3.75L21 6.75Z" />
              </svg>
            }
            slotProps={{ root: { 'aria-label': `Draft (${size})`, 'onClick': () => setDrafts(drafts + 1) } }}
          >
            Draft
          </ExtendedFab>
          <code style={{ fontSize: 14 }}>{size}</code>
        </div>
      ))}
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          Show labels
          <Switch checked={extended} onChange={(_, value) => setExtended(value)} />
        </label>
        <output>Drafts created: {drafts}</output>
      </div>
    </div>
  );
}
