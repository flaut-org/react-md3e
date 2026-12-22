'use client';

import { useState } from 'react';
import { Chip, ChipSet, SideSheet, Tab, TabList, TabPanel, Tabs, ThemeProvider } from '@flaut-travel/react-md3e';

const tabs = ['Alpha', 'Beta', 'Gamma'];

export default function DirectionPage() {
  const [rtl, setRtl] = useState(false);
  const [override, setOverride] = useState(false);
  const [changes, setChanges] = useState(0);
  const dir = rtl ? 'rtl' : 'ltr';
  const opposite = rtl ? 'ltr' : 'rtl';
  const explicit = override ? opposite : undefined;

  return (
    <ThemeProvider>
      <button type="button" onClick={() => setRtl(!rtl)}>
        Reverse direction
      </button>
      <button type="button" onClick={() => setOverride(!override)}>
        Toggle override
      </button>
      <main dir={dir}>
        <div data-testid="native" style={{ display: 'flex' }}>
          <span>First</span>
          <span>Second</span>
        </div>
        <Tabs defaultValue="Alpha" slotProps={{ root: { dir: explicit } }}>
          <TabList selectionFollowsFocus slotProps={{ root: { 'aria-label': 'Views' } }}>
            {tabs.map((label) => (
              <Tab key={label} value={label}>
                {label}
              </Tab>
            ))}
          </TabList>
          {tabs.map((label) => (
            <TabPanel key={label} value={label}>
              {label} panel
            </TabPanel>
          ))}
        </Tabs>
        {(['horizontal', 'vertical'] as const).map((orientation) => (
          <ChipSet
            key={orientation}
            orientation={orientation}
            slotProps={{ root: { 'aria-label': orientation, 'dir': explicit } }}
          >
            {[...tabs, 'Delta'].map((label) => (
              <Chip
                key={label}
                kind="filter"
                label={label}
                disabled={label === 'Beta'}
                onSelectedChange={() => setChanges((count) => count + 1)}
              />
            ))}
          </ChipSet>
        ))}
        <output>{changes}</output>
        <SideSheet
          trigger={<button type="button">Open sheet</button>}
          slotProps={{ paper: { 'aria-label': 'Options', 'dir': explicit } }}
        >
          Options
        </SideSheet>
      </main>
    </ThemeProvider>
  );
}
