import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Search } from '../search.component';
import type { SearchSlotProps, SearchSlots } from '../search.types';
import { Button } from '../../button/button.component';
import { Surface } from '../../surface/surface.component';

function ForwardingInput(props: ComponentPropsWithRef<'input'>) {
  return <input {...props} />;
}

export const slots = {
  root: 'section',
  anchor: Surface,
  bar: 'div',
  input: ForwardingInput,
  leading: 'span',
  trailing: 'span',
  clearButton: Button,
  portal: 'div',
  backdrop: 'div',
  paper: Surface,
  header: 'header',
  viewBar: 'div',
  viewInput: ForwardingInput,
  viewLeading: 'span',
  viewTrailing: 'span',
  viewClearButton: Button,
  backButton: Button,
  viewActions: 'span',
  results: 'section',
  resultsContent: 'div',
  loadingIndicator: 'div',
  empty: 'p',
  status: 'div',
} satisfies SearchSlots;

export const slotProps = {
  root: (state) => ({
    'ref': createRef<HTMLDivElement>(),
    'id': 'destination-search',
    'dir': 'rtl',
    'data-query': state.value,
    'data-open': state.open,
    'data-disabled': state.disabled,
    'style': { maxWidth: 500 },
  }),
  bar: { ref: createRef<HTMLDivElement>(), onClick: (event) => event.currentTarget.focus() },
  input: { 'ref': createRef<HTMLInputElement>(), 'aria-describedby': 'help', 'autoComplete': 'off' },
  leading: { title: 'Leading' },
  trailing: { className: 'trailing' },
  clearButton: { 'ref': createRef<HTMLButtonElement>(), 'aria-label': 'Clear destinations' },
  anchor: { className: 'anchor' },
  portal: { 'data-testid': 'portal' },
  backdrop: { 'data-testid': 'backdrop' },
  paper: (state) => ({ 'ref': createRef<HTMLDivElement>(), 'id': 'search-view', 'data-layout': state.layout }),
  header: { className: 'header' },
  viewBar: { ref: createRef<HTMLDivElement>() },
  viewInput: { 'ref': createRef<HTMLInputElement>(), 'aria-describedby': 'view-help' },
  viewLeading: { title: 'View leading' },
  viewTrailing: { className: 'view-trailing' },
  viewClearButton: { 'aria-label': 'Clear query' },
  backButton: { ref: createRef<HTMLButtonElement>(), onClick: (event) => event.currentTarget.focus() },
  viewActions: { title: 'View actions' },
  results: (state) => ({ 'aria-busy': state.loading }),
  resultsContent: { ref: createRef<HTMLDivElement>(), onKeyDown: (event) => event.preventDefault() },
  loadingIndicator: (state) => ({ 'data-loading': state.loading }),
  empty: { className: 'empty' },
  status: { 'data-testid': 'status' },
} satisfies SearchSlotProps;

export const composed = <Search label="Destinations" slots={slots} slotProps={slotProps} />;

// @ts-expect-error Generic root styling belongs in slotProps.root.
export const invalidClass = <Search label="Search" className="search" />;
// @ts-expect-error Generic native ids belong in slotProps.root.
export const invalidId = <Search label="Search" id="search" />;
// @ts-expect-error Generic native direction belongs in slotProps.root.
export const invalidDir = <Search label="Search" dir="rtl" />;
// @ts-expect-error Generic native refs belong in slotProps.root.
export const invalidRef = <Search label="Search" ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Generic events belong to the native slot.
export const invalidEvent = <Search label="Search" onFocus={() => {}} />;
// @ts-expect-error Query input refs are native input refs.
export const invalidInputRef = <Search label="Search" slotProps={{ input: { ref: createRef<HTMLDivElement>() } }} />;
// @ts-expect-error Search uses CSS choreography; there is no replaceable transition component.
export const invalidTransition = <Search label="Search" slots={{ transition: 'div' }} />;
// @ts-expect-error Search owns the result children; slot content cannot silently replace them.
export const invalidChildren = <Search label="Search" slotProps={{ resultsContent: { children: 'Other results' } }} />;
// @ts-expect-error Native styles belong to a slot.
export const invalidStyle = <Search label="Search" style={{ color: 'red' }} />;
