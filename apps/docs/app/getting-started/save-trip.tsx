'use client';

import { useState } from 'react';
import { Button } from '@flaut-travel/react-md3e/button';

export function SaveTrip() {
  const [saved, setSaved] = useState(false);

  return (
    <Button
      variant="tonal"
      selected={saved}
      startIcon={saved ? '✓' : '+'}
      slotProps={{ root: { onClick: () => setSaved(!saved) } }}
    >
      Save trip
    </Button>
  );
}
