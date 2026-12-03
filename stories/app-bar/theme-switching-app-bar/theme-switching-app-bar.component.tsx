import { useState } from 'react';
import { AppBar, Button, Surface, ThemeProvider } from '@flaut-travel/react-md3e';
import type { Theme } from '@flaut-travel/react-md3e';
import themes from '../../themes.generated.json';
import motionSchemes from '../../motion-schemes.generated.json';

export function ThemeSwitchingAppBar({ motionScheme = 'expressive' }: { motionScheme?: 'expressive' | 'standard' }) {
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const [scrolled, setScrolled] = useState(false);
  const motion = motionSchemes[motionScheme];
  const theme = {
    ...themes.forest,
    ...motion,
    cssVariables: { ...themes.forest.cssVariables, ...motion.cssVariables },
  } as Theme;

  return (
    <ThemeProvider theme={theme} colorScheme={scheme} slotProps={{ root: { 'data-testid': 'app-bar-theme-scope' } }}>
      <Button slotProps={{ root: { onClick: () => setScheme((current) => (current === 'light' ? 'dark' : 'light')) } }}>
        Switch theme
      </Button>
      <Button slotProps={{ root: { onClick: () => setScrolled((current) => !current) } }}>Toggle scroll surface</Button>
      <AppBar
        position="static"
        title="Theme transition"
        scrolled={scrolled}
        slotProps={{ root: { 'data-testid': 'theme-changing-app-bar' } }}
        actions={<Button variant="text">Navigation action</Button>}
      />
      <Surface
        color={scrolled ? 'surfaceContainer' : 'surface'}
        slotProps={{ root: { 'data-testid': 'theme-reference' } }}
      >
        Matching surface
      </Surface>
      <ThemeProvider colorScheme="dark">
        <AppBar
          title="Independent dark theme"
          position="static"
          slotProps={{ root: { 'data-testid': 'nested-dark-app-bar' } }}
        />
      </ThemeProvider>
    </ThemeProvider>
  );
}
