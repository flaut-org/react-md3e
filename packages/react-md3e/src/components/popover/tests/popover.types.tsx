import { createRef } from 'react';
import { Popover } from '../popover.component';
import type { PopoverPlacement } from '../popover.types';
import { PopoverClose } from '../popover-close/popover-close.component';
import { Button } from '../../button/button.component';

export const popover = (
  <Popover
    trigger={<Button>Open</Button>}
    slotProps={{ paper: { 'aria-label': 'Options', 'ref': createRef<HTMLDivElement>() } }}
    placement="bottom-start"
    initialFocus={createRef<HTMLInputElement>()}
    onOpenChange={(open, event) => {
      event.preventDefault();

      return open;
    }}
  >
    <PopoverClose variant="filled">Done</PopoverClose>
  </Popover>
);
// @ts-expect-error a popup needs an accessible name.
export const unnamed = <Popover trigger={<Button>Open</Button>} />;
// @ts-expect-error the trigger is required for accessible interaction.
export const missingTrigger = <Popover slotProps={{ paper: { 'aria-label': 'Options' } }} />;
// @ts-expect-error placement is a finite side/alignment union.
export const invalidPlacement: PopoverPlacement = 'diagonal';
