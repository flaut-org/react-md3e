import type { ElementType } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { Typography } from '../typography/typography.component';
import { linkRoot } from './link.styles';
import { linkClasses } from './link.classes';
import type { LinkOwnerState, LinkProps, LinkUnderline } from './link.types';

const underlineClasses = {
  always: linkClasses.underlineAlways,
  hover: linkClasses.underlineHover,
  none: linkClasses.underlineNone,
} as const satisfies Record<LinkUnderline, string>;

/** Native navigation with compiled Material typography and no client boundary. */
export function Link<C extends ElementType = 'a'>({
  component,
  underline = 'always',
  variant = 'inherit',
  emphasized = false,
  color = 'primary',
  align = 'inherit',
  noWrap = false,
  children,
  slots,
  slotProps,
}: LinkProps<C>) {
  const root = slots?.root ?? component ?? 'a';
  const ownerState: LinkOwnerState = {
    component: component ?? 'a',
    underline,
    variant,
    emphasized,
    color,
    align,
    noWrap,
  };
  const rootProps = mergeSlotProps<ElementType>(
    {
      className: [linkRoot, linkClasses.root, underlineClasses[underline]].join(' '),
      ...(root === 'button' ? { type: 'button' } : {}),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );

  return (
    <Typography<ElementType>
      component={component ?? 'a'}
      variant={variant}
      emphasized={emphasized}
      color={color}
      align={align}
      noWrap={noWrap}
      {...(slots ? { slots } : {})}
      slotProps={{ root: { ...rootProps, 'data-md3-link': '', 'data-underline': underline } }}
    >
      {children}
    </Typography>
  );
}

registerSlotComponent(Link, 'root');
