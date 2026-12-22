'use client';

import { useState } from 'react';
import { Button, ThemeProvider, Tooltip } from '@flaut-travel/react-md3e';

export default function ShortTooltipPage() {
  const [lastClick, setLastClick] = useState('');

  return (
    <ThemeProvider>
      <output>{lastClick}</output>
      <div style={{ position: 'absolute', top: '45%', left: '25%' }}>
        <Tooltip
          variant="rich"
          headline="Baggage allowance"
          title="Carry-on baggage: 8 kg."
          enterDelay={0}
          actions={['Review', 'Clear'].map((action) => (
            <Button key={action} variant="text" slotProps={{ root: { onClick: () => setLastClick(action) } }}>
              {action}
            </Button>
          ))}
        >
          <Button slotProps={{ root: { onClick: () => setLastClick('Baggage') } }}>Baggage</Button>
        </Tooltip>
      </div>
    </ThemeProvider>
  );
}
