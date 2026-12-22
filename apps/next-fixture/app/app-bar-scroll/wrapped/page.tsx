'use client';

import { useState } from 'react';
import { AppBar, IconButton, ThemeProvider } from '@flaut-travel/react-md3e';

export default function WrappedAppBarPage() {
  const [lastAction, setLastAction] = useState('');

  return (
    <ThemeProvider>
      <section dir="rtl" data-testid="journeys" style={{ height: 420, overflow: 'auto' }}>
        <AppBar
          variant="largeFlexible"
          position="sticky"
          scrollBehavior="exitUntilCollapsed"
          titleAlign="center"
          title={
            <h1 id="journeys-title" lang="ar" className="fixture-title">
              مجموعة الرحلات المحفوظة للعائلة والأصدقاء خلال العطلات الطويلة في أنحاء العالم
            </h1>
          }
          subtitle="التفاصيل والمعلومات الإضافية"
          navigationIcon={
            <button
              type="button"
              style={{ width: 48, height: 96 }}
              aria-label="Back"
              onClick={() => setLastAction('Back')}
            >
              ←
            </button>
          }
          actions={['Save', 'Share'].map((name) => (
            <IconButton
              key={name}
              variant="standard"
              slotProps={{ root: { 'aria-label': name, 'onClick': () => setLastAction(name) } }}
            >
              {name === 'Save' ? '+' : '⋮'}
            </IconButton>
          ))}
        />
        <div style={{ height: 1600 }} />
      </section>
      <output>{lastAction}</output>
    </ThemeProvider>
  );
}
