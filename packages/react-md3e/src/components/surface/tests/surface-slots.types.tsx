import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { Surface } from '../surface.component';
import type { SurfaceOwnerState, SurfaceProps, SurfaceSlotProps, SurfaceSlots } from '../surface.types';

function ForwardingRoot(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const replacements: SurfaceSlots = { root: ForwardingRoot };
export const nativeReplacement = (
  <Surface slots={{ root: 'section' }} slotProps={{ root: { 'aria-label': 'Details' } }} />
);
export const callbackProps: SurfaceSlotProps = {
  root: (state) => {
    const ownerState: SurfaceOwnerState = state;
    const clipped: boolean = state.clip;
    const elevation: 0 | 1 | 2 | 3 | 4 | 5 = state.elevation;

    return {
      'data-component': ownerState.component,
      'data-elevation': elevation,
      'data-clipped': clipped,
      'className': 'surface-root',
    };
  },
};
export const nativeProps = (
  <Surface
    slotProps={{
      root: {
        'id': 'trip-summary',
        'dir': 'rtl',
        'aria-labelledby': 'trip-heading',
        'className': 'trip-surface',
        'style': { paddingInline: 16 },
        'ref': createRef<HTMLDivElement>(),
        'onClick': (event) => {
          const root: HTMLDivElement = event.currentTarget;

          root.focus();
        },
      },
    }}
  >
    Trip
  </Surface>
);
export const polymorphicProps: SurfaceProps<'span'> = {
  component: 'span',
  slotProps: {
    root: {
      ref: createRef<HTMLSpanElement>(),
      onClick: (event) => {
        const root: HTMLSpanElement = event.currentTarget;

        root.focus();
        // @ts-expect-error span event targets do not inherit div-only properties.
        root.align = 'center';
      },
    },
  },
};
export const polymorphicSurface = <Surface component="span" {...polymorphicProps} />;

// @ts-expect-error generic native attributes belong to slotProps.root.
export const topId = <Surface id="trip" />;
// @ts-expect-error generic direction belongs to slotProps.root.
export const topDir = <Surface dir="rtl" />;
// @ts-expect-error native events belong to slotProps.root.
export const topEvent = <Surface onClick={() => undefined} />;
// @ts-expect-error native classes belong to slotProps.root.
export const topClass = <Surface className="trip" />;
// @ts-expect-error native styles belong to slotProps.root.
export const topStyle = <Surface style={{ padding: 16 }} />;
// @ts-expect-error native refs belong to slotProps.root.
export const topRef = <Surface ref={createRef<HTMLDivElement>()} />;
export const topAria: SurfaceProps = {
  // @ts-expect-error native ARIA belongs to slotProps.root; object assignment checks dashed names.
  'aria-label': 'Trip',
};
export const topData: SurfaceProps = {
  // @ts-expect-error there is no catch-all native data attribute contract at the top level.
  'data-trip': 'trip',
};
// @ts-expect-error the default nested native ref follows div.
export const wrongNestedRef = <Surface slotProps={{ root: { ref: createRef<HTMLSpanElement>() } }} />;
// @ts-expect-error no public interior slot exists for Surface.
export const unsupportedSlot = <Surface slots={{ content: 'span' }} />;
// @ts-expect-error content remains owned by Surface's children prop.
export const slotChildren = <Surface slotProps={{ root: { children: 'replacement' } }} />;
// @ts-expect-error inner HTML cannot replace component-owned children.
export const slotHtml = <Surface slotProps={{ root: { dangerouslySetInnerHTML: { __html: 'replacement' } } }} />;
// @ts-expect-error Surface's structural tags do not accept link attributes even in the native slot.
export const nativeLink = <Surface slotProps={{ root: { href: '/trip' } }} />;
