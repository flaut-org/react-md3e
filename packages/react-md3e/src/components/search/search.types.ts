import type { ComponentPropsWithRef, Ref, ReactNode } from 'react';
import type { SlotProps, SlotPropsMap, Slots } from '../../internal/slots/slots.types';
import type { SearchChangeReason, SearchInputProps } from './search-bar/search-bar.types';

export type SearchLayout = 'auto' | 'docked' | 'fullScreen';
export type SearchCloseReason = 'escapeKeyDown' | 'clickAway' | 'backButtonClick' | 'programmatic';
export type SearchContainer = HTMLElement | null | (() => HTMLElement | null);
export type SearchViewProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'role' | 'aria-modal' | 'aria-label'>;
interface SearchElements {
  readonly root: 'div';
  readonly anchor: 'div';
  readonly bar: 'div';
  readonly input: 'input';
  readonly leading: 'span';
  readonly trailing: 'span';
  readonly clearButton: 'button';
  readonly portal: 'div';
  readonly backdrop: 'div';
  readonly paper: 'div';
  readonly header: 'div';
  readonly viewBar: 'div';
  readonly viewInput: 'input';
  readonly viewLeading: 'span';
  readonly viewTrailing: 'span';
  readonly viewClearButton: 'button';
  readonly backButton: 'button';
  readonly viewActions: 'span';
  readonly results: 'div';
  readonly resultsContent: 'div';
  readonly loadingIndicator: 'div';
  readonly empty: 'div';
  readonly status: 'p';
}

export type SearchSlots = Slots<SearchElements>;
export interface SearchOwnerState extends Omit<SearchProps, 'slots' | 'slotProps'> {
  readonly value: string;
  readonly open: boolean;
  readonly defaultOpen: boolean;
  readonly layout: SearchLayout;
  readonly keepMounted: boolean;
  readonly disableEscapeKeyDown: boolean;
  readonly disabled: boolean;
  readonly readOnly: boolean;
  readonly fullWidth: boolean;
  readonly disableClearable: boolean;
  readonly loading: boolean;
}
export type SearchSlotProps = SlotPropsMap<SearchElements, SearchOwnerState>;

/** Resolved once by Search so private parts receive live Search state, not their own sub-state. */
export type SearchResolvedSlotProps = {
  readonly [Name in keyof SearchElements]?: SlotProps<SearchElements[Name]> | undefined;
};

export interface SearchProps {
  readonly label: string;
  readonly placeholder?: string | undefined;
  readonly value?: string | undefined;
  readonly defaultValue?: string | undefined;
  readonly onChange?: ((event: Event, value: string, reason: SearchChangeReason) => void) | undefined;
  readonly name?: string | undefined;
  readonly form?: string | undefined;
  readonly disabled?: boolean | undefined;
  readonly readOnly?: boolean | undefined;
  readonly fullWidth?: boolean | undefined;
  readonly leading?: ReactNode;
  readonly trailing?: ReactNode;
  readonly disableClearable?: boolean | undefined;
  readonly clearText?: string | undefined;
  /** Compatibility alias for the persistent input ref; slotProps.input.ref also remains attached. */
  readonly inputRef?: Ref<HTMLInputElement> | undefined;
  /** Compatibility input attributes applied to both fields; each input slot takes precedence. */
  readonly inputProps?: SearchInputProps | undefined;
  readonly children?: ReactNode;
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: (open: boolean, event: Event) => void | boolean;
  readonly onClose?: (event: Event, reason: SearchCloseReason) => void | boolean;
  readonly layout?: SearchLayout | undefined;
  readonly keepMounted?: boolean | undefined;
  readonly disableEscapeKeyDown?: boolean | undefined;
  readonly backText?: string | undefined;
  readonly resultsLabel?: string | undefined;
  readonly loading?: boolean | undefined;
  readonly loadingText?: string | undefined;
  readonly statusText?: string | undefined;
  readonly emptyText?: ReactNode;
  readonly viewTrailing?: ReactNode;
  /** Compatibility popup attributes; slotProps.paper takes precedence and both refs remain attached. */
  readonly viewProps?: SearchViewProps | undefined;
  readonly viewInputRef?: Ref<HTMLInputElement> | undefined;
  readonly container?: SearchContainer;
  readonly onSearch?: (event: Event, value: string) => void | boolean;
  readonly slots?: SearchSlots;
  readonly slotProps?: SearchSlotProps;
}
