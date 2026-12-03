import { createRef } from 'react';
import { ProgressIndicator } from '@flaut-travel/react-md3e';
import type { ProgressIndicatorProps } from '@flaut-travel/react-md3e/progress-indicator';

export const progress = (
  <ProgressIndicator
    type="circular"
    variant="determinate"
    value={42}
    appearance="wavy"
    thickness={8}
    slotProps={{ root: { 'aria-label': 'Download', 'ref': createRef<HTMLSpanElement>() } }}
  />
);
export const unknown = <ProgressIndicator value={null} slotProps={{ root: { 'aria-label': 'Preparing' } }} />;
export const labelled: ProgressIndicatorProps = { value: 50, slotProps: { root: { 'aria-labelledby': 'task-title' } } };
// @ts-expect-error Determinate mode needs a value.
export const missing = <ProgressIndicator variant="determinate" slotProps={{ root: { 'aria-label': 'Download' } }} />;
// @ts-expect-error These MD3 appearances are flat and wavy.
export const invalid = <ProgressIndicator appearance="buffer" slotProps={{ root: { 'aria-label': 'Download' } }} />;
// @ts-expect-error A non-decorative indicator must have an accessible name.
export const unnamed = <ProgressIndicator />;
