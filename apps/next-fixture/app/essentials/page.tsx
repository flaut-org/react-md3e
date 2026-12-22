import { Skeleton, Divider, Typography, ThemeProvider } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { EssentialsDemo } from './essentials-demo/essentials-demo.component';
import { DisclosureControls } from './disclosure-controls/disclosure-controls.component';

const forest = createTheme({ sourceColor: '#386a20', typography: { plainFontFamily: 'Arial, sans-serif' } });
const itinerary = 'Select a ✈️ flight from Київ to القاهرة and a return date.';

export default function EssentialsPage() {
  return (
    <ThemeProvider theme={forest} colorScheme="light">
      <main>
        <Typography component="h1" variant="headlineLarge">
          Homepage essentials
        </Typography>
        <section aria-label="Loading placeholders" data-testid="skeletons" aria-busy="true">
          <Skeleton width={200} height={24} />
          <Skeleton variant="rounded" width={200} height={80} animation="wave" />
          <Skeleton variant="circular" width={48} height={48} animation={false} />
          <Skeleton
            width={200}
            slotProps={{
              root: {
                'data-testid': 'inert-skeleton',
              },
            }}
          >
            <button type="button">Hidden skeleton action</button>
          </Skeleton>
        </section>
        <Divider
          variant="middle"
          slotProps={{
            root: {
              'data-testid': 'horizontal-divider',
            },
          }}
        />
        <div className="essentials-divider-row">
          <span>Language</span>
          <Divider
            orientation="vertical"
            flexItem
            slotProps={{
              root: {
                'data-testid': 'vertical-divider',
              },
            }}
          />
          <span>Currency</span>
        </div>
        <EssentialsDemo />
        <DisclosureControls trigger={<span>Server span</span>} />
        <div style={{ width: 180, lineHeight: 1.5 }}>
          <div data-testid="itinerary">{itinerary}</div>
          <div data-testid="skeleton-content">
            <Skeleton variant="rectangular" animation={false}>
              {itinerary}
            </Skeleton>
            <Skeleton animation={false}>
              <span>{itinerary}</span>
            </Skeleton>
            <Skeleton variant="rounded" animation={false}>
              <>
                {itinerary.slice(0, 9)}
                {itinerary.slice(9)}
              </>
            </Skeleton>
            <Skeleton variant="circular" width={48} height={48} animation={false}>
              {0}
            </Skeleton>
          </div>
        </div>
      </main>
    </ThemeProvider>
  );
}
