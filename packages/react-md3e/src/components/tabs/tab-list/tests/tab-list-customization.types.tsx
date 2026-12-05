import { createRef } from 'react';
import { TabList, tabListClasses, tabListTokens } from '../..';
import type { TabListClassKey, TabListTokenKey } from '../..';

export const listClass: 'md3e-TabList-list' = tabListClasses.list;
export const stateClass: TabListClassKey = 'scrollable';
export const rowToken: TabListTokenKey = 'containerColor';
export const customized = (
  <TabList
    scrollable
    slots={{ root: 'section' }}
    slotProps={{
      root: {
        'aria-label': 'Travel views',
        'className': tabListClasses.root,
        'ref': createRef<HTMLDivElement>(),
        'style': {
          [tabListTokens.containerColor]: '#112233',
          [tabListTokens.dividerColor]: '#445566',
        },
      },
      indicator: { className: tabListClasses.indicator, ref: createRef<HTMLSpanElement>() },
    }}
  />
);

// @ts-expect-error A primitive-owned selection state is not a list class key.
export const selected: TabListClassKey = 'selected';
// @ts-expect-error Coupled indicator geometry belongs to Tabs, not a leaf-only token.
export const indicator: TabListTokenKey = 'indicatorHeight';
// @ts-expect-error Public literal class maps are readonly.
tabListClasses.root = 'md3e-TabList-root';
// @ts-expect-error Public literal token maps are readonly.
tabListTokens.containerColor = '--md-comp-tab-list-container-color';
