'use client';

import { createElement, useId, useRef } from 'react';
import type { ElementType, MouseEvent, ReactNode } from 'react';
import { Input as BaseInput } from '@base-ui/react/input';
import { IconButton } from '../../icon-button/icon-button.component';
import { useMergedRefs } from '../../../internal/hooks/use-merged-refs.hook';
import { useSearchValue } from '../../../internal/hooks/use-search-value.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent, slotRender } from '../../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { SearchIcon } from '../search-icons/search-icons.component';
import { searchBar, searchInput, searchLeading, searchTrailing } from './search-bar.styles';
import { searchBarClasses } from './search-bar.classes';
import type { SearchBarOwnerState, SearchBarProps } from './search-bar.types';

/** Keep event/ref props opaque to render-time execution while composing native/library roots. */
function SearchBarRoot({
  component,
  nativeProps,
  children,
}: {
  readonly component: ElementType;
  readonly nativeProps: object;
  readonly children: ReactNode;
}) {
  return createSlotElement(component, nativeProps, children);
}

export function SearchBar({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  onSearch,
  name,
  form,
  disabled = false,
  readOnly = false,
  fullWidth = false,
  leading,
  trailing,
  disableClearable = false,
  clearText = 'Clear search',
  inputRef,
  inputProps = {},
  slots,
  slotProps,
}: SearchBarProps) {
  const generatedId = useId();
  const localRef = useRef<HTMLInputElement>(null);
  const { query, changeValue } = useSearchValue(value, defaultValue, localRef, onChange);
  const ownerState: SearchBarOwnerState = {
    label,
    placeholder,
    value: query,
    defaultValue,
    onChange,
    onSearch,
    name,
    form,
    disabled,
    readOnly,
    fullWidth,
    leading,
    trailing,
    disableClearable,
    clearText,
    inputRef,
    inputProps,
  };
  const rootSlotProps = resolveSlotProps(slotProps?.root, ownerState);
  const inputSlotProps = resolveSlotProps(slotProps?.input, ownerState);
  const leadingSlotProps = resolveSlotProps(slotProps?.leading, ownerState);
  const trailingSlotProps = resolveSlotProps(slotProps?.trailing, ownerState);
  const clearSlotProps = resolveSlotProps(slotProps?.clearButton, ownerState);
  const forwardedRef = useMergedRefs(inputRef, inputSlotProps?.ref);
  const mergedRef = useMergedRefs(localRef, forwardedRef);
  const inputNativeProps = mergeSlotProps<'input'>(inputProps, inputSlotProps);
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [
        searchBar,
        searchBarClasses.root,
        disabled && searchBarClasses.disabled,
        fullWidth && searchBarClasses.fullWidth,
      ]
        .filter(Boolean)
        .join(' '),
    },
    rootSlotProps,
  );
  const fieldProps = mergeSlotProps<'input'>(
    {
      className: `${searchInput} ${searchBarClasses.input}`,
      onChange: (event) => {
        if (!event.defaultPrevented && !disabled && !readOnly) {
          changeValue(event.nativeEvent, event.target.value, 'input');
        }
      },
      onKeyDown: (event) => {
        if (
          !event.defaultPrevented &&
          event.key === 'Enter' &&
          !event.nativeEvent.isComposing &&
          event.nativeEvent.keyCode !== 229 &&
          !disabled
        ) {
          if (onSearch?.(event.nativeEvent, query) === false) {
            event.preventDefault();
          }
        }
      },
    },
    inputNativeProps,
  );
  const { 'aria-labelledby': clearLabelledBy, ...clearProps } = clearSlotProps ?? {};
  const showClear = !disableClearable && !readOnly && query.length > 0;

  if (!label.trim()) {
    throw new TypeError('SearchBar requires a non-empty label.');
  }

  return (
    <SearchBarRoot
      component={slots?.root ?? 'div'}
      nativeProps={{
        ...rootProps,
        'data-md3-search-bar': '',
        'data-disabled': disabled,
        'data-full-width': fullWidth,
        'onClick': (event: MouseEvent<HTMLDivElement>) => {
          rootProps.onClick?.(event);

          if (
            !event.defaultPrevented &&
            !disabled &&
            event.target instanceof Element &&
            !event.target.closest('button, a, input')
          ) {
            localRef.current?.focus();
          }
        },
      }}
    >
      {leading !== null &&
        createSlotElement(
          slots?.leading ?? 'span',
          {
            ...mergeSlotProps<'span'>({ className: `${searchLeading} ${searchBarClasses.leading}` }, leadingSlotProps),
            'data-md3-search-leading': '',
          },
          leading ?? <SearchIcon kind="search" />,
        )}
      <BaseInput
        {...fieldProps}
        id={fieldProps.id ?? `${rootSlotProps?.id ?? generatedId}-input`}
        ref={mergedRef}
        render={slotRender(slots?.input ? createElement(slots.input) : undefined)}
        role="searchbox"
        type="text"
        inputMode="search"
        enterKeyHint="search"
        name={name}
        form={form}
        disabled={disabled}
        readOnly={readOnly}
        value={query}
        placeholder={placeholder ?? label}
        defaultValue={undefined}
        aria-label={fieldProps['aria-label'] ?? label}
        autoComplete={fieldProps.autoComplete ?? 'off'}
        data-md3-search-input=""
      />
      {showClear && (
        <IconButton
          variant="standard"
          disabled={disabled}
          slots={{ ...(slots?.clearButton && { root: slots.clearButton }) }}
          slotProps={{
            root: {
              ...clearProps,
              'className': [searchBarClasses.clearButton, clearProps.className].filter(Boolean).join(' '),
              ...(clearLabelledBy !== undefined && { 'aria-labelledby': clearLabelledBy }),
              'aria-label': clearProps['aria-label'] ?? clearText,
              'type': 'button',
              'data-md3-search-clear': '',
              'onClick': (event) => {
                clearProps.onClick?.(event);

                if (!event.defaultPrevented && !disabled && !readOnly) {
                  changeValue(event.nativeEvent, '', 'clear');
                  localRef.current?.focus();
                }
              },
            },
          }}
        >
          <SearchIcon kind="clear" />
        </IconButton>
      )}
      {trailing != null &&
        createSlotElement(
          slots?.trailing ?? 'span',
          {
            ...mergeSlotProps<'span'>(
              { className: `${searchTrailing} ${searchBarClasses.trailing}` },
              trailingSlotProps,
            ),
            'data-md3-search-trailing': '',
          },
          trailing,
        )}
    </SearchBarRoot>
  );
}

registerSlotComponent(SearchBar, 'root');
