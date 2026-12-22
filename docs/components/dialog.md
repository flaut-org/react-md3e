# Dialog

`Dialog` displays a controlled modal. Compose it with `DialogTitle`, `DialogContent`,
`DialogContentText`, and `DialogActions`. Base UI Dialog handles focus and dismissal.
Compiled styles inherit the nearest theme without React context.

Use `slotProps.paper` for native panel attributes. See [Dialog slots](../slots/dialog.md) for the portal and backdrop.

```tsx
'use client';

import { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from '@flaut-travel/react-md3e';

export function SaveCollection() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        slotProps={{
          root: {
            onClick: () => setOpen(true),
          },
        }}
      >
        Save collection
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Save this collection?</DialogTitle>
        <DialogContent>
          <DialogContentText>Keep your favorite journeys together.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            variant="text"
            slotProps={{
              root: {
                onClick: () => setOpen(false),
              },
            }}
          >
            Cancel
          </Button>
          <Button
            variant="text"
            slotProps={{
              root: {
                onClick: () => setOpen(false),
              },
            }}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
```

The `@flaut-travel/react-md3e/dialog` entry also exports all five components and their types.
Component imports load the compiled styles automatically. Supply the action buttons, including
a localized way to dismiss the dialog.

## API

| Dialog prop                  | Contract                                                                                                         |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `open`                       | Required controlled boolean                                                                                      |
| `onClose(event, reason)`     | Request to close, with native Event and backdropClick / escapeKeyDown                                            |
| `fullScreen`                 | Full viewport layout; default false; use for compact-screen tasks                                                |
| `fullWidth`                  | Stretch to the selected width cap. Defaults to `false`.                                                          |
| `maxWidth`                   | [Width cap](#width-caps). Omit for 560px, choose a breakpoint, or set `false` to keep only the viewport gutters. |
| `scroll`                     | paper (default): content scrolls with pinned title and actions when space allows. body: portal viewport scrolls  |
| `keepMounted`                | Retain hidden DOM and form state after closing; default false                                                    |
| `disableEscapeKeyDown`       | Suppress Escape close requests; default false                                                                    |
| `initialFocus`, `finalFocus` | Boolean or React ref to an HTMLElement; default Base UI focus behavior                                           |
| `container`                  | Portal host HTMLElement or callback returning one; null selects the default scope                                |
| `role`                       | alertdialog by default for basic prompts, dialog for full-screen tasks; explicitly choose dialog for rich forms  |
| `slotProps.paper`            | Apply to the popup surface                                                                                       |

`onClose` never changes `open` for the consumer. Ignore a request to veto it, or update application
state to close. Explicit Cancel, Save, or close-icon actions update state themselves, as in MUI;
they do not synthesize a backdrop or Escape reason. The modal always has `aria-modal="true"`.

| Part              | Behavior                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------- |
| DialogTitle       | Native h2 registered with Base UI to name the modal; optional decorative icon above the headline                 |
| DialogContent     | Scrollable body; dividers adds optional boundaries                                                               |
| DialogContentText | Native p registered as the accessible description                                                                |
| DialogActions     | Trailing actions, 8px gap; wrapped/stacked layouts place the confirming action visually above dismissive actions |

Pass native props and refs to each part through its `slotProps.root`. Render one `DialogTitle` and
one short `DialogContentText` description. For custom content, set `aria-label` or `aria-labelledby`
and, if needed, `aria-describedby` on `slotProps.paper`. Use ordinary paragraphs and sections for
longer content so assistive technology does not announce it as one long description.
The decorative 24px title icon uses `secondary` and centers the basic headline.

Place dismissive actions before confirming actions in DOM order. Actions wrap onto reversed rows
when space is limited. Set `stacked` to force vertical layout for long labels. Dialog does not
support custom transition components, `sx`, nonmodal operation, or swipe gestures.

## Theme, portal, and server boundary

The default portal host is the nearest DOM ThemeProvider scope or containing Base UI portal. Without
either it uses document.body. A hidden anchor resolves that host after hydration, once all DOM refs have attached; CSS variables,
color-scheme, custom fonts, and live theme changes inherit through the DOM. No styles are read or
copied and no style rules are generated. Explicit dir wins over an inherited dir attribute.

A custom container controls the DOM theme and stacking scope. If it is outside the original theme,
place it inside the intended ThemeProvider or give it a static theme CSS class. A scope that creates
a clipping/transform/containment boundary can constrain its portal; choose an unconstrained themed
host in that case. The portal establishes z-index 1300, above the default AppBar layer.

Dialog, DialogTitle, and DialogContentText are client components for Base UI context, IDs, and
interaction. DialogContent and DialogActions remain server-compatible presentation components.
Server pages can compose all parts and pass server-rendered content through the Dialog boundary,
including from Suspense. Portal contents mount in the browser after hydration, even when open is
initially true; a modal is not visible server HTML. keepMounted retains browser DOM after closing
and does not make a portal render on the server. Styling never introduces the client boundary.

## Focus, dismissal, scrolling, and motion

Base UI traps focus, makes background content unavailable, locks page scrolling, and restores focus
to the opener when closed. The first interactive element receives initial focus; Base UI focuses
the popup for touch activation where appropriate. initialFocus/finalFocus can target specific refs.
For lengthy outside-scrolling content, explicitly focus a title with tabIndex={-1} or the popup ref
to keep its beginning visible. Always provide a labeled dismissive action or close icon.

In paper and full-screen dialogs, an overflowing DialogContent joins the Tab sequence after
initial focus is chosen. Tab to the body and use the browser's scroll keys to read the remaining
content. Short bodies get no extra Tab stop. An explicit `slotProps.root.tabIndex` on DialogContent
overrides this behavior; if you opt out, provide another keyboard route through the content.

Escape requests closure unless disabled. Outside presses request closure; a pointer drag beginning
inside the popup does not count as a backdrop click. The caller can veto either request. Nested
confirmation dialogs work through Base UI; MD3 recommends them above full-screen task dialogs.
Closing the child restores focus to its opener while the parent remains modal.

Focus restoration is not a Material You departure from MUI: both return focus to the invoker by
default, following the web modal-dialog accessibility pattern. `finalFocus={false}` opts out and
a `finalFocus` ref chooses a different workflow destination. If the invoker has been removed, the
application should provide an appropriate destination. A rejected outside-close request must also
retain editing focus inside the still-open modal; it is not an intentional focus-restoration change.

Every nested Dialog renders its own scrim, covering the parent but not the child surface. Base UI
normally omits nested backdrops for its own stack presentation; this library deliberately requests
them to preserve Material modal separation. See Storybook's **Nested dialogs** and **Full screen**
examples, and **Vetoed dismissal** for controlled focus retention.

Basic layout has 280–560px width bounds, clamped to the available viewport, 28px themed extraLarge
corners, surfaceContainerHigh, headlineSmall/onSurface, bodyMedium/onSurfaceVariant, and level-3
shadow. The scrim uses the scrim role at 32%. Inner insets are 24px, headline/body and icon/headline
gaps are 16px. Compact viewport margins are 24px; margins grow from 24px to 56px over the 32px interval starting at the themed sm breakpoint.

Full-screen layout has no corners or shadow, occupies the viewport, and uses a 56px title row and
bottom action row. Supply a leading close IconButton in DialogTitle, as shown in Storybook. The
consumer selects the variant at its breakpoint; no JavaScript media observer is installed.
Full-screen dialogs use the same scrolling behavior as paper dialogs. If the title, actions and
one line of body text cannot fit together, the paper also scrolls. Use the wheel over the heading
or actions, or press Home or End with an action focused, to reach either end of the dialog.

Opacity and a small scale/translation transition use compiled theme motion: fast effects for
opacity and default spatial for transforms. These are web adaptations of the documented enter/exit pattern, not container-transform
or velocity-preserving spring implementations. Reduced motion disables transitions. Forced colors
keep a visible surface boundary. No animation loop or styling runtime is included.

## Sources and verification

Read on 2026-11-15:

- [Official Dialog specifications](https://m3.material.io/components/dialogs/specs),
  [guidelines](https://m3.material.io/components/dialogs/guidelines), and
  [accessibility](https://m3.material.io/components/dialogs/accessibility), rendered in a browser:
  basic/full-screen appearance, measurements, focus, roles, action order, and scroll behavior.
- [AndroidX DialogTokens.kt at revision 89d9aa6a5b9fc6e4847002be42f3c6891b091c9e](https://github.com/androidx/androidx/blob/89d9aa6a5b9fc6e4847002be42f3c6891b091c9e/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DialogTokens.kt),
  token version v0_210; ScrimTokens.kt v0_117 and AlertDialog.kt at the same revision. The current
  dialog token family retains its basic MD3 appearance; no new Expressive-only variant is invented.
- [Base UI Dialog](https://base-ui.com/react/components/dialog) and version 1.9.0 source:
  modal behavior, focus, portals, transition lifecycle, and nested dialog handling.

Focus and nesting references reviewed on 2026-12-12:

- [ARIA modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/): return to the
  invoker, with removed-invoker and logical-workflow exceptions; contained modal keyboard focus.
- [MUI Modal API](https://mui.com/material-ui/api/modal/): `disableRestoreFocus` defaults to false.
- [Base UI nested Dialog guidance](https://base-ui.com/react/components/dialog#nested-dialogs) and
  [DialogBackdrop.tsx, v1.9.0](https://github.com/mui/base-ui/blob/v1.9.0/packages/react/src/dialog/backdrop/DialogBackdrop.tsx):
  nested backdrops are omitted by default; `forceRender` is the primitive-supported adaptation.

Measurements and web motion are independently adapted. No MUI or AndroidX implementation source was
copied. Figma parity and testing outside Chromium are not claimed. Automated checks cover keyboard,
theme inheritance, native form submission, nested focus, dismissal veto, keepMounted, scrolling,
streamed server composition, Storybook, and accessibility.

## Width caps

`maxWidth` accepts `'xs' | 'sm' | 'md' | 'lg' | 'xl' | false`. Omit it to retain the MD3 560px cap.
Named values read `--md-breakpoint-*` from the nearest theme through the portal. `fullWidth` stretches
content up to the selected cap; without it the dialog fits its content. `false` removes the named cap
while keeping the viewport gutters; `fullScreen` overrides every cap and gutter. All sizes remain
bounded by the available viewport, even if custom breakpoint values are smaller than 280px.

Set the width in the client component that controls the dialog:

```tsx
'use client';

import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from '@flaut-travel/react-md3e';

export function LanguageDialog() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      <Button slotProps={{ root: { onClick: () => setOpen(true) } }}>Language settings</Button>
      <Dialog open={isOpen} onClose={() => setOpen(false)} role="dialog" maxWidth="md" fullWidth>
        <DialogTitle>Language settings</DialogTitle>
        <DialogContent>Current language: English</DialogContent>
        <DialogActions>
          <Button variant="text" slotProps={{ root: { onClick: () => setOpen(false) } }}>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
```

To change the cap for this dialog to 1040px, set `breakpoints: { md: 1040 }` in the [server-created theme](../breakpoints.md#configure-a-theme).

Defaults are xs=0, sm=600, md=900, lg=1200, xl=1536 CSS px. As in MUI, xs denotes the zero-width
range, so Dialog uses `max(444px, var(--md-breakpoint-xs))` for that cap. Larger custom xs values are
honored. This documented floor is a compatibility convention, not an MD3 breakpoint.
See [Breakpoints](../breakpoints.md) for CSS overrides, nested scopes, and media query limitations.

<!-- customization-contract:start -->

## CSS customization

See [the accepted contract](../customization.md) for the md3e layer, native slot styling,
physical DOM inheritance and token precedence. This generated reference lists the versioned
semantic API; edit authoritative slot guides and source maps, then run npm run docs:customization.

### Dialog

Export: `dialogClasses`. [Authoritative slot and class contract](../slots/dialog.md).

| Key             | Stable class                | Target, state or fallback                                                                                                                      |
| --------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`          | `md3e-Dialog-root`          | Actual Base UI portal div; owns portal stacking and inherited slot tokens                                                                      |
| `backdrop`      | `md3e-Dialog-backdrop`      | Actual Base UI backdrop div; scrim and primitive-owned opacity transition                                                                      |
| `container`     | `md3e-Dialog-container`     | Actual Base UI viewport div; positioning, gutters and scroll viewport                                                                          |
| `paper`         | `md3e-Dialog-paper`         | Actual Base UI popup div; modal semantics, surface, sizing and motion                                                                          |
| `fullScreen`    | `md3e-Dialog-fullScreen`    | Container and paper when `fullScreen=true`                                                                                                     |
| `fullWidth`     | `md3e-Dialog-fullWidth`     | Paper when `fullWidth=true`                                                                                                                    |
| `scrollPaper`   | `md3e-Dialog-scrollPaper`   | Container and paper with effective paper scrolling (including all full-screen dialogs)                                                         |
| `scrollBody`    | `md3e-Dialog-scrollBody`    | Container and paper with effective body scrolling                                                                                              |
| `maxWidthXs`    | `md3e-Dialog-maxWidthXs`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthSm`    | `md3e-Dialog-maxWidthSm`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthMd`    | `md3e-Dialog-maxWidthMd`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthLg`    | `md3e-Dialog-maxWidthLg`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthXl`    | `md3e-Dialog-maxWidthXl`    | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |
| `maxWidthFalse` | `md3e-Dialog-maxWidthFalse` | `md3e-Dialog-<key>` — Paper for the corresponding explicit `maxWidth` prop; omitted prop emits none; full-screen ignores the cap geometrically |

Export: `dialogTokens`.

| Key                      | CSS custom property                          | Target, state or fallback                                                                                                                              |
| ------------------------ | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `zIndex`                 | `--md-comp-dialog-z-index`                   | Portal z-index; `1300`                                                                                                                                 |
| `backdropColor`          | `--md-comp-dialog-backdrop-color`            | Backdrop background; scrim color mixed at `32%` with transparent                                                                                       |
| `viewportPadding`        | `--md-comp-dialog-viewport-padding`          | Container padding; `clamp(24px, calc(24px + 100vi - var(--md-breakpoint-sm, 600px)), 56px)` for basic, `0` full-screen                                 |
| `minWidth`               | `--md-comp-dialog-min-width`                 | Paper desired minimum; `280px`, still bounded by cap and available width                                                                               |
| `maxWidth`               | `--md-comp-dialog-max-width`                 | Paper width cap; `560px` omitted, named theme breakpoint for explicit cap (`xs`: `max(444px, breakpoint-xs)`), `100%` for `false`; ignored full-screen |
| `width`                  | `--md-comp-dialog-width`                     | Paper inline-size; `fit-content`, or `100%` with fullWidth/fullScreen; always bounded by applicable max-inline-size                                    |
| `maxHeight`              | `--md-comp-dialog-max-height`                | Paper max-block-size; `100%`, or `none` for body scrolling; full-screen restores `100%`                                                                |
| `borderRadius`           | `--md-comp-dialog-border-radius`             | Paper radius; theme extraLarge corner (`28px`), or `0` full-screen                                                                                     |
| `containerColor`         | `--md-comp-dialog-container-color`           | Paper background; theme surfaceContainerHigh                                                                                                           |
| `color`                  | `--md-comp-dialog-color`                     | Paper inherited text color; theme onSurface; independently styled public leaves own their color controls                                               |
| `boxShadow`              | `--md-comp-dialog-box-shadow`                | Paper level-3 shadow: `0 1px 3px` shadow at 30%, `0 4px 8px 3px` shadow at 15%; `none` full-screen                                                     |
| `fontFamily`             | `--md-comp-dialog-font-family`               | Paper font-family; bodyMedium font                                                                                                                     |
| `fontSize`               | `--md-comp-dialog-font-size`                 | Paper font-size; bodyMedium size                                                                                                                       |
| `lineHeight`             | `--md-comp-dialog-line-height`               | Paper line-height; bodyMedium line height                                                                                                              |
| `fontWeight`             | `--md-comp-dialog-font-weight`               | Paper font-weight; bodyMedium weight                                                                                                                   |
| `letterSpacing`          | `--md-comp-dialog-letter-spacing`            | Paper letter-spacing; bodyMedium tracking                                                                                                              |
| `fullScreenBorderRadius` | `--md-comp-dialog-full-screen-border-radius` | Full-screen paper radius; general borderRadius token, then `0`                                                                                         |
| `fullScreenBoxShadow`    | `--md-comp-dialog-full-screen-box-shadow`    | Full-screen paper shadow; general boxShadow token, then `none`                                                                                         |

### DialogTitle

Export: `dialogTitleClasses`. [Authoritative slot and class contract](../slots/dialog-title.md).

| Key       | Stable class               | Target, state or fallback                                                               |
| --------- | -------------------------- | --------------------------------------------------------------------------------------- |
| `root`    | `md3e-DialogTitle-root`    | Actual Base UI Title heading; names its surrounding Dialog                              |
| `icon`    | `md3e-DialogTitle-icon`    | Existing optional decorative icon wrapper above the heading content; MD3 extension      |
| `hasIcon` | `md3e-DialogTitle-hasIcon` | Heading root when a non-nullish decorative icon is supplied; centers the basic headline |

Export: `dialogTitleTokens`.

| Key             | CSS custom property                     | Target, state or fallback                                        |
| --------------- | --------------------------------------- | ---------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-dialog-title-font-family`    | `headlineSmall` family; `titleLarge` in fullscreen               |
| `fontSize`      | `--md-comp-dialog-title-font-size`      | `headlineSmall` size; `titleLarge` in fullscreen                 |
| `lineHeight`    | `--md-comp-dialog-title-line-height`    | `headlineSmall` line height; `titleLarge` in fullscreen          |
| `fontWeight`    | `--md-comp-dialog-title-font-weight`    | `headlineSmall` weight; `titleLarge` in fullscreen               |
| `letterSpacing` | `--md-comp-dialog-title-letter-spacing` | `headlineSmall` tracking; `titleLarge` in fullscreen             |
| `color`         | `--md-comp-dialog-title-color`          | `onSurface`; applies to the heading text                         |
| `minHeight`     | `--md-comp-dialog-title-min-height`     | `auto` in normal block layout; `56px` fullscreen title row       |
| `gap`           | `--md-comp-dialog-title-gap`            | `normal` in normal block layout; `8px` in fullscreen flex layout |
| `paddingBlock`  | `--md-comp-dialog-title-padding-block`  | `24px 16px`; `24px` when last child; `4px` fullscreen            |
| `paddingInline` | `--md-comp-dialog-title-padding-inline` | `24px` in both layouts                                           |
| `iconSize`      | `--md-comp-dialog-title-icon-size`      | `24px`, shared inline/block size of the decorative wrapper       |
| `iconColor`     | `--md-comp-dialog-title-icon-color`     | `secondary`; decorative icon only                                |
| `iconGap`       | `--md-comp-dialog-title-icon-gap`       | `16px`, icon wrapper's block-end margin                          |

### DialogContent

Export: `dialogContentClasses`. [Authoritative slot and class contract](../slots/dialog-content.md).

| Key        | Stable class                  | Target, state or fallback                                                                                        |
| ---------- | ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `root`     | `md3e-DialogContent-root`     | Actual dialog body root; content typography/insets/scroll styling and native attributes, events, class/style/ref |
| `dividers` | `md3e-DialogContent-dividers` | Same native root only when `dividers` is true; top/bottom boundaries and divided-body insets                     |

Export: `dialogContentTokens`.

| Key                 | CSS custom property                            | Target, state or fallback                                                                                                                    |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `fontFamily`        | `--md-comp-dialog-content-font-family`         | `bodyMedium` system font family                                                                                                              |
| `fontSize`          | `--md-comp-dialog-content-font-size`           | `bodyMedium` system font size                                                                                                                |
| `lineHeight`        | `--md-comp-dialog-content-line-height`         | `bodyMedium` system line height                                                                                                              |
| `fontWeight`        | `--md-comp-dialog-content-font-weight`         | `bodyMedium` system weight                                                                                                                   |
| `letterSpacing`     | `--md-comp-dialog-content-letter-spacing`      | `bodyMedium` system tracking                                                                                                                 |
| `color`             | `--md-comp-dialog-content-color`               | `onSurfaceVariant` system color on the body root; nested independently styled parts retain their own color controls                          |
| `paddingInline`     | `--md-comp-dialog-content-padding-inline`      | `24px` at both logical inline edges in every state                                                                                           |
| `paddingBlockStart` | `--md-comp-dialog-content-padding-block-start` | Normal body `0px`; first-child body `24px`; divided body `16px` (including first child); fullscreen body's private contextual default `24px` |
| `paddingBlockEnd`   | `--md-comp-dialog-content-padding-block-end`   | `24px` normally; `16px` with dividers, including fullscreen                                                                                  |
| `dividerColor`      | `--md-comp-dialog-content-divider-color`       | `outlineVariant` system color when `dividers` is true                                                                                        |
| `dividerWidth`      | `--md-comp-dialog-content-divider-width`       | `1px` at both logical block boundaries when `dividers` is true                                                                               |

### DialogContentText

Export: `dialogContentTextClasses`. [Authoritative slot and class contract](../slots/dialog-content-text.md).

| Key    | Stable class                  | Target, state or fallback                                                               |
| ------ | ----------------------------- | --------------------------------------------------------------------------------------- |
| `root` | `md3e-DialogContentText-root` | Actual Base UI description paragraph, compiled text class, native attributes/events/ref |

Export: `dialogContentTextTokens`.

| Key             | CSS custom property                            | Target, state or fallback                                               |
| --------------- | ---------------------------------------------- | ----------------------------------------------------------------------- |
| `fontFamily`    | `--md-comp-dialog-content-text-font-family`    | Description `bodyMedium` system family; `Roboto, system-ui, sans-serif` |
| `fontSize`      | `--md-comp-dialog-content-text-font-size`      | Description `bodyMedium` system size; `0.875rem`                        |
| `lineHeight`    | `--md-comp-dialog-content-text-line-height`    | Description `bodyMedium` system line height; `1.25rem`                  |
| `fontWeight`    | `--md-comp-dialog-content-text-font-weight`    | Description `bodyMedium` system weight; `400`                           |
| `letterSpacing` | `--md-comp-dialog-content-text-letter-spacing` | Description `bodyMedium` system tracking; `0.0125rem`                   |
| `color`         | `--md-comp-dialog-content-text-color`          | `onSurfaceVariant`; fallback `light-dark(#615d68, #aea9b4)`             |
| `margin`        | `--md-comp-dialog-content-text-margin`         | Description margin shorthand; `0px` on all edges                        |

### DialogActions

Export: `dialogActionsClasses`. [Authoritative slot and class contract](../slots/dialog-actions.md).

| Key       | Stable class                 | Target, state or fallback                                                                             |
| --------- | ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| `root`    | `md3e-DialogActions-root`    | Actual action layout root; native attributes, ARIA/data, generic events, class/style/ref              |
| `stacked` | `md3e-DialogActions-stacked` | Same native root only when `stacked` is true; reversed-column layout without changing DOM child order |

Export: `dialogActionsTokens`.

| Key                 | CSS custom property                            | Target, state or fallback                                                                                                                                                              |
| ------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `gap`               | `--md-comp-dialog-actions-gap`                 | `8px` between actions, including wrapped and stacked layouts                                                                                                                           |
| `justifyContent`    | `--md-comp-dialog-actions-justify-content`     | `flex-end` on the native action container                                                                                                                                              |
| `alignItems`        | `--md-comp-dialog-actions-align-items`         | `center` normally; `flex-end` when stacked                                                                                                                                             |
| `minHeight`         | `--md-comp-dialog-actions-min-height`          | `auto` normally; fullscreen private contextual default `56px`                                                                                                                          |
| `paddingInline`     | `--md-comp-dialog-actions-padding-inline`      | `24px` on both logical inline edges                                                                                                                                                    |
| `paddingBlock`      | `--md-comp-dialog-actions-padding-block`       | General value for both block edges; accepts **one CSS length/percentage**, not a two-edge shorthand; exact edge defaults below                                                         |
| `paddingBlockStart` | `--md-comp-dialog-actions-padding-block-start` | General paddingBlock token, then `0px` normally, `24px` as first child/after divided Content, `8px` directly after Title; fullscreen contextual default `4px` wins over these defaults |
| `paddingBlockEnd`   | `--md-comp-dialog-actions-padding-block-end`   | General paddingBlock token, then `24px` normally; fullscreen contextual default `4px`                                                                                                  |

<!-- customization-contract:end -->
