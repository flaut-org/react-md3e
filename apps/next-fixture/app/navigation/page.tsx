import { Suspense } from 'react';
import { connection } from 'next/server';
import {
  NavigationBar,
  NavigationRail,
  NavigationDrawer,
  NavigationItem,
  ThemeProvider,
} from '@flaut-travel/react-md3e';
import { NavigationDemo } from './navigation-demo/navigation-demo.component';

async function StreamedDestination() {
  await connection();
  await new Promise((resolve) => {
    setTimeout(resolve, 250);
  });

  return (
    <NavigationItem
      value="streamed"
      icon="◇"
      slotProps={{
        root: {
          'data-testid': 'streamed-navigation-item',
        },
      }}
    >
      Streamed destination
    </NavigationItem>
  );
}

export default function NavigationPage() {
  return (
    <main>
      <h1>Navigation</h1>
      <ThemeProvider colorScheme="light">
        <section>
          <h2>Server composition</h2>
          <NavigationBar
            defaultValue="home"
            iconPosition="top"
            slotProps={{
              root: {
                'aria-label': 'Server navigation',
                'data-testid': 'server-navigation',
              },
            }}
          >
            <NavigationItem value="home" icon="⌂">
              Home
            </NavigationItem>
            <NavigationItem value="search" icon="⌕">
              Explore
            </NavigationItem>
            <Suspense fallback={<span>Loading destination</span>}>
              <StreamedDestination />
            </Suspense>
          </NavigationBar>
          <NavigationBar
            variant="baseline"
            defaultValue={0}
            slotProps={{
              root: {
                'aria-label': 'Baseline bar',
                'data-testid': 'baseline-bar',
              },
            }}
          >
            <NavigationItem value={0} icon="⌂">
              Home
            </NavigationItem>
            <NavigationItem value={1} icon="◇">
              Saved
            </NavigationItem>
          </NavigationBar>
        </section>
        <section style={{ display: 'flex', blockSize: 420, overflowX: 'auto' }}>
          <NavigationRail
            defaultValue="home"
            slotProps={{
              root: {
                'aria-label': 'Server rail',
                'data-testid': 'server-rail',
              },
            }}
          >
            <NavigationItem value="home" icon="⌂">
              Home
            </NavigationItem>
            <NavigationItem value="saved" icon="◇">
              Saved
            </NavigationItem>
          </NavigationRail>
          <NavigationRail
            appearance="baseline"
            defaultValue="home"
            slotProps={{
              root: {
                'aria-label': 'Baseline rail',
                'data-testid': 'baseline-rail',
              },
            }}
          >
            <NavigationItem value="home" icon="⌂">
              Home
            </NavigationItem>
            <NavigationItem value="saved" icon="◇">
              Saved
            </NavigationItem>
          </NavigationRail>
          <NavigationDrawer
            variant="standard"
            header="Mail"
            defaultValue="inbox"
            slotProps={{
              root: {
                'aria-label': 'Server drawer',
                'data-testid': 'server-drawer',
              },
            }}
          >
            <NavigationItem value="travel" icon="◇">
              International journeys and travel reservations across the entire world
            </NavigationItem>
            <NavigationItem value="inbox" icon="▣" badge="24">
              Inbox
            </NavigationItem>
            <NavigationItem value="outbox" icon="▷">
              Outbox
            </NavigationItem>
          </NavigationDrawer>
        </section>
        <NavigationDemo />
      </ThemeProvider>
      <ThemeProvider colorScheme="dark" slotProps={{ root: { 'dir': 'rtl', 'data-testid': 'dark-navigation' } }}>
        <NavigationBar
          defaultValue="home"
          iconPosition="start"
          slotProps={{
            root: {
              'aria-label': 'Dark RTL navigation',
            },
          }}
        >
          <NavigationItem value="home" icon="⌂">
            Home
          </NavigationItem>
          <NavigationItem value="saved" icon="◇">
            Saved
          </NavigationItem>
        </NavigationBar>
      </ThemeProvider>
    </main>
  );
}
