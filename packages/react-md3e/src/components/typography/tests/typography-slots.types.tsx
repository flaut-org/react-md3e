import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Typography } from '../typography.component';
import type { TypographyOwnerState, TypographyProps, TypographySlotProps, TypographySlots } from '../typography.types';

function CustomLink({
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

export const slots: TypographySlots = { root: CustomLink };
export const callbackProps: TypographySlotProps = {
  root: (state) => {
    const ownerState: TypographyOwnerState = state;
    const emphasized: boolean = state.emphasized;

    return {
      'id': `text-${ownerState.variant}`,
      'data-emphasis': emphasized,
      'aria-label': state.noWrap ? 'Complete text' : undefined,
      'className': 'consumer-text',
      'style': { textDecoration: 'underline' },
      'ref': createRef<HTMLSpanElement>(),
      'onClick': (event) => {
        const root: HTMLSpanElement = event.currentTarget;

        root.focus();
      },
    };
  },
};
export const defaultText = <Typography slotProps={callbackProps}>Trip</Typography>;
export const replacement = (
  <Typography component="h1" slots={{ root: 'h2' }} slotProps={{ root: { id: 'heading', dir: 'rtl' } }}>
    Heading
  </Typography>
);
export const link = (
  <Typography
    component="a"
    slotProps={{
      root: (state) => ({
        'href': '/trips',
        'target': '_blank',
        'data-variant': state.variant,
        'ref': createRef<HTMLAnchorElement>(),
        'onClick': (event) => {
          const root: HTMLAnchorElement = event.currentTarget;

          root.href = '/next-trip';
        },
      }),
    }}
  >
    Trips
  </Typography>
);
export const label = (
  <Typography component="label" slotProps={{ root: { htmlFor: 'destination' } }}>
    Destination
  </Typography>
);
export const custom = (
  <Typography
    component={CustomLink}
    slotProps={{ root: { destination: '/trips', ref: createRef<HTMLAnchorElement>(), title: 'Trips' } }}
  >
    Trips
  </Typography>
);
export const customCallback = (
  <Typography
    component={CustomLink}
    slotProps={{ root: (state) => ({ destination: state.emphasized ? '/recommended' : '/trips' }) }}
  >
    Trips
  </Typography>
);

// @ts-expect-error native attributes belong to slotProps.root.
export const topId = <Typography id="trip">Trip</Typography>;
// @ts-expect-error native direction belongs to slotProps.root.
export const topDir = <Typography dir="rtl">Trip</Typography>;
// @ts-expect-error native events belong to slotProps.root.
export const topEvent = <Typography onClick={() => undefined}>Trip</Typography>;
// @ts-expect-error native classes belong to slotProps.root.
export const topClass = <Typography className="trip">Trip</Typography>;
// @ts-expect-error native styles belong to slotProps.root.
export const topStyle = <Typography style={{ padding: 16 }}>Trip</Typography>;
// @ts-expect-error native refs belong to slotProps.root.
export const topRef = <Typography ref={createRef<HTMLSpanElement>()}>Trip</Typography>;
export const topHref = (
  // @ts-expect-error native link attributes belong to slotProps.root even with component.
  <Typography component="a" href="/trips">
    Trips
  </Typography>
);
export const topDestination = (
  // @ts-expect-error custom component props belong to slotProps.root.
  <Typography component={CustomLink} destination="/trips">
    Trips
  </Typography>
);
export const topAria: TypographyProps = {
  // @ts-expect-error native ARIA belongs to slotProps.root; object assignment checks dashed names.
  'aria-label': 'Trip',
};
export const topData: TypographyProps = {
  // @ts-expect-error no catch-all data attributes are exposed at the component level.
  'data-trip': 'trip',
};
export const unsupportedNativeProp = (
  // @ts-expect-error component continues to determine nested native prop typing.
  <Typography component="button" slotProps={{ root: { href: '/trips' } }}>
    Trips
  </Typography>
);
export const replacementProps = (
  // @ts-expect-error changing slots alone does not change the default native prop type.
  <Typography slots={{ root: 'a' }} slotProps={{ root: { href: '/trips' } }}>
    Trips
  </Typography>
);
export const wrongRef = (
  // @ts-expect-error nested refs follow the component prop.
  <Typography component="a" slotProps={{ root: { ref: createRef<HTMLButtonElement>() } }}>
    Trips
  </Typography>
);
export const missingCustomProps = (
  // @ts-expect-error required custom component props remain required inside the native slot.
  <Typography component={CustomLink} slotProps={{ root: { title: 'Trips' } }}>
    Trips
  </Typography>
);
export const missingCustomRoot = (
  // @ts-expect-error required custom component props also require a root slot value.
  <Typography component={CustomLink} slotProps={{}}>
    Trips
  </Typography>
);
// @ts-expect-error required custom component props also require slotProps.
export const missingCustomSlots = <Typography component={CustomLink}>Trips</Typography>;
// @ts-expect-error Typography has no interior content slot.
export const unknownSlot = <Typography slots={{ content: 'span' }}>Trip</Typography>;
// @ts-expect-error Typography has no interior content slot props.
export const unknownSlotProps = <Typography slotProps={{ content: { id: 'content' } }}>Trip</Typography>;
// @ts-expect-error rich text stays owned by the children prop.
export const slotChildren = <Typography slotProps={{ root: { children: 'replacement' } }}>Trip</Typography>;
export const slotHtml = (
  // @ts-expect-error inner HTML cannot replace component-owned children.
  <Typography slotProps={{ root: { dangerouslySetInnerHTML: { __html: 'replacement' } } }}>Trip</Typography>
);
