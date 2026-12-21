import { RouterLink as Link } from '@/ui/router-link';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { Icon } from '@/ui/icon';
import { Builder } from './builder';
import { accents, tones } from './theme-data';
import type { Palette } from './theme-data';
import styles from './theming.module.css';

export const metadata = { title: 'Theme builder' };

export default function ThemingPage() {
  const theme = createTheme();
  const standard = createTheme({ motionScheme: 'standard' });
  const samples = {} as Palette['samples'];

  for (const role of accents) {
    samples[role] = tones.map((tone) => theme.palettes[role][tone]!);
  }

  return (
    <main id="main" className={styles.page}>
      <header className={styles.intro}>
        <div>
          <h1>Theme builder</h1>
          <p>Choose a seed color, try the components, and export your theme.</p>
        </div>
        <Link href="/guides/theming/">
          Theming guide <Icon name="arrow_forward" size={18} />
        </Link>
      </header>
      <Builder
        defaults={{
          initial: {
            sourceColor: theme.sourceColor,
            variant: theme.variant,
            contrastLevel: theme.contrastLevel,
            motionScheme: theme.motionScheme,
            fontFamily: theme.typography.bodyLarge.fontFamily,
            radius: theme.shape.large,
            keyColors: {},
          },
          variables: theme.cssVariables,
          palette: { light: theme.schemes.light, dark: theme.schemes.dark, samples },
          standardMotion: Object.fromEntries(
            Object.entries(standard.cssVariables).filter(([key]) => key.startsWith('--md-sys-motion-')),
          ),
        }}
      />
    </main>
  );
}
