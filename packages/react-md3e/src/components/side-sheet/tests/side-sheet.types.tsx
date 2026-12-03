import { createRef } from 'react';
import { SideSheet } from '../side-sheet.component';
import type { SideSheetProps } from '../side-sheet.types';

export const panel = (
  <SideSheet
    slotProps={{ paper: { 'aria-label': 'Options', 'ref': createRef<HTMLDivElement>() } }}
    initialFocus={createRef<HTMLInputElement>()}
    onClose={(_event, reason) => (reason === 'escapeKeyDown' ? false : undefined)}
  >
    Options
  </SideSheet>
);
export const inline = (
  <SideSheet slotProps={{ paper: { 'aria-labelledby': 'title' } }} variant="standard" defaultOpen />
);
// @ts-expect-error Sheets require an accessible panel name.
export const unnamed = <SideSheet />;
export const invalid: SideSheetProps = {
  slotProps: {
    paper: {
      'aria-label': 'Options',
      // @ts-expect-error Panel refs refer to div elements.
      'ref': createRef<HTMLButtonElement>(),
    },
  },
};
