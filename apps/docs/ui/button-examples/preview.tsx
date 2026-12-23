'use client';

import { useState } from 'react';
import { Button, ButtonGroup, ButtonGroupButton } from '@flaut-travel/react-md3e';
import { paths } from './samples';

export function ButtonStates() {
  const [saved, setSaved] = useState(true);

  return (
    <>
      <Button
        selected={saved}
        startIcon={
          <svg viewBox="0 0 24 24">
            <path d={paths.bookmark} />
          </svg>
        }
        slotProps={{ root: { onClick: () => setSaved(!saved) } }}
      >
        {saved ? 'Saved' : 'Save'}
      </Button>
      <Button variant="tonal" loading>
        Saving…
      </Button>
      <Button disabled>Disabled</Button>
      <ButtonGroup defaultValue="center" slotProps={{ root: { 'aria-label': 'Text alignment' } }}>
        <ButtonGroupButton value="left">Left</ButtonGroupButton>
        <ButtonGroupButton value="center">Center</ButtonGroupButton>
        <ButtonGroupButton value="right">Right</ButtonGroupButton>
      </ButtonGroup>
    </>
  );
}
