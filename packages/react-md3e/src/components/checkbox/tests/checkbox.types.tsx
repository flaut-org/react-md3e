import { createRef } from 'react';
import { Checkbox } from '../checkbox.component';

export const checkbox = (
  <Checkbox
    inputRef={createRef<HTMLInputElement>()}
    slotProps={{ root: { 'ref': createRef<HTMLSpanElement>(), 'aria-label': 'Updates' } }}
    checked={false}
    indeterminate
    onChange={(event, checked) => {
      event.preventDefault();

      return checked;
    }}
  />
);
// @ts-expect-error checked is boolean, not a string.
export const invalid = <Checkbox checked="true" />;
