import { SearchBar } from '../search-bar.component';
import { searchBarClasses } from '../search-bar.classes';
import type { SearchBarClassKey } from '../search-bar.classes';
import { searchBarTokens } from '../search-bar.tokens';
import type { SearchBarTokenKey } from '../search-bar.tokens';

export const classKey: SearchBarClassKey = 'clearButton';
export const tokenKey: SearchBarTokenKey = 'containerHeight';
export const customized = (
  <SearchBar
    label="Destinations"
    slotProps={{
      root: {
        className: searchBarClasses.root,
        style: { [searchBarTokens.containerHeight]: '64px', [searchBarTokens.fontSize]: '18px', color: 'navy' },
      },
      input: { style: { [searchBarTokens.placeholderColor]: 'gray' } },
      clearButton: { className: searchBarClasses.clearButton },
    }}
  />
);

// @ts-expect-error Class keys are the finite public contract.
export const unknownClass: SearchBarClassKey = 'imaginary';
// @ts-expect-error Token keys are the finite public contract.
export const unknownToken: SearchBarTokenKey = 'imaginary';
// @ts-expect-error Class maps are readonly.
searchBarClasses.root = 'other';
// @ts-expect-error Token maps are readonly.
searchBarTokens.containerHeight = '--other';
// @ts-expect-error Custom-property support must not accept misspelled ordinary CSS properties.
export const misspelledStyle = <SearchBar label="Search" slotProps={{ root: { style: { colro: 'red' } } }} />;
