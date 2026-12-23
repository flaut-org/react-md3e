'use client';

import { createElement, useId, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { CompositionEventHandler, FocusEventHandler, KeyboardEventHandler, PointerEventHandler } from 'react';
import { Dialog as BaseDialog } from '@base-ui/react/dialog';
import { useFieldsetDisabled } from '../../internal/hooks/use-fieldset-disabled.hook';
import { usePortalContainer } from '../../internal/hooks/use-portal-container.hook';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { useSearchAnchor } from '../../internal/hooks/use-search-anchor.hook';
import { useSearchValue } from '../../internal/hooks/use-search-value.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { createSlotElement, registerSlotComponent, slotRender } from '../../internal/slots/render-slot-element';
import { SearchBar } from './search-bar/search-bar.component';
import { SearchView } from './search-view/search-view.component';
import { getSearchCloseReason } from './search.helpers';
import { searchRoot, searchAnchor, searchPortal, searchBackdrop } from './search.styles';
import { searchClasses } from './search.classes';
import type { SearchOwnerState, SearchProps, SearchResolvedSlotProps } from './search.types';

export function Search(inProps: SearchProps) {
  const { slots, slotProps, ...ownProps } = inProps;
  const {
    label,
    placeholder,
    value,
    defaultValue,
    onChange,
    onSearch,
    name,
    form,
    open,
    defaultOpen = false,
    onOpenChange,
    onClose,
    layout = 'auto',
    keepMounted = false,
    disableEscapeKeyDown = false,
    disabled: disabledProp,
    readOnly = false,
    fullWidth = false,
    leading,
    trailing,
    viewTrailing,
    disableClearable = false,
    clearText = 'Clear search',
    backText = 'Back',
    resultsLabel = 'Search results',
    loading = false,
    loadingText = 'Searching…',
    statusText = '',
    emptyText,
    viewProps,
    viewInputRef,
    inputRef,
    inputProps = {},
    container,
    children,
  } = ownProps;
  const { disabled, fieldsetRef } = useFieldsetDisabled(disabledProp);
  const generatedId = useId();
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const isOpen = (open ?? localOpen) && !disabled && !readOnly;
  const { anchorRef: portalAnchor, host, direction } = usePortalContainer(container, isOpen, keepMounted);
  const dialogActions = useRef<BaseDialog.Root.Actions>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const barInputRef = useRef<HTMLInputElement>(null);
  const viewFieldRef = useRef<HTMLInputElement>(null);
  const valueRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const suppressFocusOpen = useRef(false);
  const closingQuery = useRef<HTMLInputElement | null>(null);
  const forwardedInput = useMergedRefs(barInputRef, inputRef);
  const sourceRef = useMergedRefs(valueRef, fieldsetRef);
  const { query, changeValue } = useSearchValue(value, defaultValue, valueRef, onChange);
  const ownerState: SearchOwnerState = {
    ...ownProps,
    value: query,
    open: isOpen,
    defaultOpen,
    layout,
    keepMounted,
    disableEscapeKeyDown,
    disabled,
    readOnly,
    fullWidth,
    disableClearable,
    loading,
    clearText,
    backText,
    resultsLabel,
    loadingText,
    statusText,
  };
  const resolvedSlotProps: SearchResolvedSlotProps = {
    root: resolveSlotProps(slotProps?.root, ownerState),
    anchor: resolveSlotProps(slotProps?.anchor, ownerState),
    bar: resolveSlotProps(slotProps?.bar, ownerState),
    input: resolveSlotProps(slotProps?.input, ownerState),
    leading: resolveSlotProps(slotProps?.leading, ownerState),
    trailing: resolveSlotProps(slotProps?.trailing, ownerState),
    clearButton: resolveSlotProps(slotProps?.clearButton, ownerState),
    portal: resolveSlotProps(slotProps?.portal, ownerState),
    backdrop: resolveSlotProps(slotProps?.backdrop, ownerState),
    paper: resolveSlotProps(slotProps?.paper, ownerState),
    header: resolveSlotProps(slotProps?.header, ownerState),
    viewBar: resolveSlotProps(slotProps?.viewBar, ownerState),
    viewInput: resolveSlotProps(slotProps?.viewInput, ownerState),
    viewLeading: resolveSlotProps(slotProps?.viewLeading, ownerState),
    viewTrailing: resolveSlotProps(slotProps?.viewTrailing, ownerState),
    viewClearButton: resolveSlotProps(slotProps?.viewClearButton, ownerState),
    backButton: resolveSlotProps(slotProps?.backButton, ownerState),
    viewActions: resolveSlotProps(slotProps?.viewActions, ownerState),
    results: resolveSlotProps(slotProps?.results, ownerState),
    resultsContent: resolveSlotProps(slotProps?.resultsContent, ownerState),
    loadingIndicator: resolveSlotProps(slotProps?.loadingIndicator, ownerState),
    empty: resolveSlotProps(slotProps?.empty, ownerState),
    status: resolveSlotProps(slotProps?.status, ownerState),
  };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [searchRoot, searchClasses.root, fullWidth && searchClasses.fullWidth].filter(Boolean).join(' '),
      dir: direction,
    },
    resolvedSlotProps.root,
  );
  const rootId = rootProps.id ?? generatedId;
  const popupId = resolvedSlotProps.paper?.id ?? viewProps?.id ?? `${rootId}-view`;
  const resolvedDirection = rootProps.dir;
  const barRootRef = useMergedRefs(barRef, resolvedSlotProps.bar?.ref);
  const persistentInputProps = mergeSlotProps<'input'>(inputProps, resolvedSlotProps.input);
  const { anchorStyle, ready } = useSearchAnchor(barRef, isOpen, query);
  const expanded = isOpen && ready;
  const [viewPresent, setViewPresent] = useState(false);
  const [retainedFocus, setRetainedFocus] = useState(false);

  // Retain the handoff through Base UI's exit phase, including externally controlled closes.
  if (expanded && !viewPresent) {
    setViewPresent(true);
  }

  useLayoutEffect(() => {
    const bar = barRef.current;

    if (isOpen || !viewPresent || !bar) {
      return undefined;
    }

    const origin = bar.getBoundingClientRect();
    const finishExit = () => {
      const current = bar.getBoundingClientRect();

      if (current.top !== origin.top || current.left !== origin.left) {
        flushSync(() => dialogActions.current?.unmount());
      }
    };
    const doc = bar.ownerDocument;

    doc.addEventListener('scroll', finishExit, true);

    return () => doc.removeEventListener('scroll', finishExit, true);
  }, [isOpen, viewPresent]);

  useLayoutEffect(() => {
    const input = closingQuery.current;

    if (!expanded && input) {
      // Base UI blurs WebKit inputs on close to avoid scrolling at unmount. Restore focus during the
      // interactive exit and blur again before unmount.
      queueMicrotask(() => {
        const popup = input.closest('[data-md3-search-view][data-ending-style]');
        const doc = input.ownerDocument;

        if (doc.activeElement === doc.body && popup?.getAnimations().length) {
          input.focus({ preventScroll: true });
        } else {
          closingQuery.current = null;
        }
      });
    }
  }, [expanded]);

  const requestOpen = (next: boolean, event: Event, closeReason = 'programmatic') => {
    const wasPrevented = event.defaultPrevented;
    const blocked = (next && (disabled || readOnly)) || (!next && disableEscapeKeyDown && closeReason === 'escape-key');
    let accepted = false;

    if (!blocked) {
      const closeCancelled = !next && onClose?.(event, getSearchCloseReason(closeReason)) === false;

      if (!closeCancelled && (wasPrevented || !event.defaultPrevented)) {
        const changeCancelled = onOpenChange?.(next, event) === false;

        if (!changeCancelled && (wasPrevented || !event.defaultPrevented)) {
          suppressFocusOpen.current = !next;
          closingQuery.current =
            !next && event instanceof KeyboardEvent && event.target === viewFieldRef.current
              ? viewFieldRef.current
              : null;
          setRetainedFocus(
            !next &&
              (event instanceof KeyboardEvent ||
                (event instanceof MouseEvent && event.type === 'click' && event.detail === 0)),
          );

          if (open === undefined) {
            setLocalOpen(next);
          }

          accepted = true;
        }
      }
    }

    return accepted;
  };

  const submit = (event: Event, next: string) => {
    const wasPrevented = event.defaultPrevented;
    const cancelled = onSearch?.(event, next) === false || (!wasPrevented && event.defaultPrevented);

    event.preventDefault();

    if (!cancelled) {
      const owner = valueRef.current?.form;

      owner?.requestSubmit();
      resultsRef.current?.focus({ preventScroll: true });
    }

    return !cancelled;
  };

  const reactivate = (event: Event) => {
    suppressFocusOpen.current = false;

    return requestOpen(true, event);
  };

  const handleChange: NonNullable<SearchProps['onChange']> = (event, next, reason) => {
    changeValue(event, next, reason);

    if (
      reason === 'input' &&
      !isOpen &&
      !event.defaultPrevented &&
      !(event instanceof InputEvent && event.isComposing)
    ) {
      reactivate(event);
    }
  };

  const handleBarPointerDown: PointerEventHandler<HTMLDivElement> = (event) => {
    resolvedSlotProps.bar?.onPointerDown?.(event);

    if (
      !event.defaultPrevented &&
      !isOpen &&
      event.target instanceof Element &&
      !event.target.closest('button, a, input')
    ) {
      suppressFocusOpen.current = false;
      requestOpen(true, event.nativeEvent);
    }
  };
  const handleInputKeyDown: KeyboardEventHandler<HTMLInputElement> = (event) => {
    persistentInputProps.onKeyDown?.(event);

    if (
      !event.defaultPrevented &&
      !isOpen &&
      !readOnly &&
      !disabled &&
      !event.nativeEvent.isComposing &&
      event.nativeEvent.keyCode !== 229 &&
      ['Enter', 'ArrowDown'].includes(event.key)
    ) {
      suppressFocusOpen.current = false;
      requestOpen(true, event.nativeEvent);
      event.preventDefault();
    }
  };
  const handleInputCompositionEnd: CompositionEventHandler<HTMLInputElement> = (event) => {
    persistentInputProps.onCompositionEnd?.(event);

    if (!event.defaultPrevented && !isOpen) {
      suppressFocusOpen.current = false;
      requestOpen(true, event.nativeEvent);
    }
  };
  const handleInputFocus: FocusEventHandler<HTMLInputElement> = (event) => {
    persistentInputProps.onFocus?.(event);

    if (!event.defaultPrevented && !isOpen && !suppressFocusOpen.current) {
      requestOpen(true, event.nativeEvent);
    }
  };
  const handleInputPointerDown: PointerEventHandler<HTMLInputElement> = (event) => {
    persistentInputProps.onPointerDown?.(event);
    suppressFocusOpen.current = false;

    if (!event.defaultPrevented && !isOpen) {
      requestOpen(true, event.nativeEvent);
    }
  };
  const handleInputBlur: FocusEventHandler<HTMLInputElement> = (event) => {
    persistentInputProps.onBlur?.(event);
    suppressFocusOpen.current = false;
    setRetainedFocus(false);
  };

  return createSlotElement(
    slots?.root ?? 'div',
    {
      ...rootProps,
      'id': rootId,
      'dir': resolvedDirection,
      'data-md3-search': '',
      'data-full-width': fullWidth,
    },
    <BaseDialog.Root
      actionsRef={dialogActions}
      open={expanded}
      onOpenChangeComplete={(next) => {
        if (!next) {
          closingQuery.current?.blur();
          closingQuery.current = null;
          setViewPresent(false);
        }
      }}
      onOpenChange={(next, details) => {
        if (!requestOpen(next, details.event, details.reason)) {
          details.cancel();
        }
      }}
    >
      <span hidden ref={portalAnchor} />
      <input ref={sourceRef} type="hidden" name={name} form={form} value={query} disabled={disabled} />
      {createSlotElement(
        slots?.anchor ?? 'div',
        {
          ...mergeSlotProps<'div'>(
            {
              className: [searchAnchor, searchClasses.anchor, (expanded || viewPresent) && searchClasses.expanded]
                .filter(Boolean)
                .join(' '),
            },
            resolvedSlotProps.anchor,
          ),
          'data-md3-search-anchor': '',
          'data-expanded': expanded || viewPresent,
        },
        <SearchBar
          label={label}
          placeholder={placeholder}
          value={query}
          onChange={handleChange}
          onSearch={submit}
          fullWidth
          disabled={disabled}
          readOnly={readOnly}
          leading={leading}
          trailing={trailing}
          disableClearable={disableClearable}
          clearText={clearText}
          inputRef={forwardedInput}
          slots={{
            ...(slots?.bar && { root: slots.bar }),
            ...(slots?.input && { input: slots.input }),
            ...(slots?.leading && { leading: slots.leading }),
            ...(slots?.trailing && { trailing: slots.trailing }),
            ...(slots?.clearButton && { clearButton: slots.clearButton }),
          }}
          slotProps={{
            root: {
              ...mergeSlotProps<'div'>({ className: searchClasses.bar }, resolvedSlotProps.bar),
              'ref': barRootRef,
              'data-retain-focus': retainedFocus,
              'onPointerDown': handleBarPointerDown,
            },
            input: {
              ...mergeSlotProps<'input'>({ className: searchClasses.input }, persistentInputProps),
              'onKeyDown': handleInputKeyDown,
              'onCompositionEnd': handleInputCompositionEnd,
              'onFocus': handleInputFocus,
              'onPointerDown': handleInputPointerDown,
              'onBlur': handleInputBlur,
              'aria-haspopup': 'dialog',
              'aria-controls': expanded ? popupId : undefined,
              'aria-expanded': undefined,
            },
            leading: mergeSlotProps<'span'>({ className: searchClasses.leading }, resolvedSlotProps.leading),
            trailing: mergeSlotProps<'span'>({ className: searchClasses.trailing }, resolvedSlotProps.trailing),
            clearButton: mergeSlotProps<'button'>(
              { className: searchClasses.clearButton },
              resolvedSlotProps.clearButton,
            ),
          }}
        />,
      )}
      <BaseDialog.Portal
        {...mergeSlotProps<'div'>(
          { className: `${searchPortal} ${searchClasses.portal}`, dir: resolvedDirection },
          resolvedSlotProps.portal,
        )}
        container={host}
        keepMounted={keepMounted}
        render={slotRender(slots?.portal ? createElement(slots.portal) : undefined)}
      >
        <BaseDialog.Backdrop
          {...mergeSlotProps<'div'>(
            { className: `${searchBackdrop} ${searchClasses.backdrop}` },
            resolvedSlotProps.backdrop,
          )}
          data-md3-search-backdrop=""
          render={slotRender(slots?.backdrop ? createElement(slots.backdrop) : undefined)}
        />
        {anchorStyle && (
          <SearchView
            disabled={disabled}
            query={query}
            label={label}
            placeholder={placeholder}
            layout={layout}
            viewTrailing={viewTrailing}
            viewProps={viewProps}
            viewInputRef={viewInputRef}
            clearText={clearText}
            disableClearable={disableClearable}
            loading={loading}
            loadingText={loadingText}
            statusText={statusText}
            emptyText={emptyText}
            resultsLabel={resultsLabel}
            backText={backText}
            inputProps={inputProps}
            form={form}
            dir={resolvedDirection}
            anchorStyle={anchorStyle}
            sourceBarRef={barRef}
            keyboardReturn={retainedFocus}
            onInteractionChange={setRetainedFocus}
            onReactivate={reactivate}
            restoreFocus={(interaction) => {
              suppressFocusOpen.current = true;
              setRetainedFocus(interaction === 'keyboard');

              return interaction === 'keyboard' ? barInputRef.current : false;
            }}
            inputRef={viewFieldRef}
            resultsRef={resultsRef}
            onChange={handleChange}
            onSearch={submit}
            popupId={popupId}
            slots={slots}
            slotProps={resolvedSlotProps}
          >
            {children}
          </SearchView>
        )}
      </BaseDialog.Portal>
    </BaseDialog.Root>,
  );
}

registerSlotComponent(Search, 'root');
