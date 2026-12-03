import { Button, Checkbox, ThemeProvider } from '@flaut-travel/react-md3e';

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
