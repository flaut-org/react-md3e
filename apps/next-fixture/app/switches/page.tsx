import Link from 'next/link';
import { Switch, ThemeProvider } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { SwitchDemo } from './switch-demo/switch-demo.component';
import styles from './switches.module.css';

const standard = createTheme({ sourceColor: '#386a20', motionScheme: 'standard' });
const check = (
  <svg viewBox="0 0 24 24" focusable="false">
    <path d="m9 16-4-4-1.4 1.4L9 18.8 21.4 6.4 20 5z" />
  </svg>
);
const close = (
  <svg viewBox="0 0 24 24" focusable="false">
    <path d="m6 5 6 6 6-6 1 1-6 6 6 6-1 1-6-6-6 6-1-1 6-6-6-6z" />
  </svg>
);

export default function SwitchesPage() {
  return (
    <ThemeProvider colorScheme="light" slotProps={{ root: { 'data-testid': 'switch-theme' } }}>
      <main>
        <h1>Material Switch</h1>
        <section>
          <h2>Server-rendered settings</h2>
          <div className="fixture-row">
            <label className={styles.setting}>
              <Switch
                slotProps={{
                  root: {
                    'aria-label': 'Server notifications',
                    'data-testid': 'server-switch',
                  },
                }}
              />{' '}
              Server notifications
            </label>
            <label className={styles.setting}>
              <Switch
                defaultChecked
                slotProps={{
                  root: {
                    'aria-label': 'Server enabled',
                    'data-testid': 'server-checked-switch',
                  },
                }}
              />{' '}
              Server enabled
            </label>
            <label className={styles.setting}>
              <Switch
                checkedIcon={check}
                slotProps={{
                  root: {
                    'aria-label': 'Selected icon',
                  },
                }}
              />{' '}
              Selected icon
            </label>
            <label className={styles.setting}>
              <Switch
                icon={close}
                checkedIcon={check}
                slotProps={{
                  root: {
                    'aria-label': 'Both icons',
                    'data-testid': 'icon-switch',
                  },
                }}
              />{' '}
              Both icons
            </label>
          </div>
        </section>
        <SwitchDemo />
        <ThemeProvider
          theme={standard}
          colorScheme="dark"
          slotProps={{ root: { 'dir': 'rtl', 'className': 'fixture-card', 'data-testid': 'rtl-switch-theme' } }}
        >
          <h2>RTL, dark colors and standard motion</h2>
          <div className="fixture-row">
            <label className={styles.setting}>
              <Switch
                slotProps={{
                  root: {
                    'aria-label': 'RTL notifications',
                    'data-testid': 'rtl-switch',
                  },
                }}
              />{' '}
              RTL notifications
            </label>
            <label className={styles.setting}>
              <Switch
                defaultChecked
                checkedIcon={check}
                slotProps={{
                  root: {
                    'aria-label': 'RTL enabled',
                  },
                }}
              />{' '}
              RTL enabled
            </label>
          </div>
        </ThemeProvider>
        <Link href="/">Back to components</Link>
      </main>
    </ThemeProvider>
  );
}
