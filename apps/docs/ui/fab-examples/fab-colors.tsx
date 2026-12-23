'use client';

import { useState } from 'react';
import { Checkbox, Fab } from '@flaut-travel/react-md3e';

export function FabColors() {
  const [container, setContainer] = useState(true);
  const [lowered, setLowered] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [saved, setSaved] = useState(0);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16 }}>
      {(['primary', 'secondary', 'tertiary'] as const).map((tone) => {
        const color = container ? (`${tone}Container` as const) : tone;

        return (
          <div key={tone} style={{ display: 'grid', width: 164, justifyItems: 'center', gap: 12 }}>
            <Fab
              color={color}
              lowered={lowered}
              disabled={disabled}
              slotProps={{ root: { 'aria-label': `Bookmark (${tone})`, 'onClick': () => setSaved(saved + 1) } }}
            >
              <svg viewBox="0 0 24 24">
                <path d="M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v18l-7-5-7 5Z" />
              </svg>
            </Fab>
            <code style={{ fontSize: 14 }}>{color}</code>
          </div>
        );
      })}
      <div style={{ display: 'flex', width: '100%', justifyContent: 'center', flexWrap: 'wrap' }}>
        <label>
          <Checkbox checked={container} onChange={(_, value) => setContainer(value)} />
          Container
        </label>
        <label>
          <Checkbox checked={lowered} onChange={(_, value) => setLowered(value)} />
          Lowered
        </label>
        <label>
          <Checkbox checked={disabled} onChange={(_, value) => setDisabled(value)} />
          Disabled
        </label>
      </div>
      <output>Bookmarks added: {saved}</output>
    </div>
  );
}
