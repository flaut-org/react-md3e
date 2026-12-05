import type { CSSProperties } from 'react';
import { Autocomplete } from '../autocomplete.component';
import { autocompleteClasses } from '../autocomplete.classes';
import type { AutocompleteClassKey } from '../autocomplete.classes';
import { autocompleteTokens } from '../autocomplete.tokens';
import type { AutocompleteTokenKey } from '../autocomplete.tokens';

export const optionClass: AutocompleteClassKey = 'option';
export const popupToken: AutocompleteTokenKey = 'popupContainerColor';
export const properties: CSSProperties & Record<typeof autocompleteTokens.popupContainerColor, string> = {
  [autocompleteTokens.popupContainerColor]: 'ivory',
};
export const example = (
  <Autocomplete
    label="Destination"
    options={['Paris', 'Rome']}
    slotProps={{ root: { className: autocompleteClasses.root }, paper: { style: properties } }}
  />
);

// @ts-expect-error Only actual semantic parts and documented states are public keys.
export const badClass: AutocompleteClassKey = 'floatingInput';
// @ts-expect-error Private menu calculation variables are not component tokens.
export const badToken: AutocompleteTokenKey = 'menuScale';
// @ts-expect-error Maps are readonly literal API contracts.
autocompleteClasses.root = 'other';
// @ts-expect-error Maps are readonly literal API contracts.
autocompleteTokens.width = '--other-width';
