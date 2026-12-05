import { createRef } from 'react';
import { TabPanel, tabPanelClasses, tabPanelTokens } from '../..';
import type { TabPanelClassKey, TabPanelTokenKey } from '../..';
import type { ComponentStyle } from '../../../../styles/component-style.types';

export const rootClass: 'md3e-TabPanel-root' = tabPanelClasses.root;
export const classKey: TabPanelClassKey = 'root';
export const tokenKey: TabPanelTokenKey = 'focusOutlineColor';
export const focusStyle: ComponentStyle = {
  [tabPanelTokens.focusOutlineColor]: '#123456',
  [tabPanelTokens.focusOutlineWidth]: '4px',
  [tabPanelTokens.focusOutlineOffset]: '-4px',
};
export const customized = (
  <TabPanel
    value="flights"
    keepMounted
    slots={{ root: 'section' }}
    slotProps={{
      root: ({ hidden }) => ({
        'className': `${tabPanelClasses.root} ${hidden ? 'inactive' : 'active'}`,
        'style': focusStyle,
        'ref': createRef<HTMLDivElement>(),
        'onKeyDown': (event) => event.currentTarget.focus(),
        'aria-label': 'Flight results',
      }),
    }}
  >
    Results
  </TabPanel>
);

// @ts-expect-error Primitive-owned hidden semantics do not require a public state class.
export const hidden: TabPanelClassKey = 'hidden';
// @ts-expect-error Content presentation remains consumer-owned, not an unused panel token.
export const surface: TabPanelTokenKey = 'containerColor';
// @ts-expect-error Literal class maps are readonly.
tabPanelClasses.root = 'md3e-TabPanel-root';
// @ts-expect-error Literal token maps are readonly.
tabPanelTokens.focusOutlineWidth = '--md-comp-tab-panel-focus-outline-width';
// @ts-expect-error Custom properties do not widen ordinary CSS property names.
export const misspelledStyle: ComponentStyle = { outlineWidht: 3 };
