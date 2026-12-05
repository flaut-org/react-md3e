import { TextField, ThemeProvider } from '@flaut-travel/react-md3e';
import { field, label, layout } from './linaria-customization.styles';

export function App() {
  return (
    <ThemeProvider colorScheme="light">
      <main className={layout}>
        <TextField
          label="Ordinary Linaria label"
          value="Lisbon"
          readOnly
          slotProps={{ root: { 'data-testid': 'linaria-slot' }, inputLabel: { className: label } }}
        />
        <TextField
          variant="outlined"
          label="Shared Linaria metrics"
          value="Tallinn"
          readOnly
          slotProps={{ root: { 'data-testid': 'linaria-tokens', 'className': field } }}
        />
      </main>
    </ThemeProvider>
  );
}
