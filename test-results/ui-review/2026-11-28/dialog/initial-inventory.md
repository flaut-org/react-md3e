# Dialog initial independent invariant inventory — v1

Saved 2026-11-28T19:27:00Z by independent /root/qa_dialog. Original audited commit:
7d51532e4ab8785c9ccca063079a47de7272f435. Scope: Dialog root; named composition parts
are integration participants and have independent reviewers. Audit/backlog only, no fixes/baselines.
No component UI, existing screenshots, traces or test outcomes observed. Public documentation and
types were read (their implementation/verification claims are exposure, not accepted oracles).

## Six discovery bases

| Basis | Sources/requirements/gaps |
| --- | --- |
| Official | Android Developers Dialog, https://developer.android.com/develop/ui/compose/components/dialog (accessed 2026-11-28, updated 2026-11-10): interruptive overlay for confirmation/input, title/text/actions, scrim and surface. MD3 https://m3.material.io/components/dialogs/specs returned JS-required shell; direct dimensional parity UNVERIFIED. AndroidX pinned DialogTokens raw fetch cache miss. |
| Purpose | Complete or cancel an interruptive task while retaining application context; do not activate background or lose task content/state unintentionally. |
| Public contract | docs/components/dialog.md and dialog.types.ts at audited HEAD: controlled open/onClose reasons and veto, fullScreen/fullWidth/maxWidth, scroll paper/body, keepMounted, focus refs/booleans, custom container, modal semantics, nearest theme host, reduced motion. Public docs contract is authoritative for web adaptation but not proof it works. |
| Spatial | Surface over scrim; title/actions remain usable with scrolling body; overlay escapes ordinary constrained ancestors; theme host may intentionally constrain transformed/clipping contexts as documented. |
| Interactions | WAI APG https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (accessed 2026-11-28): focus within on open, Tab cycle, inert background, Escape, restore logical opener; pointer backdrop vs inside drag; nested confirmations. |
| UI quality | WCAG reflow https://www.w3.org/WAI/WCAG22/Understanding/reflow.html: retain content/function at 320 CSS px, wrapping/vertical scrolling allowed. Derived readability, focus visibility, no clipping of essential actions; no unsupported universal timing limit. |

Sources actually accessed through web browsing above. Base UI 1.9.0 dialog docs accessed for intended
primitive focus/scroll behavior; implementation remains library-owned. No Figma access/parity claim.

Anatomy: consumer opener -> controlled root -> portal, full-viewport scrim/viewport -> popup -> named
title/short description, scroll content and consumer actions. Consumer owns open and form state;
Dialog requests only Escape/outside closure. Nested child owns independent open state. Keyboard,
pointer/touch, scroll, resize and theme/direction changes drive interactions.

Counterexamples: consumer may veto dismissal, intentionally change final focus, explicitly opt out
initial focus, use scroll=body, supply unbreakable content, deliberately constrain a custom container,
omit title when aria-label names dialog, and use expressive overshoot inside a valid spatial envelope.
These are scoped exceptions rather than blanket permissions for clipping/unreachable controls.

## Falsifiable invariant inventory (pre-test)

For all geometry checks tolerance is 0.5 CSS px (fractional layout rounding), except documented
integer width/gutter end geometry measured at rest allows 1 CSS px. Motion recordings need >=2
paired samples per relationship, no truncation, <=100ms maximum gap; callback cadence alone cannot
prove actual interpolation. Captured native frames must be viewed; inadequate evidence => UNVERIFIED.

| ID / category | Scenario and expected observation | Exceptions, source and method |
| --- | --- | --- |
| DLG-01 state | Non-updating controlled open=true consumer: Escape/backdrop emit exactly one request with native event and matching reason; popup remains open and focus stays modal. Consumer changes open => close. | Explicit public contract; action buttons update consumer directly, no onClose required. Real input + event log. |
| DLG-02 interaction | Keyboard opener -> open -> focus inside; repeated Tab/Shift+Tab do not reach background; Escape closes unless disabled/vetoed; restore opener after closure. | initialFocus=false/finalFocus=false or supplied refs intentionally override automatic behavior. APG + docs; real key input and activeElement log. |
| DLG-03 geometry | At 1000px width default basic popup rests <=560px and >=280px when content permits; fullWidth fills cap; at 320px all essential controls remain within viewport with documented 24px gutters where possible. maxWidth named/false respects available viewport. | Small viewport may clamp lower bound; fullScreen overrides cap. Public web dimensions, not independent Figma parity; actual bounding boxes + hit tests. |
| DLG-04 layout | Long content paper scrolling retains reachable title/actions and scrolls body, body mode permits viewport scroll; 320px/short viewport/larger text does not irretrievably hide cancel/confirm or ordinary prose. | Body-mode title/actions may scroll intentionally; unbreakable consumer content may require local horizontal scrolling. Contract + WCAG reflow; scroll/resize/boxes and screenshot. |
| DLG-05 visual | Light/dark surface, title, text, scrim and focus ring remain visually distinguishable; fullScreen end pose fills viewport without rounded basic corners. | Colors use theme roles; no pixel parity target. Docs/Android + derived usability; actually viewed screenshots and axe contrast. |
| DLG-06 motion | Basic popup entry/exit may scale/translate/overshoot while remaining in viewport when final surface has ample gutters; scrim must cover viewport for every mounted sampled frame. No generic monotonic/no-overshoot rule. | At extreme sizes only settled usability asserted until source gives precise envelope; initial empty frame before mount excluded, no discarded violating mounted samples. Derived layering/purpose + docs motion; arm shared recordMotion before input and analyzeSpatialConstraints actual rectangles; inspect native frames, normal and reduce. |
| DLG-07 state | keepMounted closed popup is hidden/inert and unavailable to Tab/axe; reopening preserves uncontrolled field value. Without keepMounted, remount may reset internal uncontrolled DOM. | Consumer-controlled values naturally survive separately. Explicit contract; enter text, close/reopen, focus/hit checks. |
| DLG-08 integration | Dialog inside overflow:hidden ordinary parent escapes to nearest unconstrained themed scope; nested child remains top modal, Escape closes child only, focus returns to child opener while parent remains open. | Custom clipping/transformed portal host documented as consumer choice. Public host/nesting contract + APG; constrained fixture and nested real inputs. |
| DLG-09 interaction | Inside click/drag-to-outside does not request backdrop dismissal; real backdrop click does; rapid close/reopen leaves one usable surface and no stuck scroll lock. | Pointer cancellation may abort action, but must not invent backdrop click. Public docs; physical pointer sequences and repeated cycles. |
| DLG-10 integration | Native form submit inside popup remains available, Enter submits once, background scroll remains locked until last modal closes, then restores scrollability. | Application-owned submit handling; non-submit buttons must not submit. Derived task integrity + docs; real form/log/wheel. |
| DLG-11 visual/state | Accessible dialog/alertdialog has meaningful supplied name/description and aria-modal=true; active popup is not inside aria-hidden/inert ancestry; hidden closed copy is excluded. | Rich content may omit description with explicit labels. APG and public docs; ARIA snapshot/axe/manual DOM. |
| DLG-12 integration/layout | RTL alignment/readability and theme inheritance persist through default portal; desktop, compact, portrait/landscape resize and Chromium/Firefox/WebKit expose same core open/close/focus semantics. | Browser-specific adaptation may differ visually with source justification. Public contract and derived cross-browser usability; actual engines, viewed RTL/dark/compact image. |

Seven categories covered: geometry DLG-03; layout DLG-04/12; motion DLG-06; visual DLG-05/11;
state DLG-01/07/11; interaction DLG-02/09/10; integration DLG-08/10/12.

## Planned matrix

1. Built Storybook basic + full-screen smoke, inspect images/console and keyboard.
2. Custom public-package consumer: controlled veto, disabled Escape, initial/final refs, keepMounted,
   nested dialogs/popover, native form and repeated open/close/drag cancellation.
3. Boundary exploration A: 320x480 then 320x220 ordinary long prose with paper/body, oversized text,
   fullScreen vs basic, responsive resize while open; check required controls and scrolling.
4. Boundary exploration B: ordinary overflow:hidden parent, custom theme/RTL, maxWidth false and
   named cap/custom CSS variable, nested overlay and root scrolling.
5. Chromium/Firefox/WebKit actual browsers normal/reduce; emulated touch; axe and manual semantics.
6. Motion before-action record, entry/exit/interruption with raw native rectangles and frames/video.
7. Production Next HTML/hydration if service supports Dialog route; RSC graph import inspection.

Unresolved: MD3 JS-only detailed source and pinned AndroidX fetch; full exact MD3 token conformance,
full Figma parity, physical touch, screen readers, real Safari/iOS and canonical Linux visual regression
are not presumed covered. Any unavailable/unexecuted checks explicitly UNVERIFIED.
