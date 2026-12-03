import { createRef } from 'react';
import { IconButton } from '../icon-button.component';
import type { IconButtonProps } from '../icon-button.types';

export const named = (
  <IconButton
    slotProps={{ root: { 'aria-label': 'Save', 'ref': createRef<HTMLButtonElement>() } }}
    variant="standard"
    width="wide"
    size="extraSmall"
    selected={false}
  >
    <svg />
  </IconButton>
);

export const labelled = (
  <IconButton slotProps={{ root: { 'aria-labelledby': 'save-label' } }}>
    <svg />
  </IconButton>
);

// @ts-expect-error An icon-only control requires an accessible name.
export const unnamed: IconButtonProps = { children: '★' };

export const obsoleteIcon: IconButtonProps = {
  // @ts-expect-error MD2 appearances are not accepted.
  variant: 'contained',
  slotProps: { root: { 'aria-label': 'Save' } },
  children: '★',
};
