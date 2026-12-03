import { createRef } from 'react';
import { BottomSheet } from '../bottom-sheet.component';
import type { BottomSheetProps } from '../bottom-sheet.types';

export const panel = (
  <BottomSheet
    slotProps={{ paper: { 'aria-label': 'Options', 'ref': createRef<HTMLDivElement>() } }}
    initialFocus={createRef<HTMLInputElement>()}
    onClose={(_event, reason) => (reason === 'escapeKeyDown' ? false : undefined)}
  >
    Options
  </BottomSheet>
);
export const inline = (
  <BottomSheet slotProps={{ paper: { 'aria-labelledby': 'title' } }} variant="standard" defaultOpen />
);
// @ts-expect-error Sheets require an accessible panel name.
export const unnamed = <BottomSheet />;
export const invalid: BottomSheetProps = {
  slotProps: {
    paper: {
      'aria-label': 'Options',
      // @ts-expect-error Panel refs refer to div elements.
      'ref': createRef<HTMLButtonElement>(),
    },
  },
};
