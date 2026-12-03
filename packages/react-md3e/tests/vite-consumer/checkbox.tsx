import { Checkbox } from '@flaut-travel/react-md3e';

export function App() {
  return (
    <Checkbox
      defaultChecked
      slotProps={{
        root: {
          'aria-label': 'Accept terms',
        },
      }}
    />
  );
}
