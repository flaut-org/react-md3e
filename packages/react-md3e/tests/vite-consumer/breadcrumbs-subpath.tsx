import { Button } from '@flaut-travel/react-md3e/button';
import { Breadcrumbs } from '@flaut-travel/react-md3e/breadcrumbs';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

export function App() {
  return (
    <ThemeProvider colorScheme="light">
      <Breadcrumbs slotProps={{ root: { 'aria-label': 'Page hierarchy', 'data-testid': 'automatic-breadcrumbs' } }}>
        <Button variant="text" href="/destinations">
          Destinations
        </Button>
        <span aria-current="page">Kyiv</span>
      </Breadcrumbs>
    </ThemeProvider>
  );
}
