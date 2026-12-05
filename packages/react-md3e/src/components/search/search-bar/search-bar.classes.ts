/** Stable semantic classes. See docs/slots/search-bar.md. */
export const searchBarClasses = {
  root: 'md3e-SearchBar-root',
  input: 'md3e-SearchBar-input',
  leading: 'md3e-SearchBar-leading',
  trailing: 'md3e-SearchBar-trailing',
  clearButton: 'md3e-SearchBar-clearButton',
  disabled: 'md3e-SearchBar-disabled',
  fullWidth: 'md3e-SearchBar-fullWidth',
} as const;

export type SearchBarClassKey = keyof typeof searchBarClasses;
