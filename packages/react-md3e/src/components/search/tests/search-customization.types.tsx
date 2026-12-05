import { createRef } from 'react';
import { Search, searchClasses, searchTokens } from '..';
import type { SearchClassKey, SearchTokenKey } from '..';
import type { ComponentStyle } from '../../../styles/component-style.types';

export const inputClass: 'md3e-Search-input' = searchClasses.input;
export const viewClass: 'md3e-Search-viewLeading' = searchClasses.viewLeading;
export const shapeToken: '--md-comp-search-results-shape' = searchTokens.resultsShape;
export const classKey: SearchClassKey = 'layoutFullScreen';
export const tokenKey: SearchTokenKey = 'viewFontFamily';
export const style: ComponentStyle = {
  [searchTokens.resultsShape]: '16px',
  [searchTokens.zIndex]: 1500,
  paddingInline: '2rem',
};
export const customized = (
  <Search
    label="Destinations"
    slots={{ root: 'section', header: 'header' }}
    slotProps={{
      root: { className: searchClasses.root, style: { [searchTokens.anchorMargin]: '16px' } },
      portal: { style: { [searchTokens.zIndex]: 1500 } },
      paper: (state) => ({ style: { [searchTokens.viewGap]: state.loading ? '6px' : '2px' } }),
      results: { className: searchClasses.results, style, ref: createRef<HTMLDivElement>() },
      viewInput: { ref: createRef<HTMLInputElement>() },
    }}
  />
);

// @ts-expect-error The class contract is finite and does not expose private progress state.
export const privateClass: SearchClassKey = 'headerProgress';
// @ts-expect-error Public token keys are finite.
export const privateToken: SearchTokenKey = 'anchorLeft';
// @ts-expect-error Class values are readonly public identifiers.
searchClasses.root = 'private-hash';
// @ts-expect-error Token values are readonly public identifiers.
searchTokens.resultsPadding = '--other-padding';
// @ts-expect-error Custom properties do not permit misspelled ordinary CSS property names.
export const invalidStyle: ComponentStyle = { colro: 'red' };
