import { createRef } from 'react';
import { Tabs, tabsClasses, tabsTokens } from '..';
import type { TabsClassKey, TabsTokenKey } from '..';

export const rootClass: 'md3e-Tabs-root' = tabsClasses.root;
export const variantClass: TabsClassKey = 'secondary';
export const indicatorToken: TabsTokenKey = 'indicatorHeight';
export const customized = (
  <Tabs
    variant="secondary"
    slots={{ root: 'section' }}
    slotProps={{
      root: {
        className: tabsClasses.root,
        ref: createRef<HTMLDivElement>(),
        style: {
          [tabsTokens.activeColor]: 'rebeccapurple',
          [tabsTokens.containerColor]: '#fff',
          [tabsTokens.dividerColor]: '#000',
          [tabsTokens.indicatorColor]: '#123456',
          [tabsTokens.indicatorHeight]: '4px',
          [tabsTokens.indicatorShape]: '2px 2px 0 0',
        },
      },
    }}
  />
);

// @ts-expect-error A primitive-owned selection state is not a Tabs parent class key.
export const selectedClass: TabsClassKey = 'selected';
// @ts-expect-error Private measurement channels are not public design controls.
export const measuredWidth: TabsTokenKey = 'labelWidth';
// @ts-expect-error Public literal class maps are readonly.
tabsClasses.root = 'md3e-Tabs-root';
// @ts-expect-error Public literal token maps are readonly.
tabsTokens.activeColor = '--md-comp-tabs-active-color';
