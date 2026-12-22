import { DateField, TextField, ThemeProvider } from '@flaut-travel/react-md3e';

export default function PrefixPage() {
  return (
    <ThemeProvider>
      <main style={{ padding: 20 }}>
        <div data-testid="fields" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {(['outlined', 'filled'] as const).map((variant) => (
            <TextField
              key={variant}
              label="Website address"
              variant={variant}
              slotProps={{ input: { startAdornment: <span>https://</span> } }}
            />
          ))}
          <TextField
            label="Contact"
            InputProps={{
              startAdornment: <span>Utilisateur :</span>,
              endAdornment: (
                <button type="button" aria-label="Help" style={{ width: 24, padding: 0 }}>
                  ?
                </button>
              ),
            }}
          />
          <TextField label="Price" InputProps={{ startAdornment: '$' }} />
          <TextField
            label="Name"
            InputProps={{
              startAdornment: (
                <svg aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                </svg>
              ),
            }}
          />
          <DateField label="Departure" InputProps={{ startAdornment: <span style={{ width: 64 }}>Date</span> }} />
        </div>
      </main>
    </ThemeProvider>
  );
}
