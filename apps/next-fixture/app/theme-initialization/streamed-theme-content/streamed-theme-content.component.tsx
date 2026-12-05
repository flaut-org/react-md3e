import { connection } from 'next/server';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

export async function StreamedThemeContent() {
  await connection();
  await new Promise<void>((resolve) => {
    setTimeout(resolve, 150);
  });

  return (
    <ThemeProvider colorScheme="inherit" slotProps={{ root: { 'data-testid': 'streamed-theme-scope' } }}>
      <p>Streamed content inherits the document preference.</p>
    </ThemeProvider>
  );
}
