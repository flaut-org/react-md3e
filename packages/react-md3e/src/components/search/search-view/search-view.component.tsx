'use client';

import { createElement, useLayoutEffect, useRef } from 'react';
import type { CompositionEventHandler, KeyboardEventHandler } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { IconButton } from '../../icon-button/icon-button.component';
import { SearchBar } from '../search-bar/search-bar.component';
import { SearchSlot } from './search-slot/search-slot.component';
import { SearchIcon } from '../search-icons/search-icons.component';
import { useMergedRefs } from '../../../internal/hooks/use-merged-refs.hook';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement, slotRender } from '../../../internal/slots/render-slot-element';
import { enterSearchResults, navigateSearchResults } from '../search.helpers';
import { SearchHeaderTransition } from './search-header-transition/search-header-transition.component';
import { measureSearchViewInput } from './search-header-transition/search-header-transition.helpers';
import {
  searchPopup,
  searchHeader,
  searchResults,
  searchScroll,
  searchStatus,
  searchLoading,
  searchBack,
  searchEmpty,
  searchViewTrailing,
} from './search-view.styles';
import type { SearchViewInternalProps } from './search-view.types';

export function SearchView({
  query,
  label,
  placeholder,
  layout = 'auto',
  viewTrailing,
  viewProps = {},
  viewInputRef,
  clearText,
  disableClearable,
  children,
  loading = false,
  loadingText = 'Searching…',
  statusText = '',
  emptyText,
  resultsLabel = 'Search results',
  backText = 'Back',
  inputProps = {},
  form,
  dir,
  anchorStyle,
  sourceBarRef,
  keyboardReturn,
  onInteractionChange,
  onReactivate,
  restoreFocus,
  inputRef,
  resultsRef,
  onChange,
  onSearch,
  popupId,
  slots,
  slotProps,
}: SearchViewInternalProps) {
  const fieldRef = useMergedRefs(inputRef, viewInputRef);
  const barRef = useRef<HTMLDivElement>(null);
  const fallback = loading ? loadingText : emptyText;
  const viewBarRef = useMergedRefs(barRef, slotProps.viewBar?.ref);
  const contentRef = useMergedRefs(resultsRef, slotProps.resultsContent?.ref);
  const popupRef = useMergedRefs(viewProps.ref, slotProps.paper?.ref);
  const popupProps = mergeSlotProps<'div'>(viewProps, slotProps.paper);
  const popupDirection = popupProps.dir ?? dir;
  const fieldProps = mergeSlotProps<'input'>(inputProps, slotProps.viewInput);
  const backProps = mergeSlotProps<'button'>(
    { 'className': searchBack, 'dir': popupDirection, 'aria-label': backText },
    slotProps.backButton,
  );
  const { 'aria-labelledby': backLabelledBy, ...backRootProps } = backProps;
  const handleInputCompositionEnd: CompositionEventHandler<HTMLInputElement> = (event) => {
    fieldProps.onCompositionEnd?.(event);

    if (!event.defaultPrevented && event.currentTarget.closest('[data-ending-style]')) {
      onReactivate(event.nativeEvent);
    }
  };
  const handleInputKeyDown: KeyboardEventHandler<HTMLInputElement> = (event) => {
    fieldProps.onKeyDown?.(event);

    if (
      !event.defaultPrevented &&
      !event.nativeEvent.isComposing &&
      event.nativeEvent.keyCode !== 229 &&
      event.currentTarget.closest('[data-ending-style]') &&
      ['Enter', 'ArrowDown'].includes(event.key)
    ) {
      onReactivate(event.nativeEvent);
      event.preventDefault();
    }

    if (!event.defaultPrevented && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      enterSearchResults(resultsRef.current, event.key === 'ArrowUp');
    }
  };
  const handleResultsKeyDown: KeyboardEventHandler<HTMLDivElement> = (event) => {
    slotProps.resultsContent?.onKeyDown?.(event);

    if (!event.defaultPrevented) {
      navigateSearchResults(event, resultsRef.current, inputRef.current);
    }
  };

  useLayoutEffect(() => {
    const bar = barRef.current;
    const input = inputRef.current;
    const popup = bar?.closest<HTMLElement>('[data-md3-search-view]');

    if (bar && input && popup) {
      const update = () => measureSearchViewInput(bar, input, popup);
      const observer = new ResizeObserver(update);

      update();
      observer.observe(bar);
      observer.observe(bar.querySelector('[data-md3-search-view-trailing]')!);

      return () => observer.disconnect();
    }

    return undefined;
  }, [inputRef, slots?.viewBar, slots?.viewInput, slots?.paper, slots?.viewActions]);

  return (
    <BaseDialog.Popup
      {...mergeSlotProps<'div'>(
        {
          className: searchPopup,
          dir: popupDirection,
          onKeyDownCapture: (event) => {
            if (!event.defaultPrevented) {
              onInteractionChange(true);
            }
          },
          onPointerDownCapture: (event) => {
            if (!event.defaultPrevented) {
              onInteractionChange(false);
            }
          },
          onPointerDown: (event) => {
            if (
              !event.defaultPrevented &&
              event.currentTarget.hasAttribute('data-ending-style') &&
              event.target instanceof Element &&
              event.target.closest('[data-md3-search-header]') &&
              !event.target.closest('button, a')
            ) {
              onReactivate(event.nativeEvent);
            }
          },
        },
        popupProps,
      )}
      ref={popupRef}
      style={{ ...popupProps.style, ...anchorStyle }}
      id={popupId}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      initialFocus={inputRef}
      finalFocus={restoreFocus}
      data-md3-search-view=""
      data-layout={layout}
      data-keyboard-return={keyboardReturn}
      render={slotRender(slots?.paper ? createElement(slots.paper) : undefined)}
    >
      {createSlotElement(
        slots?.header ?? 'div',
        {
          ...mergeSlotProps<'div'>({ className: searchHeader }, slotProps.header),
          'data-md3-search-header': '',
        },
        <>
          <SearchBar
            label={label}
            placeholder={placeholder}
            value={query}
            onChange={onChange}
            onSearch={onSearch}
            inputRef={fieldRef}
            fullWidth
            clearText={clearText}
            disableClearable={disableClearable}
            form={form}
            slots={{
              ...(slots?.viewBar && { root: slots.viewBar }),
              ...(slots?.viewInput && { input: slots.viewInput }),
              ...(slots?.viewLeading && { leading: slots.viewLeading }),
              ...(slots?.viewTrailing && { trailing: slots.viewTrailing }),
              ...(slots?.viewClearButton && { clearButton: slots.viewClearButton }),
            }}
            slotProps={{
              root: { ...slotProps.viewBar, ref: viewBarRef },
              input: {
                ...fieldProps,
                onCompositionEnd: handleInputCompositionEnd,
                onKeyDown: handleInputKeyDown,
                id: `${popupId}-query`,
              },
              ...(slotProps.viewLeading && { leading: slotProps.viewLeading }),
              ...(slotProps.viewTrailing && { trailing: slotProps.viewTrailing }),
              ...(slotProps.viewClearButton && { clearButton: slotProps.viewClearButton }),
            }}
            leading={
              <BaseDialog.Close
                render={slotRender(
                  <IconButton
                    variant="standard"
                    slots={{ ...(slots?.backButton && { root: slots.backButton }) }}
                    slotProps={{
                      root: {
                        ...backRootProps,
                        'aria-label': backProps['aria-label'] ?? backText,
                        ...(backLabelledBy !== undefined && { 'aria-labelledby': backLabelledBy }),
                        'type': 'button',
                        'data-md3-search-back': '',
                      },
                    }}
                  >
                    <SearchIcon kind="back" />
                  </IconButton>,
                )}
              />
            }
            trailing={createSlotElement(
              slots?.viewActions ?? 'span',
              {
                ...mergeSlotProps<'span'>({ className: searchViewTrailing }, slotProps.viewActions),
                'data-md3-search-view-trailing': '',
              },
              viewTrailing,
            )}
          />
          <SearchHeaderTransition source={sourceBarRef} geometry={anchorStyle} />
        </>,
      )}
      {createSlotElement(
        slots?.results ?? 'div',
        {
          ...mergeSlotProps<'div'>({ className: searchResults }, slotProps.results),
          'data-md3-search-results': '',
          'aria-busy': loading,
        },
        <>
          {loading &&
            createSlotElement(slots?.loadingIndicator ?? 'div', {
              ...mergeSlotProps<'div'>({ className: searchLoading }, slotProps.loadingIndicator),
              'role': 'progressbar',
              'aria-label': loadingText,
            })}
          {/* This named region delegates bubbling arrow keys between native actions, without changing their roles. */}
          <SearchSlot
            component={slots?.resultsContent ?? 'div'}
            nativeProps={{
              ...mergeSlotProps<'div'>({ className: searchScroll }, slotProps.resultsContent),
              'ref': contentRef,
              'role': 'region',
              'aria-label': resultsLabel,
              'tabIndex': -1,
              'onKeyDown': handleResultsKeyDown,
            }}
          >
            {children ??
              (fallback != null &&
                createSlotElement(
                  slots?.empty ?? 'div',
                  mergeSlotProps<'div'>({ className: searchEmpty }, slotProps.empty),
                  fallback,
                ))}
          </SearchSlot>
        </>,
      )}
      {createSlotElement(
        slots?.status ?? 'p',
        {
          ...mergeSlotProps<'p'>({ className: searchStatus }, slotProps.status),
          'role': 'status',
          'aria-live': 'polite',
          'aria-atomic': true,
        },
        loading ? loadingText : statusText,
      )}
    </BaseDialog.Popup>
  );
}
