import Link from 'next/link';
import { Surface, ThemeProvider, Typography } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import type { TypeScaleRole } from '@flaut-travel/react-md3e';
import { TypographyDemo } from './typography-demo/typography-demo.component';
import '../forest.generated.css';

const forest = createTheme({
  sourceColor: '#386a20',
  typography: {
    brandFontFamily: 'Georgia, serif',
    plainFontFamily: 'Arial, sans-serif',
    bodyLarge: { fontSize: 18, lineHeight: 28 },
    bodyLargeEmphasized: { fontSize: 18, lineHeight: 28, fontWeight: 600 },
  },
});
const roles = Object.keys(forest.typography).filter((role) => !role.endsWith('Emphasized')) as TypeScaleRole[];

export default function TypographyPage() {
  return (
    <ThemeProvider theme={forest} colorScheme="light">
      <main>
        <Typography component="h1" variant="displaySmall">
          Material 3 typography
        </Typography>
        <Typography component="p">Native semantics with independent MD3 styling.</Typography>
        <section aria-label="Type scale" className="typography-gallery">
          {roles.map((variant) => (
            <div key={variant} className="typography-example-row">
              <Typography
                component="p"
                variant={variant}
                slotProps={{
                  root: {
                    'data-testid': `type-${variant}`,
                  },
                }}
              >
                {variant}
              </Typography>
              <Typography
                component="p"
                variant={variant}
                emphasized
                slotProps={{
                  root: {
                    'data-testid': `type-${variant}-emphasized`,
                  },
                }}
              >
                {variant} emphasized
              </Typography>
            </div>
          ))}
        </section>
        <section>
          <Typography
            component="h2"
            variant="titleLarge"
            slotProps={{
              root: {
                'data-testid': 'semantic-heading',
              },
            }}
          >
            A second-level section
          </Typography>
          <Typography
            component="p"
            variant="bodyLarge"
            slotProps={{
              root: {
                'data-testid': 'rich-text',
              },
            }}
          >
            Choose <strong>direct flights</strong>, travel <em>today</em>, <b>bold</b> and <i>italic</i>.
            <Typography
              component="span"
              variant="inherit"
              slotProps={{
                root: {
                  'data-testid': 'inherited-text',
                },
              }}
            >
              {' '}
              Inherited metrics.
            </Typography>
          </Typography>
          <Typography
            component="strong"
            variant="labelLarge"
            emphasized
            slotProps={{
              root: {
                'data-testid': 'semantic-strong',
              },
            }}
          >
            Important label
          </Typography>
          <Typography
            component="em"
            variant="bodySmall"
            slotProps={{
              root: {
                'data-testid': 'semantic-em',
              },
            }}
          >
            An emphasized word
          </Typography>
          <Typography
            component={Link}
            variant="bodyLarge"
            color="primary"
            slotProps={{
              root: {
                'href': '/',
                'data-testid': 'custom-link',
              },
            }}
          >
            Return home
          </Typography>
          <Typography
            component="p"
            noWrap
            slotProps={{
              root: {
                'className': 'typography-truncated',
                'data-testid': 'truncated-text',
              },
            }}
          >
            A long destination name that should be truncated while remaining available in the DOM.
          </Typography>
          <Typography
            component="p"
            align="end"
            slotProps={{
              root: {
                'data-testid': 'logical-alignment',
                'dir': 'rtl',
              },
            }}
          >
            محاذاة النص
          </Typography>
          <Surface
            color="primaryContainer"
            slotProps={{
              root: {
                className: 'typography-example-pad',
              },
            }}
          >
            <Typography
              slotProps={{
                root: {
                  'data-testid': 'inherited-color',
                },
              }}
            >
              Inherited surface content color
            </Typography>
            <Typography
              component="p"
              color="onPrimaryContainer"
              slotProps={{
                root: {
                  'data-testid': 'explicit-color',
                },
              }}
            >
              Explicit theme color
            </Typography>
          </Surface>
          <ThemeProvider
            theme={forest}
            colorScheme="dark"
            slotProps={{ root: { 'className': 'typography-example-pad', 'data-testid': 'typography-dark' } }}
          >
            <Typography
              component="p"
              color="primary"
              emphasized
              slotProps={{
                root: {
                  'data-testid': 'dark-text',
                },
              }}
            >
              Dark theme type
            </Typography>
          </ThemeProvider>
          <ThemeProvider
            colorScheme="light"
            slotProps={{ root: { className: 'forest-static typography-example-pad' } }}
          >
            <Typography
              variant="bodyLarge"
              emphasized
              slotProps={{
                root: {
                  'data-testid': 'static-type',
                },
              }}
            >
              Build-time theme CSS
            </Typography>
          </ThemeProvider>
        </section>
        <TypographyDemo />
      </main>
    </ThemeProvider>
  );
}
