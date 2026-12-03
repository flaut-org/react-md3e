import { Slider, ThemeProvider } from '@flaut-travel/react-md3e';
import { SliderDemo } from './slider-demo/slider-demo.component';
import { SliderLabelClearanceDemo } from './slider-label-clearance-demo/slider-label-clearance-demo.component';
import styles from './sliders.module.css';

export default function SlidersPage() {
  return (
    <ThemeProvider colorScheme="light">
      <main>
        <h1>Sliders</h1>
        <section className={styles.stack} aria-label="Server composition">
          <Slider
            label="Server brightness"
            defaultValue={25}
            slotProps={{
              root: {
                'data-testid': 'server-slider',
              },
            }}
          />
          <Slider
            label="Server balance"
            variant="centered"
            min={-100}
            max={100}
            defaultValue={-40}
            slotProps={{
              root: {
                'data-testid': 'server-centered',
              },
            }}
          />
          {(['extraSmall', 'small', 'medium', 'large', 'extraLarge'] as const).map((size) => (
            <Slider
              key={size}
              label={`${size} size`}
              size={size}
              defaultValue={50}
              slotProps={{
                root: {
                  'data-testid': `size-${size}`,
                },
              }}
            />
          ))}
        </section>
        <SliderDemo />
        <SliderLabelClearanceDemo />
      </main>
    </ThemeProvider>
  );
}
