import {
  argbFromHex,
  DynamicScheme,
  Hct,
  hexFromArgb,
  TonalPalette,
  Variant,
} from '@material/material-color-utilities';
import type { ColorRole, ColorScheme, HexColor } from '@flaut-travel/react-md3e/theme';
import { accents, tones } from './theme-data';
import type { ThemeSettings, Palette } from './theme-data';

export function buildPalette(
  { sourceColor, variant, contrastLevel, keyColors }: ThemeSettings,
  roles: ColorScheme,
): Palette {
  const overrides = Object.fromEntries(
    Object.entries(keyColors).map(([key, value]) => [`${key}Palette`, TonalPalette.fromInt(argbFromHex(value))]),
  );
  const sourceColorHct = Hct.fromInt(argbFromHex(sourceColor));

  function scheme(isDark: boolean) {
    return new DynamicScheme({
      sourceColorHct,
      isDark,
      contrastLevel,
      specVersion: '2025',
      variant: variant === 'expressive' ? Variant.EXPRESSIVE : Variant.TONAL_SPOT,
      ...overrides,
    });
  }

  function resolve(colors: DynamicScheme) {
    const values = {} as Record<ColorRole, HexColor>;

    for (const key of Object.keys(roles) as ColorRole[]) {
      values[key] = hexFromArgb(colors[key]) as HexColor;
    }

    return values;
  }

  const light = scheme(false);
  const samples = {} as Palette['samples'];

  for (const key of accents) {
    samples[key] = tones.map((tone) => hexFromArgb(light[`${key}Palette`].tone(tone)));
  }

  return { light: resolve(light), dark: resolve(scheme(true)), samples };
}
