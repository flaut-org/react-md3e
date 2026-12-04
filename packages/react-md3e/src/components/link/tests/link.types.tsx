import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Link } from '@flaut-travel/react-md3e';
import type { LinkOwnerState, LinkProps, LinkSlotProps, LinkSlots } from '@flaut-travel/react-md3e/link';

function RouteLink({
  destination,
  children,
  ...props
}: Omit<ComponentPropsWithRef<'a'>, 'href'> & { destination: string }) {
  return (
    <a {...props} href={destination}>
      {children}
    </a>
  );
}

export const anchor = (
  <Link
    slotProps={{
      root: {
        href: '/trips',
        target: '_blank',
        rel: 'noreferrer',
        ref: createRef<HTMLAnchorElement>(),
        onClick: (event) => event.currentTarget.href,
      },
    }}
  >
    Trips
  </Link>
);
export const callback: LinkSlotProps = {
  root: (state) => {
    const owner: LinkOwnerState = state;

    return { href: '/trips', title: owner.underline };
  },
};
export const slots: LinkSlots = { root: 'a' };
export const properties: LinkProps = {
  underline: 'hover',
  color: 'tertiary',
  variant: 'labelLarge',
  emphasized: true,
  slots,
  slotProps: callback,
};
export const custom = (
  <Link component={RouteLink} slotProps={{ root: { destination: '/trips', ref: createRef<HTMLAnchorElement>() } }}>
    Trips
  </Link>
);
export const button = (
  <Link
    component="button"
    variant="headlineSmall"
    slotProps={{
      root: { disabled: true, ref: createRef<HTMLButtonElement>(), onClick: (event) => event.currentTarget.disabled },
    }}
  >
    Details
  </Link>
);

// @ts-expect-error Native href belongs to the root slot.
export const topHref = <Link href="/trips">Trips</Link>;
// @ts-expect-error Native className belongs to the root slot.
export const topClass = <Link className="trip">Trips</Link>;
// @ts-expect-error Native events belong to the root slot.
export const topEvent = <Link onClick={() => undefined}>Trips</Link>;
// @ts-expect-error Native refs belong to the root slot.
export const topRef = <Link ref={createRef<HTMLAnchorElement>()}>Trips</Link>;
// @ts-expect-error Required custom props remain required in their root slot.
export const missingCustom = <Link component={RouteLink}>Trips</Link>;
export const missingDestination = (
  // @ts-expect-error Custom required destination must be supplied.
  <Link component={RouteLink} slotProps={{ root: { title: 'Trips' } }}>
    Trips
  </Link>
);
export const buttonHref = (
  // @ts-expect-error A native button does not support href.
  <Link component="button" slotProps={{ root: { href: '/trips' } }}>
    Trips
  </Link>
);
// @ts-expect-error Anchor ref cannot refer to a button.
export const wrongRef = <Link slotProps={{ root: { ref: createRef<HTMLButtonElement>() } }}>Trips</Link>;
// @ts-expect-error Use native Material 3 roles, without MD2 aliases.
export const md2Variant = <Link variant="body1">Trips</Link>;
// @ts-expect-error Color is a named Material 3 role or inherit.
export const md2Color = <Link color="textPrimary">Trips</Link>;
// @ts-expect-error Children belong to the component.
export const slotChildren = <Link slotProps={{ root: { children: 'replacement' } }}>Trips</Link>;
