/** Public semantic classes; CSS owns defaults and state fallbacks. */
export const autocompleteClasses = {
  root: 'md3e-Autocomplete-root',
  listbox: 'md3e-Autocomplete-listbox',
  paper: 'md3e-Autocomplete-paper',
  popper: 'md3e-Autocomplete-popper',
  clearIndicator: 'md3e-Autocomplete-clearIndicator',
  popupIndicator: 'md3e-Autocomplete-popupIndicator',
  chip: 'md3e-Autocomplete-chip',
  status: 'md3e-Autocomplete-status',
  input: 'md3e-Autocomplete-input',
  option: 'md3e-Autocomplete-option',
  optionBody: 'md3e-Autocomplete-optionBody',
  statusBody: 'md3e-Autocomplete-statusBody',
  actionIcon: 'md3e-Autocomplete-actionIcon',
  multiple: 'md3e-Autocomplete-multiple',
  fullWidth: 'md3e-Autocomplete-fullWidth',
  disabled: 'md3e-Autocomplete-disabled',
  readOnly: 'md3e-Autocomplete-readOnly',
  open: 'md3e-Autocomplete-open',
  loading: 'md3e-Autocomplete-loading',
  optionSelected: 'md3e-Autocomplete-optionSelected',
  optionDisabled: 'md3e-Autocomplete-optionDisabled',
  optionFocusVisible: 'md3e-Autocomplete-optionFocusVisible',
} as const;

export type AutocompleteClassKey = keyof typeof autocompleteClasses;
