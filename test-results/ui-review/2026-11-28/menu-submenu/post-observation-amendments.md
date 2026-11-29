# MS-v2 amendments saved 2026-11-29T20:25:59.986Z

Initial MS-v1 remains immutable. After observation: MS-01 keyboard opening on macOS omits aria-expanded, while pointer hover reports true. Pinned upstream Base UI v1.9.0 source documents a VoiceOver announcement workaround (https://github.com/mui/base-ui/blob/v1.9.0/packages/react/src/menu/submenu-trigger/MenuSubmenuTrigger.tsx). This is a specific intended compatibility behavior, not a blanket semantic PASS. Preserve initial assertion failure; verify roles/name/haspopup, pointer expanded, keyboard first-command focus and axe independently; actual VoiceOver effect remains UNVERIFIED. No generic exception on other platforms inferred.

MS-04 initial preventOpen keyboard oracle was invalid where delivered event was already defaultPrevented; public contract promises newly preventing. Preserve failed attempt and record initial flag. A separate pointer hover request arrives unprevented then repeats prevented and opens despite cancellation: retain anomaly, add event-identity control before disposition.

MS-11 late empty host wait incorrectly required visual dimensions. The host is an empty valid container, so wait for attachment and actual ref identity; retain original timeout as fixture failure. No product claim from it. Disabled touch locator likewise refuses aria-disabled; rerun actual coordinate touch to test inertness.

MS-02 Shift+Tab from child closes only child and leaves root/trigger focused in all three engines; unchanged APG/library web exit contract. This is a credible violation; reproduce in built Storybook and capture per-step focus/visibility before confirming.

MS-06 rapid reopen sent ArrowRight while exit focus was still on child; retain result, rerun target-specific real key and pointer control, inspect focus timing rather than assume reopening occurred.
