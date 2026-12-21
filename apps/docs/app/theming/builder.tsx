'use client';

import { CodeArea } from '@/ui/scroll-area';
import { useEffect, useMemo, useState } from 'react';
import { Button, ButtonSegment, SegmentedButton, Slider, ThemeProvider } from '@flaut-travel/react-md3e';
import type { HexColor } from '@flaut-travel/react-md3e/theme';
import { CopyButton } from '@/ui/copy-button';
import { Icon } from '@/ui/icon';
import type * as ColorGenerator from './colors';
import type { Accent, ThemeSettings, ThemeDefaults, Palette } from './theme-data';
import { accents, themeSource, themeCss, themeVariables, tones } from './theme-data';
import { TripPreview } from './preview';
import styles from './theming.module.css';

const seeds = ['#6750a4', '#495ad7', '#137b70', '#687928', '#a75c13', '#ba4569'] as const;
const fonts = [
  ['Roboto', 'Roboto, system-ui, sans-serif'],
  ['Roboto Flex', '"Roboto Flex Variable", system-ui, sans-serif'],
  ['System UI', 'system-ui, sans-serif'],
  ['Georgia', 'Georgia, serif'],
  ['JetBrains Mono', '"JetBrains Mono Variable", monospace'],
] as const;

function download(source: string, file: string, type: string) {
  const url = URL.createObjectURL(new Blob([source], { type }));
  const link = document.createElement('a');

  link.href = url;
  link.download = file;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Swatches({ palette, mode }: { palette: Palette; mode: 'light' | 'dark' }) {
  const colors = palette[mode];

  return (
    <section className={styles.swatches}>
      <h2>Color roles</h2>
      <div className={styles.roles}>
        {(['primary', 'secondary', 'tertiary', 'error'] as const).map((role) => {
          const foreground = {
            primary: 'onPrimary',
            secondary: 'onSecondary',
            tertiary: 'onTertiary',
            error: 'onError',
          } as const;
          const hex = colors[role];

          return (
            <div key={role} style={{ background: hex, color: colors[foreground[role]] }}>
              <span>{role}</span>
              <div className={styles.line}>
                <code>{hex.toUpperCase()}</code>
                <CopyButton text={hex} />
              </div>
            </div>
          );
        })}
      </div>
      <h2>Tonal palettes</h2>
      {accents.map((role) => (
        <div className={styles.tones} key={role}>
          <span>{role}</span>
          <div>
            {palette.samples[role].map((value, index) => (
              <span title={`${role} ${tones[index]} · ${value}`} key={tones[index]} style={{ background: value }} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function Builder({ defaults }: { defaults: ThemeDefaults }) {
  const [settings, setSettings] = useState(defaults.initial);
  const [mode, setMode] = useState<'light' | 'dark'>('light');
  const [hex, setHex] = useState(defaults.initial.sourceColor.toUpperCase());
  const [generator, setGenerator] = useState<typeof ColorGenerator>();
  const [failed, setFailed] = useState(false);
  const valid = /^#?[0-9a-f]{6}$/i.test(hex);
  const palette = useMemo(
    () => generator?.buildPalette(settings, defaults.palette.light) ?? defaults.palette,
    [generator, settings, defaults.palette],
  );
  const variables = themeVariables(defaults, settings, palette);
  const source = themeSource(settings);

  useEffect(() => {
    import('./colors').then(setGenerator).catch(() => setFailed(true));
  }, []);

  function update(changes: Partial<ThemeSettings>) {
    setSettings((previous) => ({ ...previous, ...changes }));
  }

  function changeSeed(next: string) {
    setHex(next);

    if (/^#?[0-9a-f]{6}$/i.test(next)) {
      update({ sourceColor: `#${next.replace('#', '').toLowerCase()}` });
    }
  }

  function keyColor(role: Accent, value?: HexColor) {
    const keyColors = { ...settings.keyColors };

    if (value) {
      keyColors[role] = value;
    } else {
      delete keyColors[role];
    }

    update({ keyColors });
  }

  function reset() {
    setSettings(defaults.initial);
    setHex(defaults.initial.sourceColor.toUpperCase());
    setMode('light');
  }

  return (
    <div className={styles.columns}>
      <section className={styles.settings} aria-label="Theme settings">
        <div className={styles.line}>
          <h2>Theme settings</h2>
          <Button variant="text" startIcon={<Icon name="restart_alt" />} slotProps={{ root: { onClick: reset } }}>
            Reset
          </Button>
        </div>
        {failed && <p role="alert">Color controls could not load. Reload the page to try again.</p>}
        <fieldset className={styles.controls} disabled={!generator}>
          <legend>Seed color</legend>
          <div className={styles.seed}>
            <input
              type="color"
              aria-label="Pick a seed color"
              value={settings.sourceColor}
              onChange={(event) => changeSeed(event.target.value.toUpperCase())}
            />
            <input
              type="text"
              aria-label="Seed color hex"
              aria-invalid={!valid}
              aria-describedby={valid ? undefined : 'seed-help'}
              value={hex}
              maxLength={7}
              spellCheck={false}
              onChange={(event) => changeSeed(event.target.value)}
              onBlur={() => {
                if (valid) {
                  setHex(settings.sourceColor.toUpperCase());
                }
              }}
            />
          </div>
          {!valid && (
            <span id="seed-help" role="alert" className={styles.error}>
              Enter six hex digits, for example #6750A4.
            </span>
          )}
          <div className={styles.presets}>
            {seeds.map((seed) => (
              <button
                type="button"
                key={seed}
                aria-label={`Use seed ${seed.toUpperCase()}`}
                aria-pressed={settings.sourceColor === seed}
                style={{ background: seed }}
                onClick={() => changeSeed(seed.toUpperCase())}
              >
                {settings.sourceColor === seed && <Icon name="check" />}
              </button>
            ))}
          </div>
          <details className={styles.keys}>
            <summary>
              Key colors <Icon name="expand_more" size={18} />
            </summary>
            {accents.map((role) => (
              <div className={styles.keyRow} key={role}>
                <label>
                  <input
                    type="color"
                    aria-label={`${role} key color`}
                    value={settings.keyColors[role] ?? palette.light[role]}
                    onChange={(event) => keyColor(role, event.target.value as HexColor)}
                  />
                  {role}
                </label>
                {settings.keyColors[role] ? (
                  <button type="button" onClick={() => keyColor(role)} aria-label={`Reset ${role} key color`}>
                    Reset
                  </button>
                ) : (
                  <span>Automatic</span>
                )}
              </div>
            ))}
          </details>
        </fieldset>
        <div className={styles.control}>
          <span>Color scheme</span>
          <SegmentedButton
            fullWidth
            disabled={!generator}
            slotProps={{ root: { 'aria-label': 'Color scheme variant' } }}
            value={settings.variant}
            onChange={(_, value) => update({ variant: value === 'expressive' ? 'expressive' : 'tonalSpot' })}
          >
            <ButtonSegment value="tonalSpot">Tonal Spot</ButtonSegment>
            <ButtonSegment value="expressive">Expressive</ButtonSegment>
          </SegmentedButton>
        </div>
        <div className={styles.control}>
          <div className={styles.line}>
            <span>Contrast level</span>
            <code>{settings.contrastLevel.toFixed(1)}</code>
          </div>
          <Slider
            variant="centered"
            getAriaLabel={() => 'Contrast level'}
            disabled={!generator}
            min={-1}
            max={1}
            step={0.1}
            shiftStep={0.2}
            value={settings.contrastLevel}
            onChange={(_, value) => update({ contrastLevel: Number(value.toFixed(1)) })}
          />
        </div>
        <label className={styles.control}>
          Typography
          <select value={settings.fontFamily} onChange={(event) => update({ fontFamily: event.target.value })}>
            {fonts.map(([label, value]) => (
              <option key={label} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <div className={styles.control}>
          <div className={styles.line}>
            <span>Large corner radius</span>
            <code>{settings.radius}px</code>
          </div>
          <Slider
            getAriaLabel={() => 'Large corner radius'}
            max={40}
            value={settings.radius}
            onChange={(_, value) => update({ radius: value })}
          />
        </div>
        <div className={styles.control}>
          <span>Motion</span>
          <SegmentedButton
            fullWidth
            slotProps={{ root: { 'aria-label': 'Motion scheme' } }}
            value={settings.motionScheme}
            onChange={(_, value) => update({ motionScheme: value === 'standard' ? 'standard' : 'expressive' })}
          >
            <ButtonSegment value="standard">Standard</ButtonSegment>
            <ButtonSegment value="expressive">Expressive</ButtonSegment>
          </SegmentedButton>
        </div>
      </section>
      <div className={styles.output}>
        <div className={styles.preview}>
          <div className={styles.line}>
            <h2>Live preview</h2>
            <div className={styles.modes}>
              {(['light', 'dark'] as const).map((m) => (
                <button
                  type="button"
                  aria-label={`Preview ${m} mode`}
                  key={m}
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                >
                  <Icon name={`${m}_mode`} size={18} />
                  <span>{m}</span>
                </button>
              ))}
            </div>
          </div>
          <ThemeProvider colorScheme={mode} slotProps={{ root: { style: variables, className: styles.screen } }}>
            <TripPreview />
          </ThemeProvider>
        </div>
        <Swatches palette={palette} mode={mode} />
        <section className={styles.export}>
          <div className={styles.line}>
            <h2>Export theme</h2>
            <div className={styles.downloads}>
              <Button
                variant="tonal"
                startIcon={<Icon name="download" />}
                slotProps={{ root: { onClick: () => download(source, 'theme.ts', 'text/plain') } }}
              >
                TypeScript
              </Button>
              <Button
                variant="outlined"
                startIcon={<Icon name="download" />}
                slotProps={{ root: { onClick: () => download(themeCss(variables), 'theme.css', 'text/css') } }}
              >
                CSS
              </Button>
            </div>
          </div>
          <p>
            Use the configuration at build time or on the server. For CSS, apply <code>app-theme</code> to your
            ThemeProvider root. Load the selected font in your app.
          </p>
          <div className="code-block">
            <div className="code-toolbar">
              <span>theme.ts</span>
              <CopyButton text={source} label="Copy configuration" />
            </div>
            <CodeArea>
              <code>{source}</code>
            </CodeArea>
          </div>
        </section>
      </div>
    </div>
  );
}
