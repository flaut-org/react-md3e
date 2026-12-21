import type { ColorScheme, HexColor, Theme, ThemeOptions } from '@flaut-travel/react-md3e/theme';

export const accents = ['primary', 'secondary', 'tertiary'] as const;
export const tones = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 100];
export type Accent = (typeof accents)[number];

export interface ThemeSettings {
  sourceColor: HexColor;
  keyColors: Partial<Record<Accent, HexColor>>;
  variant: Theme['variant'];
  contrastLevel: number;
  motionScheme: Theme['motionScheme'];
  fontFamily: string;
  radius: number;
}

export interface Palette {
  light: ColorScheme;
  dark: ColorScheme;
  samples: Record<Accent, string[]>;
}

export interface ThemeDefaults {
  initial: ThemeSettings;
  palette: Palette;
  variables: Theme['cssVariables'];
  standardMotion: Theme['cssVariables'];
}

export function themeSource(settings: ThemeSettings) {
  const { sourceColor, variant, contrastLevel, motionScheme, keyColors, fontFamily, radius } = settings;
  const options: ThemeOptions = {
    sourceColor,
    variant,
    contrastLevel,
    motionScheme,
    ...(Object.keys(keyColors).length ? { keyColors } : {}),
    typography: { brandFontFamily: fontFamily, plainFontFamily: fontFamily },
    shape: { large: radius },
  };

  return `import { createTheme } from '@flaut-travel/react-md3e/theme';\n\nexport const theme = createTheme(${JSON.stringify(options, null, 2)});\n`;
}

export function themeVariables(defaults: ThemeDefaults, settings: ThemeSettings, palette: Palette) {
  const variables: Record<`--${string}`, string> = {
    ...defaults.variables,
    ...(settings.motionScheme === 'standard' ? defaults.standardMotion : {}),
    '--md-sys-shape-corner-large': `${settings.radius}px`,
  };

  for (const [name, light] of Object.entries(palette.light)) {
    const role = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

    variables[`--md-sys-color-${role}`] = `light-dark(${light}, ${palette.dark[name as keyof ColorScheme]})`;
  }

  for (const key of Object.keys(variables) as (keyof typeof variables)[]) {
    if (key.startsWith('--md-sys-typescale-') && key.endsWith('-font')) {
      variables[key] = settings.fontFamily;
    }
  }

  return variables;
}

export function themeCss(variables: Theme['cssVariables']) {
  const rows = Object.entries(variables).map(([key, value]) => `  ${key}: ${value};`);

  return `.app-theme {\n${rows.join('\n')}\n}\n`;
}
