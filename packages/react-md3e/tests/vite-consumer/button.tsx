import { Button } from '@flaut-travel/react-md3e';

export function App() {
  return (
    <Button
      slotProps={{
        root: {
          'data-testid': 'automatic-button',
        },
      }}
    >
      Continue
    </Button>
  );
}
