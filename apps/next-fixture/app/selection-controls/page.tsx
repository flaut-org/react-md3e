import { Avatar, Checkbox, Radio, RadioGroup, ThemeProvider } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { ControlsDemo } from './controls-demo/controls-demo.component';

const forest = createTheme({
  sourceColor: '#386a20',
  typography: { plainFontFamily: 'Arial, sans-serif' },
  shape: { small: 12 },
});

export default function SelectionControlsPage() {
  return (
    <ThemeProvider theme={forest} colorScheme="light">
      <main>
        <h1>Selection controls and avatars</h1>
        <section aria-label="Server content" data-testid="server-controls">
          <h2>Server composition</h2>
          <div className="fixture-row">
            <Avatar
              alt="Alex Morgan"
              slotProps={{
                root: {
                  'data-testid': 'initial-avatar',
                },
              }}
            >
              AM
            </Avatar>
            <Avatar
              src="/avatar.svg"
              alt="Taylor Reed"
              slotProps={{
                root: {
                  'data-testid': 'server-image-avatar',
                },
              }}
            >
              TR
            </Avatar>
            <Avatar
              size="small"
              variant="rounded"
              slotProps={{
                root: {
                  'data-testid': 'small-avatar',
                },
              }}
            >
              S
            </Avatar>
            <Avatar
              size="large"
              variant="square"
              slotProps={{
                root: {
                  'data-testid': 'large-avatar',
                },
              }}
            >
              L
            </Avatar>
            <label>
              <Checkbox
                defaultChecked
                name="server-checkbox"
                slotProps={{
                  root: {
                    'aria-label': 'Server checkbox',
                  },
                }}
              />{' '}
              Server checkbox
            </label>
            <RadioGroup
              defaultValue="one"
              name="server-radio"
              slotProps={{
                root: {
                  'aria-label': 'Server radio group',
                },
              }}
            >
              <label>
                <Radio
                  value="one"
                  slotProps={{
                    root: {
                      'aria-label': 'Server first',
                    },
                  }}
                />{' '}
                Server first
              </label>
              <label>
                <Radio
                  value="two"
                  slotProps={{
                    root: {
                      'aria-label': 'Server second',
                    },
                  }}
                />{' '}
                Server second
              </label>
            </RadioGroup>
          </div>
        </section>
        <ControlsDemo />
        <ThemeProvider theme={forest} colorScheme="dark" slotProps={{ root: { 'data-testid': 'dark-controls' } }}>
          <div className="fixture-row">
            <label>
              <Checkbox defaultChecked /> Dark checkbox
            </label>
            <RadioGroup
              defaultValue="dark"
              slotProps={{
                root: {
                  'aria-label': 'Dark group',
                },
              }}
            >
              <label>
                <Radio value="dark" /> Dark radio
              </label>
            </RadioGroup>
            <Avatar alt="Dark avatar">DA</Avatar>
          </div>
        </ThemeProvider>
      </main>
    </ThemeProvider>
  );
}
