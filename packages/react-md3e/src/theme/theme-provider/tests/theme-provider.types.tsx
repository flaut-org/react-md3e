import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import type { ThemeProviderProps, ThemeProviderSlotProps, ThemeProviderSlots } from '@flaut-travel/react-md3e';

function Root(props: ComponentPropsWithRef<'div'>) {
  return <div {...props} />;
}

export const rootSlots = { root: Root } satisfies ThemeProviderSlots;
export const rootProps = {
  root: {
    'id': 'theme',
    'className': 'consumer',
    'style': { padding: 12 },
    'ref': createRef<HTMLDivElement>(),
    'dir': 'rtl',
    'aria-label': 'Theme scope',
    'data-testid': 'theme',
    'onClick': (event) => event.currentTarget.focus(),
  },
} satisfies ThemeProviderSlotProps;
export const provider = (
  <ThemeProvider slots={rootSlots} slotProps={rootProps}>
    Content
  </ThemeProvider>
);
export const semanticRoot = <ThemeProvider slots={{ root: 'section' }} />;
export const ownProps = { colorScheme: 'dark', children: 'Content' } satisfies ThemeProviderProps;

// @ts-expect-error Native props belong to slotProps.root.
export const topLevelId = <ThemeProvider id="theme" />;
// @ts-expect-error Styling belongs to slotProps.root.
export const topLevelClass = <ThemeProvider className="theme" />;
// @ts-expect-error Styles belong to slotProps.root.
export const topLevelStyle = <ThemeProvider style={{ padding: 12 }} />;
// @ts-expect-error Native event handlers belong to slotProps.root.
export const topLevelEvent = <ThemeProvider onClick={() => {}} />;
// @ts-expect-error Native refs belong to slotProps.root.
export const topLevelRef = <ThemeProvider ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error Div is an implementation default, not a semantic slot name.
export const invalidSlot = <ThemeProvider slotProps={{ div: {} }} />;
// @ts-expect-error Slot content belongs to ThemeProvider.
export const invalidChildren = <ThemeProvider slotProps={{ root: { children: 'Override' } }} />;
// @ts-expect-error Slot props follow the default div, not an input.
export const invalidNativeProp = <ThemeProvider slotProps={{ root: { type: 'email' } }} />;
// @ts-expect-error The default div ref is preserved by the public contract.
export const invalidRef = <ThemeProvider slotProps={{ root: { ref: createRef<SVGSVGElement>() } }} />;
// @ts-expect-error A replacement requiring extra props cannot fulfill the root contract.
export const invalidReplacement = <ThemeProvider slots={{ root: (_props: { required: string }) => null }} />;
