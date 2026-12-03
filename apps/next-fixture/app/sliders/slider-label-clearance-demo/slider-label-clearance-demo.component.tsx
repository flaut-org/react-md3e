'use client';

import type { ComponentPropsWithRef } from 'react';
import { Slider } from '@flaut-travel/react-md3e/slider';
import type { SliderSize } from '@flaut-travel/react-md3e/slider';
import styles from './slider-label-clearance-demo.module.css';

const sizes: readonly SliderSize[] = ['extraSmall', 'small', 'medium', 'large', 'extraLarge'];

function ForwardingRoot({ children, ...props }: ComponentPropsWithRef<'div'>) {
  return <div {...props}>{children}</div>;
}

function ForwardingValue({ children, ...props }: ComponentPropsWithRef<'span'>) {
  return <span {...props}>{children}</span>;
}

export function SliderLabelClearanceDemo() {
  return (
    <section className={styles.root} aria-label="Owned slider labels">
      <h2>Value feedback and field labels</h2>
      <button type="button" data-testid="slider-clearance-focus-outside">
        Focus outside sliders
      </button>
      {sizes.map((size) => (
        <Slider
          key={size}
          size={size}
          label={`${size} persistent feedback`}
          defaultValue={30}
          valueLabelDisplay="on"
          slots={size === 'medium' ? { root: 'section' } : {}}
          slotProps={{ root: { 'data-testid': `slider-clearance-${size}` } }}
        />
      ))}
      <Slider
        label="Automatic feedback"
        defaultValue={30}
        valueLabelDisplay="auto"
        slotProps={{ root: { 'data-testid': 'slider-clearance-auto' } }}
      />
      <Slider
        label="Forwarded automatic feedback"
        defaultValue={30}
        valueLabelDisplay="auto"
        slots={{ root: ForwardingRoot, valueLabel: ForwardingValue }}
        slotProps={{ root: { 'data-testid': 'slider-clearance-forwarding' } }}
      />
      <div className={styles.scaled} dir="rtl">
        <Slider
          label="A longer descriptive field label with larger theme typography that can wrap"
          defaultValue={30}
          valueLabelDisplay="on"
          slotProps={{ root: { 'data-testid': 'slider-clearance-scaled' } }}
        />
      </div>
      <Slider
        label="Feedback disabled"
        defaultValue={30}
        valueLabelDisplay="off"
        slotProps={{ root: { 'data-testid': 'slider-clearance-off' } }}
      />
      <div className={styles.unlabelled}>
        <Slider
          defaultValue={30}
          valueLabelDisplay="on"
          slotProps={{
            root: { 'aria-label': 'Unlabelled visual feedback', 'data-testid': 'slider-clearance-unlabelled' },
          }}
        />
      </div>
      <Slider
        label="Vertical feedback"
        orientation="vertical"
        defaultValue={60}
        valueLabelDisplay="on"
        slotProps={{ root: { 'data-testid': 'slider-clearance-vertical' } }}
      />
    </section>
  );
}
