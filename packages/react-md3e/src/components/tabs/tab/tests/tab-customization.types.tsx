import { createRef } from 'react';
import { Tab, tabClasses, tabTokens } from '../..';
import type { TabClassKey, TabTokenKey } from '../..';
import type { ComponentStyle } from '../../../../styles/component-style.types';

export const rootClass: 'md3e-Tab-root' = tabClasses.root;
export const selectedClass: TabClassKey = 'selected';
export const token: TabTokenKey = 'selectedColor';
export const reusableStyle: ComponentStyle = { [tabTokens.iconSize]: '28px', [tabTokens.labelFontWeight]: 600 };
export const customized = (
  <Tab
    value="flights"
    label="Flights"
    icon="◇"
    badge="3"
    iconPosition="start"
    slotProps={{
      root: {
        className: tabClasses.root,
        ref: createRef<HTMLButtonElement>(),
        style: { [tabTokens.color]: '#123456', [tabTokens.selectedColor]: '#abcdef', ...reusableStyle },
      },
      content: { style: { [tabTokens.inlineGap]: '12px' } },
      focusRing: (state) => ({
        className: state.selected ? 'selected-frame' : 'frame',
        style: { [tabTokens.focusRingColor]: '#445566', [tabTokens.focusRingShape]: '12px' },
      }),
    }}
  />
);

// @ts-expect-error Browser focus stays CSS-driven; it is not a mirrored render-known class.
export const focused: TabClassKey = 'focusVisible';
// @ts-expect-error Coupled indicator height is owned by Tabs, not an independent Tab token.
export const leafIndicator: TabTokenKey = 'indicatorHeight';
// @ts-expect-error Public literal class maps are readonly.
tabClasses.root = 'md3e-Tab-root';
// @ts-expect-error Public literal token maps are readonly.
tabTokens.color = '--md-comp-tab-color';
