# Inventory amendments — preserve initial-inventory.md

2026-11-28T19:32Z, discovered after observation: first diagnostic `stable()` only checked that no
animation was currently running. It could return before Base UI removed starting-style and before
the transition was registered. Some endpoint snapshots were transparent/initial-transform states.
This is a recorder/readiness artifact, not permission to change endpoint geometry. DLG-03/04/05/12
rerun using existing shared `waitForOverlayEntry` (opacity 1 and no finite animation); original raw
results/images retained, corrected results in rerun/. Actual motion recording remains armed before
action and retains all initial/intermediate poses, never forced to endpoints.

2026-11-28T19:33Z, discovered after observation: immediate `activeElement` at Tab wrap can be an
ARIA-hidden focus guard while its rAF handoff is pending. Correct interpretation of DLG-02: an
implementation focus sentinel is not background UI; require return to popup after native queued
handoff while ensuring no background control is activated. 150ms discriminating control and
eventual focus assertions confirm all 14 Tab/Shift+Tab steps in each engine/preferences. Original
false immediate failures retained. This does not exempt persistent BODY focus after veto: it
remains outside after 200ms in all engines/preferences, so DLG-01/02 remains FAIL for that scenario.

2026-11-28T19:34Z, discovered after observation: WebKit intentionally renders Base UI focus guards
as `role=button` without aria-hidden for VoiceOver's virtual-cursor trapping. New DLG-13 accessibility
invariant: any command exposed in the accessibility tree must have a programmatically determinable
name (WCAG 2.2 SC 4.1.2 https://www.w3.org/WAI/WCAG22/Understanding/name-role-value.html, independently
browsed 2026-11-28), or be demonstrably outside the user interface rather than an anonymous command.
Source rationale explains mechanism but does not resolve unnamed buttons in native ARIA snapshot
and unfiltered axe `aria-command-name`. Two guards recur in settled normal/reduced WebKit.
Actual VoiceOver announcement/interoperability remains UNVERIFIED; retain this as investigation
because upstream intentionally uses this mechanism to preserve focus trapping. No rules disabled.

2026-11-28T19:34Z: parent relayed Button reviewer's focus-restoration anomaly (active close control
after dialog hidden). This is new exposure after independent DLG-02 derivation and initial checks.
Test pointer/keyboard closure with correctly settled entry and closed state in all engines; keep
this observation separate from backdrop-veto behavior. No premature defect claim.

2026-11-28T19:35Z, discovered after observation: diagnostic large=true used non-existent `*-font-size`
variables, so early larger-text check did not enlarge actual content. Fixture now uses public CSS
token names `*-size` and matching doubled `*-line-height` for headline/body/label. Re-test DLG-04
at 320x480 and 320x220, paper/body/fullScreen with real computed font-size evidence and hit tests.
Original checks do not establish larger-text PASS. No product CSS/animation behavior is changed.

2026-11-28T19:37Z, discovered after observation: Vite's shared diagnostic server cached the first
transform of ignored-directory harness.tsx and served it unchanged despite on-disk edits. DOM inline
style/computed variable inspection proved the stale fixture. Corrected fixture copied to a NEW
module filename harness-v2.tsx and loaded through large-harness.html; actual computed title 48px,
body/label 28px verified before judging results. extra-results.json still has default-size results;
only extra-v2/extra-results.json establishes enlarged-text observations. This is a diagnostic
infrastructure limitation, not a product ThemeProvider bug.

2026-11-28T19:40Z: genuinely enlarged paper-mode popup at 320x220 has popup.scrollTop=163 from initial
field focus; title extends to y=-139, dismissive button spans y=199..239 below a popup ending at 196.
Real wheel up/down does not move popup/viewport (overflow hidden). Keyboard Tab can scroll the hidden
popup and recover Cancel, while further obscuring title; do not claim all input methods are trapped.
DLG-04 fails readability/pointer access with this condition. Same geometry in Chromium/Firefox/WebKit.

The relayed Button close-focus anomaly was not reproduced after settled entry: all 24 combinations
(3 engines x keepMounted false/true x pointer Cancel/keyboard Cancel/Escape/backdrop) restore opener
immediately and after 200ms. Production Next basic close also restores opener in all engines.
This source-independent control does not disprove conditions unique to the Button reviewer's fixture;
retain their scenario as separate UNVERIFIED until they isolate it.


## Official-source closure / post-discovery exposure — 2026-11-28T23:28:08.792Z

Parent's bounded followup exposed successful exact MD3 browser access and independent DCT optional-ARIA
controls. source-closure-plan.json mechanically records exposure at2026-11-28T23:26:15.336Z, before any
new library-component observation. Initial inventory and every historical result remain unchanged.

Actual Chromium156.0.8078.4 rendered exact Dialog specs/guidelines/accessibility articles with HTTP200
and complete article headings/tables, at23:26:19.462Z/23:26:22.364Z/23:26:26.145Z. Direct HTTPS retrieved
pinned DialogTokens v0_210, ScrimTokens v0_117 and AlertDialog.kt at revision
89d9aa6a5b9fc6e4847002be42f3c6891b091c9e, all HTTP200. Earlier text-tool shell/cache miss is a historical
tool limit, NOT current source unavailability. Sanitized source-access-control.json records exact
URLs, readiness/status/times/revision/hashes and short paraphrased facts; whole downloads remain
local-only under source-local/. Some guideline media requests failed/aborted; all text sections and
measurement tables loaded. No unviewed image/video parity or Figma claim.

Reconciliation: nominal280–560dp width/28dp shape and token roles corroborate DLG-03/05. Guidance
retains active modal focus and usable pinned title/actions during internal scrolling, corroborating
DLG-F01/02. The200% accessibility headline allowance is up to4lines on Android; original enlarged
fixture has3lines, so no post-hoc overlong-title exemption applies. Full-screen width/large-screen
usage language needs platform/adaptation interpretation; no new universal cap rule was imposed.
No accepted invariant, tolerance or expected outcome changed, so **no new product UI rerun** or
full-matrix repetition was needed. Finding count/confidences stay4:2confirmed UI,1documentation,
1upstream investigation. WebKit guard remains UNVERIFIED without actual VoiceOver.

Optional description lead: independent DCT controls already reproduce omitted=>paragraph ID,
undefined=>no attribute, explicit string=>caller ID. Explicit native string override is legitimate.
Public Dialog/APG/MD3 guidance permits optional description and does not prescribe undefined-key
precedence. Installed BaseUI merging explains mechanism but cannot define the library contract.
This stays an open policy/documentation hypothesis, **not a confirmed DCT/description defect**;
no duplicate UI repetition or new Issue recommended absent an agreed policy. Functional checklist
now UNVERIFIED for that newly exposed policy question while old scoped functional checks stay PASS.
Integration retains existing FAIL plus this additional UNVERIFIED limit.
