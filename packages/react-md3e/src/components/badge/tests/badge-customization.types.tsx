import { Badge, badgeClasses, badgeTokens } from '..';
import type { BadgeClassKey, BadgeTokenKey } from '..';
import type { ComponentStyle } from '../../../styles/component-style.types';

export const classKey: BadgeClassKey = 'invisible';
export const tokenKey: BadgeTokenKey = 'largeInlineOffset';
export const inheritedStyle: ComponentStyle = {
  [badgeTokens.containerColor]: '#123456',
  [badgeTokens.largeMinSize]: '24px',
  [badgeTokens.labelFontWeight]: 700,
  marginInline: 4,
};

export const customizedBadge = (
  <Badge
    badgeContent={12}
    slots={{ root: 'section', badge: 'mark' }}
    slotProps={{
      root: { className: badgeClasses.anchored, style: inheritedStyle },
      badge: (state) => ({
        className: `${badgeClasses.badge} consumer-count`,
        style: { [badgeTokens.containerShape]: '4px', [badgeTokens.labelLineHeight]: '20px' },
        title: state.label,
      }),
    }}
  >
    Inbox
  </Badge>
);

// @ts-expect-error Stable semantic keys are finite.
export const unknownClass: BadgeClassKey = 'selected';
// @ts-expect-error Public token keys are finite.
export const unknownToken: BadgeTokenKey = 'padding';
// @ts-expect-error Class maps retain readonly literal values.
badgeClasses.root = 'generated-root';
// @ts-expect-error Token maps retain readonly literal values.
badgeTokens.smallSize = '--some-other-size';
// @ts-expect-error Token support does not permit misspelled ordinary CSS properties.
export const misspelledStyle: ComponentStyle = { paddding: 4 };
// @ts-expect-error Native styling still belongs in semantic slotProps.
export const topStyle = <Badge style={inheritedStyle} />;
