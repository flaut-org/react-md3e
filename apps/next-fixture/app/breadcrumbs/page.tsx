import { Fragment, Suspense } from 'react';
import { Breadcrumbs, Button, Card, CardContent, ThemeProvider, Typography } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { BreadcrumbRouteButton } from './breadcrumb-route-button/breadcrumb-route-button.component';
import { BreadcrumbsDemo } from './breadcrumbs-demo/breadcrumbs-demo.component';
import { StreamedBreadcrumbs } from './streamed-breadcrumbs/streamed-breadcrumbs.component';
import './breadcrumbs.css';

const theme = createTheme({ sourceColor: '#386a20', typography: { plainFontFamily: 'Arial, sans-serif' } });
const longTitle = 'ExtraordinarilyLongUnbrokenDestinationNameForTheEntireFamilyHoliday';

function Hierarchy({ prefix }: { readonly prefix: string }) {
  return (
    <Breadcrumbs slotProps={{ root: { 'aria-label': `${prefix} hierarchy`, 'data-testid': `${prefix}-breadcrumbs` } }}>
      <Button variant="text" href="#breadcrumb-destination" slotProps={{ root: { 'data-testid': `${prefix}-home` } }}>
        Home
      </Button>
      <Button variant="text" href="#breadcrumb-destination" slotProps={{ root: { 'data-testid': `${prefix}-places` } }}>
        Destinations
      </Button>
      <span aria-current="page" data-testid={`${prefix}-current`}>
        Kyiv
      </span>
    </Breadcrumbs>
  );
}

export default function BreadcrumbsPage() {
  return (
    <ThemeProvider theme={theme} colorScheme="light" slotProps={{ root: { className: 'breadcrumbs-fixture' } }}>
      <main>
        <Typography component="h1" variant="headlineLarge">
          Material You breadcrumbs
        </Typography>
        <Hierarchy prefix="basic" />
        <section className="breadcrumbs-constrained" aria-label="Wrapping example" data-testid="wrap-parent">
          <Breadcrumbs slotProps={{ root: { 'aria-label': 'Long hierarchy', 'data-testid': 'wrap-breadcrumbs' } }}>
            <Button variant="text" href="#breadcrumb-destination">
              Home
            </Button>
            <Button variant="text" href="#breadcrumb-destination">
              Explore destinations around the world
            </Button>
            <Button variant="text" href="#breadcrumb-destination">
              {longTitle}
            </Button>
            <span aria-current="page">{longTitle}</span>
          </Breadcrumbs>
        </section>
        <section className="breadcrumbs-constrained" aria-label="Scrolling example">
          <Breadcrumbs
            wrap={false}
            slotProps={{ root: { 'aria-label': 'Scrollable hierarchy', 'data-testid': 'scroll-breadcrumbs' } }}
          >
            <Button variant="text" href="#breadcrumb-destination">
              Home
            </Button>
            <Button variant="text" href="#breadcrumb-destination">
              Explore destinations around the world
            </Button>
            <Button variant="text" href="#breadcrumb-destination">
              Europe and neighboring regions
            </Button>
            <Button variant="text" href="#breadcrumb-destination" slotProps={{ root: { 'aria-current': 'page' } }}>
              Current destination
            </Button>
          </Breadcrumbs>
        </section>
        <Breadcrumbs
          separator="/"
          slotProps={{ root: { 'aria-label': 'Slash hierarchy', 'data-testid': 'slash-breadcrumbs' } }}
        >
          <Button variant="text" href="#breadcrumb-destination">
            Home
          </Button>
          <Button variant="text" href="#breadcrumb-destination">
            Destinations
          </Button>
          <span aria-current="page">Kyiv</span>
        </Breadcrumbs>
        <Breadcrumbs
          slotProps={{ root: { 'dir': 'rtl', 'aria-label': 'مسار التنقل', 'data-testid': 'rtl-breadcrumbs' } }}
        >
          <Button variant="text" href="#breadcrumb-destination">
            الرئيسية
          </Button>
          <Button variant="text" href="#breadcrumb-destination">
            الوجهات
          </Button>
          <span aria-current="page">القدس</span>
        </Breadcrumbs>
        <ThemeProvider theme={theme} colorScheme="dark" slotProps={{ root: { className: 'breadcrumbs-themed' } }}>
          <Hierarchy prefix="dark" />
        </ThemeProvider>
        <section className="breadcrumbs-custom-scope" aria-label="Customization example">
          <Breadcrumbs
            slotProps={{
              root: { 'aria-label': 'Customized hierarchy', 'data-testid': 'custom-breadcrumbs' },
              list: { className: 'breadcrumbs-native-list' },
            }}
          >
            <Button
              variant="text"
              href="#breadcrumb-destination"
              slotProps={{ root: { className: 'breadcrumbs-consumer-button' } }}
            >
              Home
            </Button>
            <Button variant="text" href="#breadcrumb-destination">
              Destinations
            </Button>
            <span aria-current="page">Kyiv</span>
          </Breadcrumbs>
        </section>
        <Card>
          <CardContent>
            <Hierarchy prefix="card" />
          </CardContent>
        </Card>
        <Breadcrumbs
          slotProps={{ root: { 'aria-label': 'Fragment hierarchy', 'data-testid': 'fragment-breadcrumbs' } }}
        >
          <Fragment key="ancestors">
            <BreadcrumbRouteButton href="#breadcrumb-destination">Router ancestor</BreadcrumbRouteButton>
            {null}
            {false}
            <Button
              variant="text"
              href="#breadcrumb-destination"
              slotProps={{
                root: {
                  'data-testid': 'breadcrumb-colored',
                  'style': { '--md-comp-button-text-color': theme.schemes.light.tertiary },
                },
              }}
            >
              Explicit child style
            </Button>
          </Fragment>
          {'  '}
          <span aria-current="page">Current label</span>
        </Breadcrumbs>
        <Breadcrumbs slotProps={{ root: { 'data-testid': 'empty-breadcrumbs' } }}>
          {null}
          {false}{' '}
        </Breadcrumbs>
        <Breadcrumbs
          separator={null}
          slotProps={{ root: { 'aria-label': 'Single page', 'data-testid': 'single-breadcrumbs' } }}
        >
          <span aria-current="page">Single page</span>
        </Breadcrumbs>
        <Breadcrumbs slotProps={{ root: { 'aria-label': undefined, 'data-testid': 'undefined-label-breadcrumbs' } }}>
          <span aria-current="page">Only page</span>
        </Breadcrumbs>
        <BreadcrumbsDemo>
          <>
            <BreadcrumbRouteButton href="#breadcrumb-destination">Deferred router ancestor</BreadcrumbRouteButton>
            <span aria-current="page">Deferred current label</span>
          </>
        </BreadcrumbsDemo>
        <Suspense fallback={<p>Loading hierarchy…</p>}>
          <StreamedBreadcrumbs />
        </Suspense>
        <section id="breadcrumb-destination" tabIndex={-1} aria-label="Breadcrumb destination">
          <p>Navigation destination</p>
        </section>
      </main>
    </ThemeProvider>
  );
}
