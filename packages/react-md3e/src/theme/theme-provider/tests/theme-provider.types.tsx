import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import { ThemeProvider } from '../theme-provider.component';
import { InitColorSchemeScript } from '../../init-color-scheme-script';
import type {
  ThemeProviderOwnerState,
  ThemeProviderProps,
  ThemeProviderSlotProps,
  ThemeProviderSlots,
} from '../theme-provider.types';
import type { ColorSchemePreference, ColorSchemeScope, Theme } from '../../theme.types';
import { themeProviderClasses, themeProviderTokens } from '..';
import type { ThemeProviderClassKey, ThemeProviderTokenKey } from '..';
import type { ComponentStyle } from '../../../styles/component-style.types';

export const classKeys: readonly ThemeProviderClassKey[] = ['root', 'light', 'dark', 'system', 'inherit'];
export const tokenKeys: readonly ThemeProviderTokenKey[] = ['color', 'backgroundColor', 'fontFamily'];
export const scopeStyle = {
  [themeProviderTokens.color]: '#102030',
  [themeProviderTokens.backgroundColor]: '#d0e0f0',
  [themeProviderTokens.fontFamily]: 'Georgia, serif',
  '--consumer-scope-size': 2,
  'padding': 12,
} satisfies ComponentStyle;
export const customizedProvider = (
  <ThemeProvider
    colorScheme="light"
    slotProps={{
      root: {
        'className': themeProviderClasses.root,
        'style': scopeStyle,
        'ref': createRef<HTMLDivElement>(),
        'aria-label': 'Customized scope',
        'onClick': (event) => event.currentTarget.focus(),
      },
    }}
  />
);
export const callbackScopeStyle = (
  <ThemeProvider slotProps={{ root: () => ({ style: { [themeProviderTokens.color]: '#102030', '--scope': 1 } }) }} />
);

// @ts-expect-error Semantic class exports are readonly.
themeProviderClasses.light = 'consumer-light';
// @ts-expect-error Public token identities are readonly.
themeProviderTokens.color = '--consumer-color';
// @ts-expect-error Only documented semantic keys are public.
export const invalidClassKey: ThemeProviderClassKey = 'scope';
// @ts-expect-error Only documented design controls are public.
export const invalidTokenKey: ThemeProviderTokenKey = 'colorScheme';
// @ts-expect-error Custom-property values retain their CSS string/number contract.
export const invalidTokenValue: ComponentStyle = { [themeProviderTokens.color]: false };
// @ts-expect-error Accepting custom properties does not weaken ordinary CSS property checking.
export const invalidOrdinaryStyle: ComponentStyle = { colro: 'red' };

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
export const inheritedRoot = <ThemeProvider colorScheme="inherit" />;
export const inheritedOwnerScheme: ThemeProviderOwnerState['colorScheme'] = 'inherit';
export const bootstrap = <InitColorSchemeScript defaultMode="system" storageKey="mui-mode" nonce="response-nonce" />;
// @ts-expect-error Inherit describes a scope, not a stored user preference.
export const invalidBootstrapMode = <InitColorSchemeScript defaultMode="inherit" />;
export const ownProps = { colorScheme: 'dark', children: 'Content' } satisfies ThemeProviderProps;
export const callbackProps = {
  root: (state) => {
    const ownerState: ThemeProviderOwnerState = state;
    const theme: Theme | undefined = state.theme;
    const scheme: ColorSchemeScope = state.colorScheme;
    const preference: ColorSchemePreference | undefined = scheme === 'inherit' ? undefined : scheme;

    return {
      'data-scheme': scheme,
      'data-preference': preference,
      'data-has-theme': theme !== undefined,
      'title': ownerState.colorScheme,
      'ref': createRef<HTMLDivElement>(),
      'onClick': (event) => event.currentTarget.focus(),
    };
  },
} satisfies ThemeProviderSlotProps;
export const callbackProvider = <ThemeProvider slotProps={callbackProps} />;

function RequiredRoot({ required, ...props }: ComponentPropsWithRef<'div'> & { readonly required: string }) {
  return <div {...props} data-required={required} />;
}

// ElementType replacement acceptance does not infer or supply replacement-specific required props.
// The consumer must configure them in a forwarding adapter before using the root at runtime.
export const broadReplacementTypes = { root: RequiredRoot } satisfies ThemeProviderSlots;
export const configuredReplacement = (
  <ThemeProvider
    slots={{ root: (props: ComponentPropsWithRef<'div'>) => <RequiredRoot {...props} required="configured" /> }}
  />
);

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
export const invalidRawHtml: ThemeProviderSlotProps = {
  root: {
    // @ts-expect-error Raw HTML cannot replace the component-owned content.
    dangerouslySetInnerHTML: { __html: 'Override' },
  },
};
// @ts-expect-error Slot callbacks receive the documented owner state, not arbitrary component props.
export const invalidCallbackState = <ThemeProvider slotProps={{ root: (state) => ({ id: state.open }) }} />;
export const topLevelAria: ThemeProviderProps = {
  // @ts-expect-error Native ARIA belongs to slotProps.root; object assignment checks dashed names.
  'aria-label': 'Scope',
};
