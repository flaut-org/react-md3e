import { Suspense } from 'react';
import { Link, ThemeProvider, Typography } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { LinkDemo } from './link-demo/link-demo.component';
import { StreamedLink } from './streamed-link/streamed-link.component';
import './links.css';

const theme = createTheme({ sourceColor: '#386a20', typography: { plainFontFamily: 'Arial, sans-serif' } });

export default function LinksPage() {
  return (
    <ThemeProvider theme={theme} colorScheme="light" slotProps={{ root: { className: 'link-fixture' } }}>
      <main>
        <Typography component="h1" variant="headlineLarge">
          Material 3 links
        </Typography>
        <section aria-label="Underline styles" className="link-examples">
          {(['always', 'hover', 'none'] as const).map((underline) => (
            <Typography key={underline} component="p" variant="bodyLarge">
              <Link
                underline={underline}
                slotProps={{ root: { 'href': '#link-destination', 'data-testid': `link-${underline}` } }}
              >
                {underline} underline
              </Link>
            </Typography>
          ))}
        </section>
        <Typography
          component="p"
          variant="titleLarge"
          color="tertiary"
          slotProps={{ root: { 'data-testid': 'link-prose' } }}
        >
          Explore{' '}
          <Link slotProps={{ root: { 'href': '#link-destination', 'data-testid': 'link-primary' } }}>
            nearby places
          </Link>
          {' and '}
          <Link color="inherit" slotProps={{ root: { 'href': '#link-destination', 'data-testid': 'link-inherit' } }}>
            continue planning
          </Link>
          .
        </Typography>
        <Link
          variant="labelLarge"
          emphasized
          color="tertiary"
          slotProps={{ root: { 'href': '#link-destination', 'data-testid': 'link-role' } }}
        >
          Emphasized Material role
        </Link>
        <ThemeProvider
          theme={theme}
          colorScheme="dark"
          slotProps={{ root: { 'className': 'link-theme-example', 'data-testid': 'link-dark-scope' } }}
        >
          <Typography component="p" variant="bodyLarge">
            <Link slotProps={{ root: { 'href': '#link-destination', 'data-testid': 'link-dark' } }}>
              Dark theme navigation
            </Link>
          </Typography>
        </ThemeProvider>
        <div className="link-narrow" data-testid="link-narrow" dir="rtl">
          <Typography component="p" variant="bodyLarge" slotProps={{ root: { 'data-testid': 'link-rtl-paragraph' } }}>
            شاهد{' '}
            <Link slotProps={{ root: { 'href': '#link-destination', 'data-testid': 'link-rtl' } }}>
              أفضل الوجهات للرحلة القادمة مع العائلة والأصدقاء
            </Link>{' '}
            اليوم.
          </Typography>
        </div>
        <Link
          noWrap
          slotProps={{
            root: { 'href': '#link-destination', 'className': 'link-truncated', 'data-testid': 'link-truncated' },
          }}
        >
          A long destination title remaining available in the accessible name
        </Link>
        <LinkDemo />
        <Suspense fallback={<p>Loading navigation…</p>}>
          <StreamedLink />
        </Suspense>
        <section id="link-destination" tabIndex={-1} aria-label="Link destination">
          <p>Navigation destination</p>
        </section>
      </main>
    </ThemeProvider>
  );
}
