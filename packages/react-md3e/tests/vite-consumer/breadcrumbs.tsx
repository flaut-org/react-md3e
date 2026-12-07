import { Breadcrumbs, Button, ThemeProvider } from '@flaut-travel/react-md3e';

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
