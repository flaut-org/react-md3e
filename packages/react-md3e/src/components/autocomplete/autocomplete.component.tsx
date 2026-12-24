'use client';

import { createElement, useId, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Combobox } from '@base-ui/react/combobox';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { useFormReset } from '../../internal/hooks/use-form-reset.hook';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { useControlledInputGuard } from '../../internal/hooks/use-controlled-input-guard.hook';
import { useSelectOnFocus } from '../../internal/hooks/use-select-on-focus.hook';
import { usePortalContainer } from '../../internal/hooks/use-portal-container.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { renderSlotElement } from '../../internal/slots/render-slot-element';
import { TextField } from '../text-field/text-field.component';
import { MenuSurface } from '../menu-surface/menu-surface.component';
import { menuSurface } from '../menu-surface/menu-surface.styles';
import { menuItemBody } from '../menu-item-content/menu-item-content.styles';
import { AutocompleteInput } from './autocomplete-input/autocomplete-input.component';
import { AutocompleteOption } from './autocomplete-option/autocomplete-option.component';
import { AutocompleteChip } from './autocomplete-chip/autocomplete-chip.component';
import { defaultOptionLabel, defaultOptionValue, normalizeOptionText } from './autocomplete.helpers';
import { autocompleteClasses } from './autocomplete.classes';
import {
  autocompleteRoot,
  autocompletePositioner,
  autocompletePopup,
  autocompleteList,
  autocompleteStatus,
  autocompleteAction,
} from './autocomplete.styles';
import type {
  AutocompleteProps,
  AutocompleteValue,
  AutocompleteChangeReason,
  AutocompleteInputChangeReason,
  AutocompleteCloseReason,
  AutocompleteRenderInputParams,
  AutocompleteOwnerState,
} from './autocomplete.types';

export function Autocomplete<T, Multiple extends boolean = false>(props: AutocompleteProps<T, Multiple>) {
  const { slots, slotProps, ...ownProps } = props;
  const {
    options,
    multiple,
    value,
    defaultValue,
    onChange,
    inputValue,
    defaultInputValue,
    onInputChange,
    getOptionLabel = defaultOptionLabel,
    getOptionKey,
    getOptionValue,
    getOptionDisabled,
    isOptionEqualToValue = Object.is,
    filterOptions,
    filterSelectedOptions = false,
    renderInput,
    renderOption,
    label,
    helperText,
    placeholder,
    variant = 'outlined',
    error = false,
    fullWidth = false,
    disabled = false,
    readOnly = false,
    required = false,
    name,
    form,
    inputRef,
    disableClearable = false,
    clearOnEscape = false,
    selectOnFocus = false,
    autoHighlight = false,
    openOnFocus = false,
    disableListWrap = false,
    open,
    defaultOpen,
    onOpen,
    onClose,
    loading = false,
    loadingText = 'Loading…',
    noOptionsText = 'No options',
    clearText = 'Clear',
    openText = 'Open',
    closeText = 'Close',
    container,
  } = ownProps;
  const generatedId = useId();
  const selectionHandlers = useSelectOnFocus(selectOnFocus && !disabled && !readOnly);
  const id = generatedId;
  const anchor = useRef<HTMLDivElement>(null);
  const containerRef = useMergedRefs(anchor, undefined);
  const nativeInputRef = useMergedRefs(inputRef, undefined);
  const formInput = useRef<HTMLInputElement>(null);
  const [initialValue] = useState<AutocompleteValue<T, Multiple>>(
    () => defaultValue ?? ((multiple ? [] : null) as AutocompleteValue<T, Multiple>),
  );
  const [internalValue, setInternalValue] = useState(initialValue);
  const selected = value === undefined ? internalValue : value;
  const singleSelection = selected == null ? [] : [selected as T];
  const selectedOptions: T[] = multiple ? (selected as T[]) : singleSelection;
  const selectedLabel = !multiple && selectedOptions[0] != null ? getOptionLabel(selectedOptions[0]) : '';
  const [initialQuery] = useState(defaultInputValue);
  const [query, setQuery] = useState(initialQuery ?? selectedLabel);
  const [previousLabel, setPreviousLabel] = useState(selectedLabel);

  useFormReset(
    () => formInput.current,
    () => {
      if (value === undefined) {
        setInternalValue(initialValue);
      }

      if (inputValue === undefined) {
        const next = value === undefined ? initialValue : value;

        setQuery(initialQuery ?? (!multiple && next != null ? getOptionLabel(next as T) : ''));
      }
    },
  );

  // The adapter owns the editable query so reset also works without a selection change.
  // Keep programmatic selection changes in sync unless the query has an independent owner.
  if (previousLabel !== selectedLabel) {
    setPreviousLabel(selectedLabel);

    if (inputValue === undefined && initialQuery === undefined) {
      setQuery(selectedLabel);
    }
  }

  const currentQuery = inputValue ?? query;
  const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);
  const [keyboardHighlight, setKeyboardHighlight] = useState(false);
  const currentOpen = !disabled && !readOnly && (open ?? internalOpen);
  const { anchorRef, host, direction } = usePortalContainer(container, currentOpen);
  const ownerState: AutocompleteOwnerState<T, Multiple> = {
    ...ownProps,
    multiple: Boolean(multiple),
    value: selected,
    inputValue: currentQuery,
    open: currentOpen,
    variant,
    error,
    fullWidth,
    disabled,
    readOnly,
    required,
    loading,
    disableClearable,
    clearOnEscape,
    selectOnFocus,
    autoHighlight,
    openOnFocus,
    disableListWrap,
    filterSelectedOptions,
  };
  const rootSlotProps = resolveSlotProps(slotProps?.root, ownerState);
  const listboxSlotProps = { ...resolveSlotProps(slotProps?.listbox, ownerState) };
  const paperSlotProps = resolveSlotProps(slotProps?.paper, ownerState);
  const popperSlotProps = resolveSlotProps(slotProps?.popper, ownerState);
  const clearIndicatorSlotProps = { ...resolveSlotProps(slotProps?.clearIndicator, ownerState) };
  const popupIndicatorSlotProps = { ...resolveSlotProps(slotProps?.popupIndicator, ownerState) };
  const statusSlotProps = resolveSlotProps(slotProps?.status, ownerState);
  const chipSlotProps = resolveSlotProps(slotProps?.chip, ownerState);
  const dir = rootSlotProps?.dir;

  // These relationships and button states belong to the live primitive, not native overrides.
  delete listboxSlotProps.id;
  delete listboxSlotProps.role;
  delete listboxSlotProps.tabIndex;
  delete listboxSlotProps['aria-multiselectable'];
  delete listboxSlotProps['aria-readonly'];

  for (const indicatorProps of [clearIndicatorSlotProps, popupIndicatorSlotProps]) {
    delete indicatorProps.disabled;
    delete indicatorProps.type;
    delete indicatorProps.role;
    delete indicatorProps.tabIndex;
    delete indicatorProps['aria-disabled'];
    delete indicatorProps['aria-controls'];
    delete indicatorProps['aria-expanded'];
    delete indicatorProps['aria-haspopup'];
  }

  // A pending popup exit must not overwrite a newer query restored by the native form.
  const inputGuard = useControlledInputGuard(currentQuery, currentOpen);
  const availableOptions = filterSelectedOptions
    ? options.filter((option) => !selectedOptions.some((entry) => isOptionEqualToValue(option, entry)))
    : options;
  const filtered = filterOptions?.(options, { inputValue: currentQuery, getOptionLabel });
  const visible = filtered?.filter(
    (option) => !filterSelectedOptions || !selectedOptions.some((entry) => isOptionEqualToValue(option, entry)),
  );
  const handleSelection = (next: AutocompleteValue<T, Multiple>, details: Combobox.Root.ChangeEventDetails) => {
    if (details.reason === 'escape-key' && (!clearOnEscape || disableClearable)) {
      details.cancel();
      details.allowPropagation();
    } else {
      let reason: AutocompleteChangeReason = 'selectOption';

      if (details.reason === 'clear-press' || (!multiple && next === null)) {
        reason = 'clear';
      } else if (
        details.reason === 'chip-remove-press' ||
        (multiple && Array.isArray(next) && next.length < selectedOptions.length)
      ) {
        reason = 'removeOption';
      }

      const wasPrevented = details.event.defaultPrevented;

      onChange?.(details.event, next, reason);

      if (!wasPrevented && details.event.defaultPrevented) {
        details.cancel();
      } else if (value === undefined) {
        setInternalValue(next);
      }
    }
  };
  const handleInput = (next: string, details: Combobox.Root.ChangeEventDetails) => {
    if (details.reason === 'escape-key' && (!clearOnEscape || disableClearable)) {
      details.cancel();
      details.allowPropagation();
    } else if (
      inputGuard.isStaleReset(
        (details.reason === 'none' || details.reason === 'input-clear') && details.event.type === 'base-ui',
      )
    ) {
      details.cancel();
    } else {
      let reason: AutocompleteInputChangeReason = 'reset';

      if (details.reason === 'escape-key') {
        reason = 'clear';
      } else if (details.reason === 'input-change') {
        reason = 'input';
      } else if (details.reason === 'clear-press') {
        reason = 'clear';
      } else if (details.reason === 'input-clear') {
        reason = details.isItemPress ? 'selectOption' : 'reset';
      } else if (details.reason === 'item-press') {
        reason = 'selectOption';
      } else if (details.reason === 'focus-out') {
        reason = 'blur';
      }

      const wasPrevented = details.event.defaultPrevented;

      onInputChange?.(details.event, next, reason);

      if (!wasPrevented && details.event.defaultPrevented) {
        details.cancel();
      } else {
        inputGuard.accept(next);
        setQuery(next);

        if (details.reason === 'input-change') {
          setKeyboardHighlight(true);
        }
      }
    }
  };
  const params: AutocompleteRenderInputParams = {
    id,
    label,
    helperText,
    variant,
    error,
    fullWidth: true,
    disabled,
    readOnly,
    required,
    ...(placeholder !== undefined && { placeholder }),
    inputRef: nativeInputRef,
    ...(multiple && { InputLabelProps: { shrink: true } }),
    slots: { input: multiple ? Combobox.Chips : Combobox.InputGroup, htmlInput: AutocompleteInput },
    slotProps: {
      htmlInput: {
        id,
        'aria-label': rootSlotProps?.['aria-label'],
        'aria-labelledby': rootSlotProps?.['aria-labelledby'],
        'onFocus': (event) => {
          selectionHandlers.onFocus(event);

          if (openOnFocus && !currentOpen && !disabled && !readOnly) {
            onOpen?.(event.nativeEvent);

            if (!event.defaultPrevented && !event.nativeEvent.defaultPrevented && open === undefined) {
              setInternalOpen(true);
            }
          }
        },
        'onMouseDown': selectionHandlers.onMouseDown,
        'onMouseMove': selectionHandlers.onMouseMove,
        'onMouseUp': selectionHandlers.onMouseUp,
        'onBlur': () => {
          selectionHandlers.onBlur();
          setKeyboardHighlight(false);
        },
      },
    },
    InputProps: {
      ref: containerRef,
      ...(multiple && { 'aria-label': typeof label === 'string' ? `${label} selected values` : 'Selected values' }),
      startAdornment: multiple ? (
        <Combobox.Value>
          {(entries: T[]) =>
            entries.map((option, index) => (
              <AutocompleteChip
                key={getOptionKey?.(option) ?? `${getOptionLabel(option)}-${index}`}
                label={getOptionLabel(option)}
                readOnly={readOnly}
                removeText={clearText}
                component={slots?.chip}
                slotProps={chipSlotProps}
              />
            ))
          }
        </Combobox.Value>
      ) : undefined,
      endAdornment: (
        <>
          {!disableClearable && !readOnly && (
            <Combobox.Clear
              {...mergeSlotProps<'button'>(
                { 'className': `${autocompleteAction} ${autocompleteClasses.clearIndicator}`, 'aria-label': clearText },
                clearIndicatorSlotProps,
              )}
              type="button"
              disabled={disabled}
              render={(attributes) => renderSlotElement(createElement(slots?.clearIndicator ?? 'button'), attributes)}
            >
              <svg className={autocompleteClasses.actionIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m6 6 12 12M6 18 18 6" />
              </svg>
            </Combobox.Clear>
          )}
          <Combobox.Trigger
            {...mergeSlotProps<'button'>(
              {
                'className': `${autocompleteAction} ${autocompleteClasses.popupIndicator}`,
                'aria-label': currentOpen ? closeText : openText,
              },
              popupIndicatorSlotProps,
            )}
            type="button"
            disabled={disabled || readOnly}
            render={(triggerProps, state) =>
              renderSlotElement(createElement(slots?.popupIndicator ?? 'button'), {
                ...triggerProps,
                'aria-label': popupIndicatorSlotProps['aria-label'] ?? (state.open ? closeText : openText),
              })
            }
          >
            <svg className={autocompleteClasses.actionIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </Combobox.Trigger>
        </>
      ),
    },
  };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [
        autocompleteRoot,
        autocompleteClasses.root,
        multiple && autocompleteClasses.multiple,
        fullWidth && autocompleteClasses.fullWidth,
        disabled && autocompleteClasses.disabled,
        readOnly && autocompleteClasses.readOnly,
        currentOpen && autocompleteClasses.open,
        loading && autocompleteClasses.loading,
      ]
        .filter(Boolean)
        .join(' '),
      onKeyDownCapture: (event: KeyboardEvent<HTMLDivElement>) => {
        if (
          !event.defaultPrevented &&
          event.key === 'Escape' &&
          !currentOpen &&
          clearOnEscape &&
          !disableClearable &&
          !disabled &&
          !readOnly &&
          event.target instanceof HTMLInputElement &&
          (currentQuery !== '' || selectedOptions.length > 0)
        ) {
          event.stopPropagation();

          const next = (multiple ? [] : null) as AutocompleteValue<T, Multiple>;
          const { nativeEvent } = event;
          const prevented = nativeEvent.defaultPrevented;

          onInputChange?.(nativeEvent, '', 'clear');
          onChange?.(nativeEvent, next, 'clear');

          if (prevented || !nativeEvent.defaultPrevented) {
            setQuery('');

            if (value === undefined) {
              setInternalValue(next);
            }
          }
        }
      },
    },
    rootSlotProps,
  );
  const content = renderSlotElement(createElement(slots?.root ?? 'div'), {
    ...rootProps,
    'data-md3-autocomplete': '',
    'data-multiple': Boolean(multiple),
    'data-full-width': fullWidth,
    'children': (
      <Combobox.Root<T, Multiple>
        items={availableOptions}
        multiple={multiple}
        value={selected as Combobox.Root.Props<T, Multiple>['value']}
        onValueChange={(next, details) => handleSelection(next, details)}
        inputRef={formInput}
        inputValue={currentQuery}
        onInputValueChange={handleInput}
        itemToStringLabel={getOptionLabel}
        itemToStringValue={getOptionValue ?? ((option) => defaultOptionValue(option, getOptionLabel))}
        isItemEqualToValue={isOptionEqualToValue}
        filteredItems={visible}
        filter={(option, text) =>
          normalizeOptionText(getOptionLabel(option)).includes(normalizeOptionText(text)) &&
          (!filterSelectedOptions || !selectedOptions.some((entry) => isOptionEqualToValue(option, entry)))
        }
        name={name}
        form={form}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        autoHighlight={autoHighlight}
        highlightItemOnHover={false}
        onItemHighlighted={(_option, details) => {
          if (details.reason === 'keyboard') {
            setKeyboardHighlight(true);
          }
        }}
        loopFocus={!disableListWrap}
        open={currentOpen}
        openOnInputClick
        onOpenChange={(next, details) => {
          const wasPrevented = details.event.defaultPrevented;

          if (next) {
            onOpen?.(details.event);
          } else {
            let reason: AutocompleteCloseReason = 'blur';

            if (details.reason === 'escape-key') {
              reason = 'escape';
            } else if (details.reason === 'item-press') {
              reason = 'selectOption';
            } else if (details.reason === 'trigger-press') {
              reason = 'toggleInput';
            }

            onClose?.(details.event, reason);
          }

          if (!wasPrevented && details.event.defaultPrevented) {
            details.cancel();
          } else {
            if (next) {
              const keyboardOpen =
                details.event.type === 'keydown' ||
                (details.event.type === 'click' && 'detail' in details.event && details.event.detail === 0);

              setKeyboardHighlight(keyboardOpen);
            }

            if (open === undefined) {
              setInternalOpen(next);
            }
          }
        }}
      >
        <span hidden ref={anchorRef} />
        {renderInput ? renderInput(params) : <TextField {...params} />}
        {host && (
          <Combobox.Portal container={host} dir={dir ?? direction}>
            <Combobox.Positioner
              {...mergeSlotProps<'div'>(
                { className: `${autocompletePositioner} ${autocompleteClasses.popper}` },
                popperSlotProps,
              )}
              anchor={anchor}
              sideOffset={4}
              align="start"
              role="presentation"
              render={(attributes) => renderSlotElement(createElement(slots?.popper ?? 'div'), attributes)}
            >
              <Combobox.Popup
                {...mergeSlotProps<'div'>(
                  {
                    className: [slots?.paper && menuSurface, autocompletePopup, autocompleteClasses.paper]
                      .filter(Boolean)
                      .join(' '),
                  },
                  paperSlotProps,
                )}
                render={(attributes) => renderSlotElement(createElement(slots?.paper ?? MenuSurface), attributes)}
                role="presentation"
                data-md3-menu-surface=""
                data-variant="standard"
                data-density={0}
                data-layout="standard"
                data-md3-autocomplete-popup=""
                initialFocus={false}
              >
                <Combobox.Empty>
                  {renderSlotElement(createElement(slots?.status ?? 'div'), {
                    ...mergeSlotProps<'div'>(
                      { className: `${autocompleteStatus} ${autocompleteClasses.status}` },
                      statusSlotProps,
                    ),
                    children: (
                      <span className={`${menuItemBody} ${autocompleteClasses.statusBody}`}>
                        {loading ? loadingText : noOptionsText}
                      </span>
                    ),
                  })}
                </Combobox.Empty>
                <Combobox.List
                  {...mergeSlotProps<'div'>(
                    {
                      'className': `${autocompleteList} ${autocompleteClasses.listbox}`,
                      'aria-label': typeof label === 'string' ? label : rootSlotProps?.['aria-label'],
                    },
                    listboxSlotProps,
                  )}
                  aria-busy={loading}
                  render={(attributes) => renderSlotElement(createElement(slots?.listbox ?? 'div'), attributes)}
                >
                  {(option: T, index: number) => (
                    <AutocompleteOption
                      key={getOptionKey?.(option) ?? `${getOptionLabel(option)}-${index}`}
                      option={option}
                      index={index}
                      label={getOptionLabel(option)}
                      disabled={getOptionDisabled?.(option) ?? false}
                      focusVisible={keyboardHighlight}
                      inputValue={currentQuery}
                      renderOption={renderOption}
                    />
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
        )}
      </Combobox.Root>
    ),
  });

  return (
    <DirectionProvider direction={dir === 'rtl' || (dir !== 'ltr' && direction === 'rtl') ? 'rtl' : 'ltr'}>
      {content}
    </DirectionProvider>
  );
}
