import { Button } from '@flaut-travel/react-md3e/button';
import { Checkbox } from '@flaut-travel/react-md3e/checkbox';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';

export default function Page() {
  return (
    <ThemeProvider colorScheme="light">
      <Button
        slotProps={{
          root: {
            'data-testid': 'automatic-button',
          },
        }}
      >
        Continue
      </Button>
      <Button loading>Saving</Button>
      <Checkbox
        defaultChecked
        slotProps={{
          root: {
            'aria-label': 'Accept terms',
          },
        }}
      />
    </ThemeProvider>
  );
}
