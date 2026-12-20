# Breadcrumbs button composition verification, 2026-12-06

The review covered [Breadcrumbs](../components/breadcrumbs.md) with text buttons and no underlines.
In this composition, Button renders an anchor when given `href` and a native `type="button"` action otherwise.
Button handles focus, disabled states, state layers, and ripple feedback through its client boundary.
Breadcrumbs remains a server-compatible layout with separators and generic children.
The design does not require a `BreadcrumbItem` API. See [Breadcrumbs slots and tokens](../slots/breadcrumbs.md).

## Discovery and retained evidence

Before the revised implementation and UI observations, the implementer and independent reviewer
recorded separate inventories under `test-results/ui-review/`. The directories were
`breadcrumbs-buttons-implementation-2026-12-06/` and `breadcrumbs-buttons-2026-12-06/`.
The new requirement and Button contract replaced the earlier expectations for plain links,
24 px height, and underlines. The earlier reports do not establish current visual behavior.

The first browser run passed 17 of 18 checks. The focused final navigation button extended
146.1875 px beyond the scrollport's right edge. Native CSS controls isolated the fix to 50% inline
scroll padding. The 6 px physical padding still reserved outline space. BC-006 then passed with the
original 0.5 px tolerance. The implementation review retained images, video, traces, and controls in
`scroll-before/` and `scroll-investigation.md`.

Passing a Next.js routing function directly as a client Button slot caused a serialization failure.
A private client routing adapter fixed the production fixture without a new client boundary for
Breadcrumbs or the native `href` example. The review recorded setup logs in `initial-setup/`.

## Executed checks

The review used Node 26.13.1 through asdf, Playwright 1.64.1, and Chromium 156.0.8078.4 on macOS arm64.
Local browser and server checks ran outside the restricted sandbox. Package checks used a temporary npm cache.

| Check                     | Status | Evidence                                                                                                                                                 |
| ------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Package build             | PASS   | `npm run build`; static md3e CSS, preserved directives/Node graph                                                                                        |
| Lint and formatting       | PASS   | `npm run lint:fix` followed by `npm run format`; `npm run format:check`                                                                                  |
| Public/consumer types     | PASS   | `npm run typecheck`, including NodeNext/Bundler with `skipLibCheck=false`                                                                                |
| Unit tests                | PASS   | `npm run test:unit`: 707 tests                                                                                                                           |
| Component browser suite   | PASS   | `npm run test:browser -- packages/react-md3e/src/components/breadcrumbs/tests/breadcrumbs.browser.spec.ts --workers=1`: 18 tests                         |
| Production HTTP/RSC       | PASS   | `npm run test:http`: 16 tests, including styled server/streamed Breadcrumbs                                                                              |
| Package artifacts         | PASS   | `npm run check:package`: 2781 files, tests excluded, CSS-free native Node/RSC root entry                                                                 |
| Consumer builds           | PASS   | `npm run build:fixture` and `npm run build:storybook`                                                                                                    |
| CSS loading/tree shaking  | PASS   | `npm run build:vite-fixture`; root/subpath each 33301 CSS bytes including Button/ThemeProvider, ripple once and unused Breadcrumbs CSS removed elsewhere |
| Class/token/docs contract | PASS   | `npm run check:customization` and `npm run check:ui-contract`: 79 components, 124 requirements and 8 tooling-policy tests                                |

The browser tests covered the following cases:

- Click, Space, Enter, and emulated touch produced the expected action counts without form submissions.
  Navigation with `href` worked by click, Enter, touch, and native middle-click in a new tab.
- Disabled links and buttons, default labels, and current-page semantics worked with streamed,
  deferred, and routed Button JSX.
- Recordings covered normal and reduced motion, light and dark themes, forced colors, RTL, wrapping
  at narrow widths with enlarged text, token and class overrides, and horizontal focus scrolling.
- Hit tests outside the visible 40 px controls confirmed 48 px touch areas. Each item reserved 48 px
  to keep the hit area inside the row. Wrapped labels could grow beyond Button's minimum height.

The implementer inspected hover, keyboard focus, pressed ripple, and scroll focus images. No tested
state showed an underline. Opacity, ripple, and pressed corners changed without moving the layout
except during expected scrolling or reflow. The change added no animation controller or runtime
stylesheet insertion. No baseline images were created, changed, or approved.

Independent QA passed seven of seven cases with no browser diagnostics or axe violations. The review
covered actions, navigation, disabled states, underlines, hit regions, wrapping, tokens, and focus
scrolling at 320 px and 390 px. The reviewer inspected hover, focus, press, normal and reduced motion,
disabled, narrow, RTL, dark, forced-color, and scrolling images. The local report at
`test-results/ui-review/breadcrumbs-buttons-2026-12-06/final-report.md` recorded no unresolved
defect in the tested scope.

## Limits

The review did not cover Firefox, WebKit, other operating systems, physical devices and touch,
screen readers, or other assistive technologies. Figma and pixel parity, 400% browser zoom,
mounted callback ref cleanup, arbitrary styles and content, transformed or modal parents, Linux
container comparisons, and remote CI remain UNVERIFIED. The full `npm run check`, cross-component
browser suite, and Webpack matrix also remain UNVERIFIED.

The review verified the framework root, RSC behavior, and passive Breadcrumbs Node subpath.
Direct execution of the whole interactive catalog under server conditions falls outside the
framework's client reference contract. No publication or deployment occurred.
