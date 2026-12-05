import { Chip, chipClasses, chipTokens } from '..';
import type { ChipClassKey, ChipTokenKey } from '..';
import type { ComponentStyle } from '../../../styles/component-style.types';

export const classKey: ChipClassKey = 'selectedIcon';
export const tokenKey: ChipTokenKey = 'disabledLabelColor';
export const inheritedStyle: ComponentStyle = {
  [chipTokens.height]: '40px',
  [chipTokens.iconSize]: '22px',
  [chipTokens.labelFontWeight]: 600,
  padding: 8,
};

export const customizedChip = (
  <Chip
    kind="filter"
    label="Nonstop"
    defaultSelected
    shape="expressive"
    removable
    slots={{ root: 'section', action: 'button', label: 'strong', deleteIcon: 'span' }}
    slotProps={{
      root: { className: chipClasses.root, style: inheritedStyle },
      action: { className: 'consumer-action' },
      label: (state) => ({ className: chipClasses.label, title: state.selected ? 'Selected filter' : 'Filter' }),
      deleteButton: { style: { [chipTokens.focusIndicatorColor]: '#123456' } },
    }}
  />
);

// @ts-expect-error Class keys are a finite semantic contract.
export const unknownClass: ChipClassKey = 'focused';
// @ts-expect-error Token keys are a finite design contract.
export const unknownToken: ChipTokenKey = 'animationSample';
// @ts-expect-error Literal class exports are readonly.
chipClasses.root = 'generated-class';
// @ts-expect-error Literal token exports are readonly.
chipTokens.height = '--another-height';
// @ts-expect-error Tokens do not permit misspelled ordinary CSS properties.
export const invalidStyle: ComponentStyle = { paddding: 8 };
// @ts-expect-error Styling continues to belong in the semantic native slot.
export const invalidTopLevelStyle = <Chip kind="input" label="Alex" style={inheritedStyle} />;
