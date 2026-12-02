import type { ComponentPropsWithRef } from 'react';
import { Button, ThemeProvider } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { ThemeSlotDemo } from './theme-slot-demo/theme-slot-demo.component';

const theme = createTheme({ sourceColor: '#386a20' });
const rootStyle = { '--md-breakpoint-md': '777px', 'padding': 16 };

function ThemeRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} data-forwarded-root="" />;
}

export default function Page() {
  return (
    <main>
      <h1>ThemeProvider slots</h1>
      <ThemeProvider
        theme={theme}
        colorScheme="light"
        slots={{ root: 'section' }}
        slotProps={{
          root: {
            'id': 'semantic-theme',
            'className': 'fixture-card',
            'dir': 'rtl',
            'style': rootStyle,
            'aria-label': 'Semantic theme',
            'data-testid': 'semantic-theme',
            'data-md3-theme': 'consumer-value',
            'data-color-scheme': 'dark',
          },
        }}
      >
        <h2>Server semantic root</h2>
        <p>Long theme content remains readable and wraps inside a narrow right-to-left scope.</p>
        <Button variant="tonal">Themed action</Button>
        <ThemeProvider colorScheme="dark" slotProps={{ root: { 'data-testid': 'nested-slot-theme' } }}>
          <p>Nested default dark theme</p>
        </ThemeProvider>
      </ThemeProvider>
      <ThemeProvider
        theme={theme}
        slots={{ root: ThemeRoot }}
        slotProps={{ root: { 'className': 'fixture-card', 'data-testid': 'forwarded-theme' } }}
      >
        <h2>Server forwarding root</h2>
        <p>System color scheme</p>
      </ThemeProvider>
      <ThemeSlotDemo theme={theme} />
    </main>
  );
}
