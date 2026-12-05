import { Button } from '@flaut-travel/react-md3e/button';
import { TextField } from '@flaut-travel/react-md3e/text-field';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { Typography } from '@flaut-travel/react-md3e/typography';

import './customization.css';

/** Server-rendered consumer example: no styling context, runtime rules or consumer compiler. */
export default function CustomizationPage() {
  return (
    <ThemeProvider colorScheme="light">
      <main>
        <Typography component="h1" variant="headlineMedium">
          Semantic CSS customization
        </Typography>
        <p>Ordinary slot classes and public root tokens override compiled component states.</p>
        <div className="customization-fields">
          {(['filled', 'outlined'] as const).map((variant) => (
            <TextField
              key={variant}
              variant={variant}
              label={`${variant} single class`}
              slotProps={{
                root: { 'data-testid': `single-${variant}` },
                inputLabel: { className: 'customization-label' },
                htmlInput: { name: `${variant}-single` },
              }}
            />
          ))}
          <TextField
            label="Explicitly floating"
            slotProps={{
              root: { 'data-testid': 'single-shrink' },
              inputLabel: { className: 'customization-label', shrink: true },
            }}
          />
          <TextField
            label="Error single class"
            error
            defaultValue="Lisbon"
            slotProps={{
              root: { 'data-testid': 'single-error' },
              inputLabel: { className: 'customization-label' },
            }}
          />
          <TextField
            label="Disabled single class"
            disabled
            defaultValue="Kyiv"
            slotProps={{
              root: { 'data-testid': 'single-disabled' },
              inputLabel: { className: 'customization-label' },
            }}
          />
          <div className="customization-token-scope">
            <TextField
              label="Shared notch metrics"
              defaultValue="Tallinn"
              slotProps={{ root: { 'data-testid': 'token-field' } }}
            />
          </div>
          <div className="customization-token-scope" dir="rtl">
            <TextField
              label="Shared RTL metrics"
              defaultValue="Riga"
              slotProps={{ root: { 'data-testid': 'token-field-rtl' } }}
            />
          </div>
          <Button slotProps={{ root: { 'data-testid': 'custom-button', 'className': 'customization-button' } }}>
            Ordinary class override
          </Button>
          <div className="customization-disabled-tokens">
            {(['filled', 'tonal', 'elevated', 'outlined'] as const).flatMap((variant) =>
              [true, false].map((selected) => (
                <Button
                  key={`${variant}-${selected}`}
                  variant={variant}
                  selected={selected}
                  disabled
                  slotProps={{ root: { 'data-testid': `disabled-${variant}-${selected}` } }}
                >
                  {variant} {selected ? 'selected' : 'unselected'}
                </Button>
              )),
            )}
          </div>
        </div>
      </main>
    </ThemeProvider>
  );
}
