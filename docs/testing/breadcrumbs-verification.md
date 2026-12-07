# Breadcrumbs button composition verification

The latest user requirement is actual button behavior and appearance without underlines, with
navigation when href is supplied. Breadcrumbs composes the existing library Button text variant:
href produces native anchor navigation; no href produces a native type=button action. Button owns
Base UI, disabled/focus semantics, state layers, ripple and its legitimate interaction client
boundary. Breadcrumbs itself remains a native/RSC layout and separator wrapper, with generic
children and no new BreadcrumbItem API. See [usage](../components/breadcrumbs.md) and
[slot/token ownership](../slots/breadcrumbs.md).

## Discovery and retained evidence

The implementation and independent reviewer recorded new inventories before revised implementation
or UI observations in test-results/ui-review/breadcrumbs-buttons-implementation-2026-12-06/ and
breadcrumbs-buttons-2026-12-06/. The explicit new requirement and existing Button contract supersede
plain-link/24px/underline expectations. Earlier inventories and reports remain preserved; they are
not treated as current visual evidence.

The first button browser run passed 17/18 checks. Its short focused final navigation button remained
partly outside the scrollport (right clearance −146.1875px). Native CSS controls isolated 50% inline
scroll padding as the correction; physical 6px padding still reserves outline space. BC-006 passed
unchanged afterwards, including the original 0.5px numerical tolerance. Failure images/video/trace
and controls are retained in the implementation review's scroll-before/ and scroll-investigation.md.

A production fixture initially passed Next's routing function directly as a client Button slot.
Its serialization failure was corrected using a private client routing adapter; native href Button
composition and the Breadcrumbs root need no new client boundary. Setup logs remain in initial-setup/.

## Current executed checks

Environment: asdf Node 26.13.1, Playwright 1.64.1, Chromium 156.0.8078.4, macOS arm64. Local browser/
server commands run outside the restricted sandbox; package validation uses a temporary npm cache.

| Check                     | Status | Evidence                                                                                                                                               |
| ------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Package build             | PASS   | npm run build; static md3e CSS, preserved directives/Node graph                                                                                        |
| Lint and formatting       | PASS   | npm run lint:fix followed by npm run format; npm run format:check                                                                                      |
| Public/consumer types     | PASS   | npm run typecheck, including NodeNext/Bundler with skipLibCheck=false                                                                                  |
| Unit tests                | PASS   | npm run test:unit: 707 tests                                                                                                                           |
| Component browser suite   | PASS   | npm run test:browser -- packages/react-md3e/src/components/breadcrumbs/tests/breadcrumbs.browser.spec.ts --workers=1: 18 tests                         |
| Production HTTP/RSC       | PASS   | npm run test:http: 16 tests, including styled server/streamed Breadcrumbs                                                                              |
| Package artifacts         | PASS   | npm run check:package: 2781 files, tests excluded, CSS-free native Node/RSC root entry                                                                 |
| Consumer builds           | PASS   | npm run build:fixture and npm run build:storybook                                                                                                      |
| CSS loading/tree shaking  | PASS   | npm run build:vite-fixture; root/subpath each 33301 CSS bytes including Button/ThemeProvider, ripple once and unused Breadcrumbs CSS removed elsewhere |
| Class/token/docs contract | PASS   | npm run check:customization and npm run check:ui-contract: 79 components, 124 requirements and 8 tooling-policy tests                                  |

Browser cases include actual no-href native buttons with click/Space/Enter/emulated-touch action
counts and no form submissions; href navigation by click/Enter/touch/native middle-click new tab;
disabled action/link controls; default labels/current-page semantics; streamed/deferred/routing
Button JSX; normal/reduced spatial recordings; light/dark/forced colors; RTL; narrow enlarged
wrapping; Button token/class overrides; and native horizontal focus reveal. Visual controls are
40px high by default with 48px expanded touch areas, verified through out-of-rect hit tests. The
48px item reservation keeps those hit areas within rows. Long wrapped labels may grow beyond the
minimum while inheriting Button's resolved size/height as their minimum.

The implementation session actually viewed final hover, keyboard-focus, pressed/ripple and
scroll-focus images. Controls have no underlines in any tested state. Button's own opacity,
ripple and pressed-corner effects are permitted; actual layout remains stable when no native
scroll/reflow is required. No new animation controller or runtime CSS-rule insertion was introduced.
No visual baselines were created, changed or approved.

Independent final QA passed 7/7 focused cases, with empty collected diagnostics and zero axe
violations. It verified action/navigation/disabled branches, no underlines through all states,
expanded hit regions, wrapped labels, Button tokens and the corrected 320/390px focus reveal.
The reviewer actually viewed final hover/focus/press, normal/reduced, disabled, narrow, RTL,
dark/forced-color and scrolling images. Its report/checklist is retained in
`test-results/ui-review/breadcrumbs-buttons-2026-12-06/final-report.md`; no unresolved observed
defect remains in the exercised scope.

## Limits

UNVERIFIED: Firefox/WebKit/other operating systems and physical devices; physical touch/AT/screen
readers; Figma/pixel parity; actual 400% browser zoom; mounted callback-ref cleanup; every arbitrary
style/content/transformed/modal-parent combination; Linux/container visual comparisons and remote
CI. The complete npm run check, all-component browser suite and Webpack matrix were not run for
this scoped change and remain UNVERIFIED. The actual framework root/RSC and passive Breadcrumbs
Node subpath are verified; raw server-condition execution of the entire interactive root catalog
is outside its existing client-reference handling contract. No publication or deployment occurred.
