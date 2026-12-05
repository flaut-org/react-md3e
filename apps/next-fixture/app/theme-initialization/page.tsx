import { Suspense } from 'react';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { ThemePreferenceControls } from './theme-preference-controls/theme-preference-controls.component';
import { StreamedThemeContent } from './streamed-theme-content/streamed-theme-content.component';

const customTheme = createTheme({ sourceColor: '#386a20' });

export default function ThemeInitializationPage() {
  return (
    <ThemeProvider colorScheme="inherit" slotProps={{ root: { 'data-testid': 'document-theme-scope' } }}>
      <main>
        <h1>Saved theme before hydration</h1>
        <p>The root bootstrap and this server-rendered scope do not wait for React.</p>
        <ThemePreferenceControls />
        <ThemeProvider colorScheme="light" slotProps={{ root: { 'data-testid': 'fixed-light-scope' } }}>
          <p>Independent light scope.</p>
          <ThemeProvider colorScheme="inherit" slotProps={{ root: { 'data-testid': 'nested-inherit-scope' } }}>
            <p>Inherits the nearest light parent, not the document.</p>
          </ThemeProvider>
        </ThemeProvider>
        <ThemeProvider colorScheme="dark" slotProps={{ root: { 'data-testid': 'fixed-dark-scope' } }}>
          <p>Independent dark scope.</p>
        </ThemeProvider>
        <ThemeProvider slotProps={{ root: { 'data-testid': 'independent-system-scope' } }}>
          <p>An omitted scheme still follows the OS independently.</p>
        </ThemeProvider>
        <ThemeProvider
          theme={customTheme}
          colorScheme="inherit"
          slotProps={{ root: { 'data-testid': 'custom-inherit-scope' } }}
        >
          <p>Server-created custom palette, inherited document scheme.</p>
        </ThemeProvider>
        <Suspense fallback={<p data-testid="streamed-theme-fallback">Waiting for streamed content.</p>}>
          <StreamedThemeContent />
        </Suspense>
      </main>
    </ThemeProvider>
  );
}
