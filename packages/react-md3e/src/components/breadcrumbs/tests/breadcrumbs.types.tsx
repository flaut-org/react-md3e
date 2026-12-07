import { createRef } from 'react';
import { Breadcrumbs, Button, breadcrumbsClasses, breadcrumbsTokens } from '@flaut-travel/react-md3e';
import type {
  BreadcrumbsProps,
  BreadcrumbsSlots,
  BreadcrumbsSlotProps,
  BreadcrumbsOwnerState,
  BreadcrumbsItemOwnerState,
  BreadcrumbsClassKey,
  BreadcrumbsTokenKey,
} from '@flaut-travel/react-md3e/breadcrumbs';

export const slots: BreadcrumbsSlots = { root: 'nav', list: 'ol', item: 'li', separator: 'span' };
export const slotProps: BreadcrumbsSlotProps = {
  root: (state) => {
    const owner: BreadcrumbsOwnerState = state;

    return {
      'aria-label': owner.wrap ? 'Page hierarchy' : 'Scrollable hierarchy',
      'ref': createRef<HTMLElement>(),
      'style': { [breadcrumbsTokens.gap]: '12px' },
      'onClick': (event) => event.currentTarget.tagName,
    };
  },
  list: { ref: createRef<HTMLOListElement>() },
  item: (state) => {
    const owner: BreadcrumbsItemOwnerState = state;

    return { 'data-index': owner.index, 'data-last': owner.last, 'ref': createRef<HTMLLIElement>() };
  },
  separator: { ref: createRef<HTMLSpanElement>() },
};
export const props: BreadcrumbsProps = { slots, slotProps, separator: '/', wrap: true };
export const example = (
  <Breadcrumbs {...props}>
    <Button variant="text" href="/">
      Home
    </Button>
    <span aria-current="page">Kyiv</span>
  </Breadcrumbs>
);
export const classKey: BreadcrumbsClassKey = 'separator';
export const tokenKey: BreadcrumbsTokenKey = 'gap';
export const semanticClass = breadcrumbsClasses[classKey];
export const token = breadcrumbsTokens[tokenKey];

// @ts-expect-error Native attributes belong to the root slot.
export const topLabel = <Breadcrumbs title="Page hierarchy" />;
// @ts-expect-error Native className belongs to a native slot.
export const topClass = <Breadcrumbs className="trail" />;
// @ts-expect-error Native events belong to a native slot.
export const topEvent = <Breadcrumbs onClick={() => undefined} />;
// @ts-expect-error Native refs belong to the root slot.
export const topRef = <Breadcrumbs ref={createRef<HTMLElement>()} />;
// @ts-expect-error A nav root does not accept anchor href.
export const rootHref = <Breadcrumbs slotProps={{ root: { href: '/' } }} />;
// @ts-expect-error Native slots keep their actual DOM ref type.
export const wrongListRef = <Breadcrumbs slotProps={{ list: { ref: createRef<HTMLAnchorElement>() } }} />;
// @ts-expect-error Component-owned native slot content cannot be replaced.
export const nativeChildren = <Breadcrumbs slotProps={{ item: { children: 'replacement' } }} />;
// @ts-expect-error No runtime sx styling engine is part of this API.
export const runtimeStyle = <Breadcrumbs sx={{ color: 'red' }} />;
