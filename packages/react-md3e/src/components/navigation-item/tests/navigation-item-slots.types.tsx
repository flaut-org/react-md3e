import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { NavigationItem } from '../navigation-item.component';
import {
  navigationItemClasses,
  navigationItemTokens,
  type NavigationItemClassKey,
  type NavigationItemTokenKey,
} from '../../navigation-bar';
import {
  navigationItemClasses as railItemClasses,
  navigationItemTokens as railItemTokens,
} from '../../navigation-rail';
import {
  navigationItemClasses as drawerItemClasses,
  navigationItemTokens as drawerItemTokens,
} from '../../navigation-drawer';
import type { ComponentStyle } from '../../../styles/component-style.types';
import type {
  NavigationItemLinkProps,
  NavigationItemOwnerState,
  NavigationItemProps,
  NavigationItemSlotProps,
  NavigationItemSlots,
} from '../navigation-item.types';

function RouterLink({ children, routeName, ...props }: ComponentPropsWithRef<'a'> & { readonly routeName?: string }) {
  return (
    <a {...props} data-route={routeName}>
      {children}
    </a>
  );
}

export const replacements = {
  root: 'button',
  label: 'strong',
  surface: 'span',
  indicator: 'i',
  icon: 'span',
  bottomLabel: 'span',
  badge: 'em',
  ripple: 'span',
  focusRing: 'span',
  inlineFocusRing: 'span',
} satisfies NavigationItemSlots;
export const nativeParts = {
  root: (state: NavigationItemOwnerState) => ({
    'id': `destination-${state.value ?? 'route'}`,
    'data-selected-copy': state.selected,
    'className': 'consumer-item',
    'ref': createRef<HTMLButtonElement>(),
    'onClick': (event) => event.preventDefault(),
  }),
  label: { title: 'Destination label' },
  icon: (state) => ({ 'data-icon-value': state.value, 'ref': createRef<HTMLSpanElement>() }),
  ripple: { ref: createRef<HTMLSpanElement>() },
} satisfies NavigationItemSlotProps;
export const destination = <NavigationItem value={0} label="Home" slots={replacements} slotProps={nativeParts} />;
export const routerState = <NavigationItem selected label="Home" />;
export const link: NavigationItemLinkProps = {
  href: '/saved',
  label: 'Saved',
  selected: true,
  slotProps: {
    root: { target: '_blank', rel: 'noreferrer', download: 'saved.html', ref: createRef<HTMLAnchorElement>() },
  },
};
export const nativeLink = <NavigationItem {...link} />;
export const customLink = (
  <NavigationItem
    component={RouterLink}
    href="/account"
    value="account"
    slotProps={{ root: { routeName: 'account', ref: createRef<HTMLAnchorElement>() } }}
  >
    Account
  </NavigationItem>
);

export const classKey: NavigationItemClassKey = 'bottomLabel';
export const tokenKey: NavigationItemTokenKey = 'selectedLabelFontWeight';
export const literalClass: 'md3e-NavigationItem-icon' = navigationItemClasses.icon;
export const literalToken: '--md-comp-navigation-item-label-font-size' = navigationItemTokens.labelFontSize;
export const familyClassIdentity: typeof navigationItemClasses = railItemClasses;
export const drawerClassIdentity: typeof navigationItemClasses = drawerItemClasses;
export const familyTokenIdentity: typeof navigationItemTokens = railItemTokens;
export const drawerTokenIdentity: typeof navigationItemTokens = drawerItemTokens;
export const customProperties: ComponentStyle = { [navigationItemTokens.labelLineHeight]: '25px', '--app-custom': 2 };
export const customized = (
  <NavigationItem
    label="Home"
    slotProps={{
      root: { className: navigationItemClasses.root, style: customProperties },
      label: { style: { [navigationItemTokens.labelFontSize]: '18px' } },
      badge: { style: { [navigationItemTokens.badgeGap]: '13px' } },
    }}
  />
);

// @ts-expect-error Class maps are readonly literal APIs.
navigationItemClasses.root = 'replacement';
// @ts-expect-error Token maps are readonly literal APIs.
navigationItemTokens.color = '--other';
// @ts-expect-error No mirrored browser focus class exists.
export const browserClass: NavigationItemClassKey = 'focused';
// @ts-expect-error Only consumed public controls are exported.
export const unusedToken: NavigationItemTokenKey = 'animationProgress';
// @ts-expect-error Ordinary CSS property misspellings remain rejected.
export const invalidOrdinaryStyle: ComponentStyle = { colro: 'red' };

// @ts-expect-error Native ID belongs to a slot.
export const nativeId = <NavigationItem id="home" label="Home" />;
// @ts-expect-error Native classes belong to a slot.
export const nativeClass = <NavigationItem className="home" label="Home" />;
// @ts-expect-error Native style belongs to a slot.
export const nativeStyle = <NavigationItem style={{ color: 'red' }} label="Home" />;
// @ts-expect-error Native refs belong to a slot.
export const nativeRef = <NavigationItem ref={createRef<HTMLButtonElement>()} label="Home" />;
// @ts-expect-error Native events belong to a slot.
export const nativeEvent = <NavigationItem onClick={() => undefined} label="Home" />;
// @ts-expect-error Native ARIA belongs to a slot.
export const nativeAria: NavigationItemProps = { 'label': 'Home', 'aria-label': 'Home' };
// @ts-expect-error A slot map contains existing semantic parts only.
export const phantomSlot = <NavigationItem label="Home" slots={{ transition: 'span' }} />;
// @ts-expect-error A slot does not own the destination label.
export const nativeChildren = <NavigationItem label="Home" slotProps={{ label: { children: 'Other' } }} />;
export const nativeHtml = (
  // @ts-expect-error The destination's own content cannot be replaced by raw HTML.
  <NavigationItem label="Home" slotProps={{ root: { dangerouslySetInnerHTML: { __html: 'Other' } } }} />
);
// @ts-expect-error Explicit router selection must not compete with parent value selection.
export const ambiguousState: NavigationItemProps = { label: 'Home', value: 'home', selected: true };
// @ts-expect-error The href shorthand preserves the same mutually exclusive selection contracts.
export const ambiguousLinkState: NavigationItemLinkProps = {
  label: 'Home',
  href: '/home',
  value: 'home',
  selected: true,
};
// @ts-expect-error Navigation actions have no top-level native submit type.
export const submitAction = <NavigationItem type="submit" label="Home" />;
// @ts-expect-error Anchor-native behavior is configured inside the anchor root slot.
export const topLinkTarget = <NavigationItem href="/home" target="_blank" label="Home" />;
