'use client';

import { createElement, useLayoutEffect, useRef } from 'react';
import type { CompositionEventHandler, KeyboardEventHandler } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { IconButton } from '../../icon-button/icon-button.component';
import { SearchBar } from '../search-bar/search-bar.component';
import { SearchSlot } from './search-slot/search-slot.component';
import { SearchIcon } from '../search-icons/search-icons.component';
import { searchClasses } from '../search.classes';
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
import type { SearchLayout } from '../search.types';

const layoutClasses = {
  auto: searchClasses.layoutAuto,
  docked: searchClasses.layoutDocked,
  fullScreen: searchClasses.layoutFullScreen,
} as const satisfies Readonly<Record<SearchLayout, string>>;

export function SearchView({
  query,
  disabled,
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
    { 'className': `${searchBack} ${searchClasses.backButton}`, 'dir': popupDirection, 'aria-label': backText },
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
          className: [
            searchPopup,
            searchClasses.paper,
            layoutClasses[layout],
            keyboardReturn && searchClasses.keyboardReturn,
          ]
            .filter(Boolean)
            .join(' '),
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
          ...mergeSlotProps<'div'>({ className: `${searchHeader} ${searchClasses.header}` }, slotProps.header),
          'data-md3-search-header': '',
        },
        <>
          <SearchBar
            disabled={disabled}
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
              root: {
                ...mergeSlotProps<'div'>({ className: searchClasses.viewBar }, slotProps.viewBar),
                ref: viewBarRef,
              },
              input: {
                ...mergeSlotProps<'input'>({ className: searchClasses.viewInput }, fieldProps),
                onCompositionEnd: handleInputCompositionEnd,
                onKeyDown: handleInputKeyDown,
                id: `${popupId}-query`,
              },
              leading: mergeSlotProps<'span'>({ className: searchClasses.viewLeading }, slotProps.viewLeading),
              trailing: mergeSlotProps<'span'>({ className: searchClasses.viewTrailing }, slotProps.viewTrailing),
              clearButton: mergeSlotProps<'button'>(
                { className: searchClasses.viewClearButton },
                slotProps.viewClearButton,
              ),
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
                ...mergeSlotProps<'span'>(
                  { className: `${searchViewTrailing} ${searchClasses.viewActions}` },
                  slotProps.viewActions,
                ),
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
          ...mergeSlotProps<'div'>({ className: `${searchResults} ${searchClasses.results}` }, slotProps.results),
          'data-md3-search-results': '',
          'aria-busy': loading,
        },
        <>
          {loading &&
            createSlotElement(slots?.loadingIndicator ?? 'div', {
              ...mergeSlotProps<'div'>(
                { className: `${searchLoading} ${searchClasses.loadingIndicator}` },
                slotProps.loadingIndicator,
              ),
              'role': 'progressbar',
              'aria-label': loadingText,
            })}
          {/* This named region delegates bubbling arrow keys between native actions, without changing their roles. */}
          <SearchSlot
            component={slots?.resultsContent ?? 'div'}
            nativeProps={{
              ...mergeSlotProps<'div'>(
                { className: `${searchScroll} ${searchClasses.resultsContent}` },
                slotProps.resultsContent,
              ),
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
                  mergeSlotProps<'div'>({ className: `${searchEmpty} ${searchClasses.empty}` }, slotProps.empty),
                  fallback,
                ))}
          </SearchSlot>
        </>,
      )}
      {createSlotElement(
        slots?.status ?? 'p',
        {
          ...mergeSlotProps<'p'>({ className: `${searchStatus} ${searchClasses.status}` }, slotProps.status),
          'role': 'status',
          'aria-live': 'polite',
          'aria-atomic': true,
        },
        loading ? loadingText : statusText,
      )}
    </BaseDialog.Popup>
  );
}
