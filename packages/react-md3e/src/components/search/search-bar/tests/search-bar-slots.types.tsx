import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { SearchBar } from '../search-bar.component';
import type { SearchBarProps, SearchBarSlots, SearchBarSlotProps } from '../search-bar.types';
import { Button } from '../../../button/button.component';
import { Surface } from '../../../surface/surface.component';

function ForwardingInput(props: ComponentPropsWithRef<'input'>) {
  return <input {...props} />;
}

export const slots = {
  root: Surface,
  input: ForwardingInput,
  leading: 'span',
  trailing: 'span',
  clearButton: Button,
} satisfies SearchBarSlots;

export const slotProps = {
  root: (state) => ({
    'id': 'destination-bar',
    'ref': createRef<HTMLDivElement>(),
    'dir': 'rtl',
    'className': 'destination-bar',
    'style': { maxWidth: 480 },
    'data-query': state.value,
    'data-disabled': state.disabled,
    'onClick': (event) => event.preventDefault(),
  }),
  input: (state) => ({
    'ref': createRef<HTMLInputElement>(),
    'aria-describedby': 'destination-help',
    'autoComplete': 'off',
    'data-readonly': state.readOnly,
    'onChange': (event) => event.currentTarget.value,
  }),
  leading: { ref: createRef<HTMLSpanElement>(), className: 'leading' },
  trailing: { 'data-testid': 'trailing' },
  clearButton: (state) => ({ 'ref': createRef<HTMLButtonElement>(), 'data-query': state.value }),
} satisfies SearchBarSlotProps;

export const composed = (
  <SearchBar
    label="Destinations"
    slots={slots}
    slotProps={slotProps}
    inputRef={createRef<HTMLInputElement>()}
    inputProps={{ 'id': 'legacy-query', 'aria-describedby': 'legacy-help' }}
    onChange={(_event, query, reason) => `${reason}:${query}`}
  />
);

// @ts-expect-error Generic native classes belong to slotProps.root.
export const invalidClass = <SearchBar label="Search" className="search" />;
// @ts-expect-error Generic native ids belong to slotProps.root.
export const invalidId = <SearchBar label="Search" id="search" />;
// @ts-expect-error Generic native direction belongs to slotProps.root.
export const invalidDir = <SearchBar label="Search" dir="rtl" />;
// @ts-expect-error Generic native refs belong to slotProps.root.
export const invalidRef = <SearchBar label="Search" ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Generic DOM events belong to the native slot.
export const invalidEvent = <SearchBar label="Search" onKeyDown={() => {}} />;
// @ts-expect-error Generic native styles belong to slotProps.root.
export const invalidStyle = <SearchBar label="Search" style={{ color: 'red' }} />;
// @ts-expect-error Native input refs must target the actual input.
export const invalidInputRef = <SearchBar label="Search" slotProps={{ input: { ref: createRef<HTMLDivElement>() } }} />;
// @ts-expect-error SearchBar owns its input content and adornment composition.
export const invalidChildren = <SearchBar label="Search">Other input</SearchBar>;
// @ts-expect-error Slot content cannot silently replace the component's query.
export const invalidSlotChildren = <SearchBar label="Search" slotProps={{ root: { children: 'Other input' } }} />;
export const invalidAria: SearchBarProps = {
  'label': 'Search',
  // @ts-expect-error Raw ARIA is declared on native slots, including searchbox ARIA.
  'aria-label': 'Native name',
};
