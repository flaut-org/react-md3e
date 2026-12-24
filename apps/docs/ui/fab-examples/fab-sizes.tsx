'use client';

import { useState } from 'react';
import { Fab } from '@flaut-travel/react-md3e';

export function FabSizes() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 24 }}>
      {(['small', 'regular', 'medium', 'large'] as const).map((size) => (
        <div
          key={size}
          style={{ display: 'grid', gridTemplateRows: '96px auto', placeItems: 'center', minWidth: 96, gap: 12 }}
        >
          <Fab
            size={size}
            slotProps={{ root: { 'aria-label': `Add a page (${size})`, 'onClick': () => setCount(count + 1) } }}
          >
            <svg viewBox="0 0 24 24">
              <path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" />
            </svg>
          </Fab>
          <code style={{ fontSize: 14 }}>{size}</code>
        </div>
      ))}
      <output style={{ width: '100%', textAlign: 'center' }}>Pages added: {count}</output>
    </div>
  );
}
