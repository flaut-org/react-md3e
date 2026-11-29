# DatePicker independent QA report (completed audit)

Original requirements: comprehensive component QA/backlog only; own DatePicker public API and composition. Worktree HEAD7d51532e4ab8785c9ccca063079a47de7272f435; reviewer/root/qa_date_picker. Initial immutable inventory: [initial-inventory.md](initial-inventory.md), saved2026-11-29T22:13:22.578Z. Mechanical first observation is in discovery-timing.json. No implementation/tests/outcomes were reviewed before inventory; limited design-document support claims are disclosed there.

## Inventory amendments (preserve v1)

Recorded mechanically at 2026-11-29T22:23:59.259Z, after observation unless noted otherwise:

- A1 DPK-07: target correctness is the effective same-owner hit domain, not only button BCR. The initial BCR-based footer test failed at40px. Button source and actual elementFromPoint scan show48.5px effective target; a real click3px above visual OK accepts. This corrects an inadequate measurement method without changing the official48px criterion. Raw failure retained in audit-v2.json/control-targets.json, corrected evidence followup-v1.json.
- A2 DPK-04: focus restoration endpoint is native exit completion/detachment, not a350ms sleep. Initial failures recorded an exiting panel still mounted and action focused. Settled pointer/keyboard trails with100ms key spacing and detached exit show all15 steps inside and opener restored. Immediate unspaced Tab sequence sampled guard/body before redirection; guard focus is a real transient but not an established settled focus escape. Original failure retained. Rapid sequence behavior remains an explicit limitation, not blanket PASS.
- A3 DPK-10: axe html-has-lang failure came from own diagnostic document, not DatePicker. New immutable HTML withlang=en yielded zero axe violations; original violation retained. No product or rule modification.
- A4 DPK-02: external-update button was physically covered by docked calendar in initial audit-v1; this is a fixture mistake. Immutable harness-v2 schedules an ordinary consumer state update before opening. It fired while the picker remained open, set03/10 baseline and cancellation retained03/10. No component criterion change.
- A5 DPK-08: first modal entry recordings have63.8/60.3ms rAF gaps against unchanged50ms contract; no geometry violations but sampling inadequate. Reduced rapid recorder also incorrectly supplied waitForFunction timeout asits argument, waited30s/truncated. Original recordings/videos retained. One clean real-clock, screenshot-free run with readiness delay and correct reduced no-animation branch is planned; threshold remains50ms. Motion cannot pass solely from callback cadence; inspect actual native frames/intermediate poses.
- A6 DPK-09/11: post-discovery parent supplied a dynamic-container lead. Public DatePicker.container accepts a callback (DialogContainer), local docs promise existing Dialog/Popover container contract. New DPK-11 derived integration invariant: when a stable callback initially returnsnull, then a valid host commits before opening, panel should mount in that host with its CSS scope; preexisting nonnull host is control; first/reopen must agree. Allowed null host fallback while callback stillnull. Precondition and expected host ancestry/color are directly observable. followup-v1 early host was after the picker in commit order and also initially unavailable; its empty-host wait erroneously requiredvisibility. Corrected immutable harness-v3 mounts control host before picker and waitsattached for late host. followup-v2 preexisting succeeds; late host fails first/reopen. Initial raw diagnostics retained (early control screenshot path was reused by corrected run; initial screenshot is not claimed as retained original evidence). DPK-11 source/rationale is independent public container semantics; confirm again in bounded final discriminating check.
- A7 DPK-05/06/07: observed compact viewport320x700 squeezes calendar to272px and day targets35.42px; this violates existing no-squash/full360px and official48px criteria, no new threshold. Effective same-owner hit scans corroborate reduced targets; actual touch selection remains possible. Width sweeps359/360/376 preserve the issue. Additional single cross-engine control at320 will bound attribution. Source inspection shows modal fit query considersheight only; no source behavior is used ascorrectness oracle.
- A8 reference access: pinned AndroidX DatePickerModalTokens v0_210 revision562af10d597c12bedfed92fa489ccaea56309999 actually fetched HTTPS200 before inventory creation, inspected afterward. Container360, header120, day visual40 roles align with local public contract. This closes source-access uncertainty without granting pixel/Figma parity. UTC access was2026-11-29; Kyiv localdate2026-11-30. HTML reset algorithm exact source loaded and consulted; full external bodies are local-only in source-local.

Post-discovery exposure: parent supplied shared DateField cancellation/hidden/error palette leads and shared portal lifecycle lead; only reset/container were reproduced for this accepted DatePicker API. Untested leads are not findings. Official mask guidance conflict routed DateField owner; DatePicker uses documented web adaptation but official equivalence is not claimed.

## Execution and invariant results

Completed mechanically 2026-11-29T22:30:23.820Z. First library UI check 2026-11-29T22:14:48.319Z, after inventory 2026-11-29T22:13:22.578Z. InventorySHA256 fca8c68fa3892abd985040273d3b3422954ca39588c141451bd2b16d14a39062. No product/test/criteria/baseline changes; parent untracked files untouched. Actual engines: Chromium156.0.8078.4, Firefox157.0, WebKit27.2; macOS27arm64/Node26.13.1 viaasdf. Firefox uses documented isolatedCFFIXED_USER_HOME; no genuineiOS/physical keyboard claim. Services6106/6206/3100 provided by parent, not rebuilt/restarted.

Commands: read-sources.mjs; save-inventory.mjs; first-look.mjs; audit-v1.mjs (aborted external button fixture timeout after17 narrow PASS checks); prepare-v2.mjs/audit-v2.mjs; motion-v1.mjs; followup-v1.mjs (empty host visibility wait fixture timeout); prepare-followup-v2.mjs/followup-v2.mjs; record-amendments.mjs; prepare-motion-clean.mjs/motion-clean.mjs; final-checks.mjs; make-contact-sheets.mjs. All own commands completed and browsers closed. Failed directffmpeg1011 extraction (noVP9 decoder) and Python contact assembly (PIL unavailable) are diagnostic tooling failures; ffmpeg1013 decoder + browsercanvas assembly succeeded. A one-off summary command calledstartsWith on a missing scenario label; corrected report generation uses typed scenario checks; not a component failure.

| ID / inventory | Status | Observed scope and evidence / adequacy |
|---|---|---|
| DPK-01/v1 | PASS | Modal draft vs saved FormData, valid accept once, Cancel/Escape/outside restore; docked default immediate and explicit confirmation; invalid text/mode switch preserves invalid raw input and disablesOK; required clear invalid. audit-v1.json. ISO representation only. |
| DPK-02/v1 | PASS | Echo/frozen controlled draft ownership, cancellation restoration; scheduled external update while stillopen replaces baseline and closes without old rollback; direct open prop has no synthetic callback. audit-v1/v2.json. |
| DPK-03/v1 | FAIL | Ordinary native reset correct/no synthetic callbacks; prevented trusted reset silently restoresdefault while bare retainsedit in all3 engines(F01). Disabledfieldset FormData excludespicker/bare, readonly navigation preserves date, explicitdisabled blocks opener. Firstlegend exception not exercised. |
| DPK-04/v1+A2 | UNVERIFIED | Fresh pointer andAlt+Down entry focus currentday; Space/arrow/Enter docked selection;100ms15step Tab/ShiftTab trails allcontained and detached exit restores opener. Original unspaced burst transientbody/guard states remain unconfirmed; premature350ms return test retained and corrected. followup-v1.json. |
| DPK-05/v1 | FAIL | Roomy docked360×416, transformed overflowhidden portal escapes and day hit/select works; nested top-first dismissal PASS. Compact modal shrinks fullcalendar(F02). audit-v2.json/followup-v2.json. |
| DPK-06/v1 | FAIL | Narrow/short/boundary actualviewport gates and resize complete; shortinput fallback andcalendar recovery PASS. Width fit misses320–376px despite controls remaining reachable(F02). |
| DPK-07/v1+A1 | FAIL | Corrected axe0; viewed light/dark/uk/Arabic anatomy and focus, effective action targets48.5 with real above-BCR activation. Compact day targets~35px and circles overlap(F02). Exactimage/Figma parity andmanual numerical contrast sweep not claimed. |
| DPK-08/v1+A5 | UNVERIFIED | Actualpaired rects zero spatialviolations;15 normal intermediate poses and nativeframes viewed. Entry cadence inadequate original63.8/60.3ms, clean71.3/69.3ms>50. No threshold weakened. Mode/exit/rapid narrower recordings nontruncated/cadence adequate. |
| DPK-09/v1 | FAIL | Nested Dialog/docked escape and actual Arabic ArrowRightFeb28→Feb27 and ISOaccept exercised; dark/forest scopes work. Supported late custom host loses scope(F03). |
| DPK-10/v1 | PASS | BuiltStorybook and public-package CSS autoimport work; productionNext server field, noJS styledfield, hydratedselection/no consoleerrors, actualRSC response and streaming field verified. Narrow actualframework boundary claim. |
| DPK-11/A6 | FAIL | Nonnull-before-mount host control dark/inside; host committedafter mount beforeopening light/outside onfirst+reopen; bounded independent rerun same(F03). |

### Motion/spatial evidence

Predeclared rules remainpanel→viewport andheader/calendar/actions→panel containment; empty fieldlabelx/y fixed,0.5px numerical tolerance,3 paired samples/rule,50ms maxgap; expressive overshoot allowedinside safeviewport. No backdrop full-edge coverage contract is imposed on a floatingpicker. No computed-transform-only/endpoints oracle.

| Clean native run | Paired panel/header/calendar/actions coverage | Maxgapms | Truncated | Violations | Decision |
|---|---|---|---|---|---|
| Normal entry | 57/57/57/57; label61 | 71.3 | false | 0 | UNVERIFIED entry cadence;15 intermediateposes |
| Reduced entry | 57/57/57/57; label61 | 69.3 | false | 0 | UNVERIFIED entry cadence; nointerpolation requirement |
| Normal inputmode | 47/47/actions47 | 17.7 | false | 0 | PASS sampledgeometry |
| Reduced inputmode | 47/47/actions47 | 17.3 | false | 0 | PASS sampledgeometry |
| Normal exit | 33/33/33/33; label41 | 25.4 | false | 0 | PASS sampledgeometry, native exitframe review limited to listed seeks |
| Reduced exit | 3/3/3/3; label40 | 18.2 | false | 0 | PASS sampledgeometry; disappearing poses allowed |
| Normal rapid | 34/34/34/34; label69 | 26.4 | false | 0 | PASS sampledgeometry; native entry confirmedrunning before interruption |
| Reduced rapid | 33/33/33/33; label69 | 24.8 | false | 0 | PASS sampledgeometry/outcome; noanimation requirement |

Raw records under motion-clean/ and original root motion records retained. Native recordings areVP9/25fps; decodedframes/index.json records seeks. Viewed native-normal-contact/native-reduced-contact/native-mode-exit-contact and fullnormal0.64 frame. Normal0.64/0.72/0.88 visibly interpolate and remaincontained; reduced appearance is settled quickly. Nativevideo is not sub-frame proof and doesnot excuse global entrycadencefailure. No confirmedmotion defect or timingprofile guarantee inferred. No clockfixture was used; both runs realclock. Original reducedrapid truncated because recorderoptions were wrong, corrected noanimationbranch preservesraw attempt.

## Anomalies and investigation beyond assertions

| Anomaly / IDs | Observation, competing explanations and discriminating result | Disposition / claims |
|---|---|---|
| A-reset / DPK-03 | Preventedreset stillchanges canonical/model/UI while barekeepsedit. Could be consumercontrolled, invaliddraft or nativealgorithm. Isolated uncontrolledform, validrealinput, three preventionphases, trusted/finalprevented logs and all3 engines discriminate. Ordinaryreset control passes. | Confirmed F01; FAIL. |
| A-compact / DPK-05/06/07 | Calendar visuallydensifies; could be pseudo-hit enlargement/viewport-metaartifact or legitimate full-screen geometry. Actualmeta/innerWidth gates, same-owner hit scans, widthcontrols andall3 engines corroborate272px calendar/35px targets, selected/todayoverlap. | Confirmed F02; FAIL, noWCAG24px claim. |
| A-container / DPK-09/11 | Latecallbackhostwronglight theme; could bewrongsourceorder or nullref. Originalsamecommit control inadequate; corrected precedinghostworks andattachedlatehostexistsbeforeopen, stillwrongfirst/reopen; repeated boundedcheck. | Confirmed F03; FAIL. Originalraw fixturefailure retained; imagepath reused accidentally, initialimage not claimed retained. |
| A-footer / DPK-07 |40px visualBCR lookedundersized. Could be expanded hitdomain; sourcepseudo plus same-owner scan48.5px and realclick3px abovevisualOK proveeffective target. | Intendedsource-supported expandedhitarea. OriginalBCR FAIL is invalidoracle, closed by corrected evidence; nofinding. |
| A-focus / DPK-04 |350ms escape snapshot showedfocusedaction/exitingpanel; actualexit stillrunning. Detachedendpoint return correct. Instantaneousunspaced tabs sampledguard/body;100ms trail stayscontained. | Endpointfailure fixtureoracle corrected; unspacedburst attribution remainsUNVERIFIED (no confirmeduserdefect). Follow-up: isolate nativeguard redirection at OSrepeat cadence. |
| A-axe / DPK-10 |html-has-lang failure camefromownHTML; app names/grid unaffected. Immutablelang=enHTML retainsallaxe rules,0violations. | Recorderfixture closed; correctedcomponentaxe narrowPASS. |
| A-external / DPK-02 |Outsidebuttonwasunderpopup; cannotrepresent externalmid-sessionupdate. Timedordinaryconsumerstate firedwhileopen andbaselineupdatedcorrectly. | Fixtureclosed, originaltimeoutretained; correctedPASS. |
| A-cadence / DPK-08 |Entrymaxgap exceeds50ms evenwith realclock cleanrun; poses andnativeframes exist. Competingmountwork/hostload vsunobservedinterpolation. No geometryviolations, cadence stillinadequate. | Unconfirmed recordingcoverage, UNVERIFIED entrymotion; no inventedperformance defect. |
| A-spec-mask / sourceconflict | Officialaccessibility guidance avoidsinputmasks whilelocalwebcontract explicitlyadaptssectionmasking. This wasfoundbeforesavinginventory, notaftergreen tests. | Documentedadaptation/sourceconflict routedDateFieldowner forconsolidatedproposal; notanextraDatePickerregressionclaim. |

Observed outside assertions: screenshots/headline/layout, visible/hidden/FormData alignment, callbackcounts/source/reasons, nativefocus logs, hitdomains, themeancestry, console, viewportmeta andnativeframes examined. No other unexplained geometry/state/console deviations identifiedwithin executedscope.

## Component checklist

| Category | Status | Evidence / limits |
|---|---|---|
| Functional correctness | FAIL | DPK-01/02 core lifecycle/ownership PASS; DPK-03 cancelled reset FAIL (F01). audit-v1/v2.json, cross-browser-v2.json. |
| Behavioral correctness | FAIL | Draft cancel/accept/invalid modes and settled focus PASS; prevented reset silently reverts date (F01), late container first/reopen wrong scope (F03). |
| Visual correctness | FAIL | Viewed anatomy/theme/RTL/native frames; compact calendar compresses and circles overlap (F02); exact Figma/image-spec parity UNVERIFIED. |
| Motion correctness | UNVERIFIED | DPK-08: actual15 normal intermediate poses; zero sampled violations. Entry max gaps71.3/69.3ms exceed unchanged50ms; native frames viewed, no sub-frame certainty. Mode/exit/rapid narrower recordings adequate. |
| Layout stability | FAIL | DPK-05/06 compact full-calendar width FAIL(F02). Roomy motion sampled spatial bounds hold; entry sampling has limits. |
| Accessibility | FAIL | Corrected-document axe0; names/grid one tab stop/modes tested; compact target size violates MD3/local48px contract(F02). AT/physical-device checks UNVERIFIED. |
| Keyboard interaction | UNVERIFIED | Fresh pointer/keyboard entry, Alt+Down, Space, arrows, Escape,100ms Tab/Shift+Tab trails and detached exit return PASS. Unspaced original Tab burst transient guard/body observation not fully attributed. |
| Touch interaction | FAIL | Actual emulated taps/input/calendar accept succeeded; compact touch targets FAIL(F02). Physical devices/keyboards UNVERIFIED. |
| Responsive behavior | FAIL | 320×640/700,359/360/376×700,600×480/700,900×360,1280×900 and open resize tested. Width fit FAIL(F02); short input fallback/recovery PASS. |
| Integration | FAIL | Native cancelled reset F01 and late custom container F03. Hidden transformed ancestor/outer Dialog/portal hit testing and top-first dismissal narrow PASS. |
| Theme compatibility | FAIL | Material light/dark, expressive Arabic RTL and forest standard tested. Late host loses requested theme F03. Forced colors and exhaustive override combinations UNVERIFIED. |
| RTL | PASS | Arabic inherited RTL screenshot viewed; ArrowRight fromFeb28 focusesFeb27, Enter+OK storesISO2024-02-27 (final-checks.json). Narrow tested scope. |
| SSR and hydration | PASS | Production Next/date-pickers HTML has Server picker/date; JS-disabled field02/29/2024/font16/no overlay; real hydrated selection and console clean. |
| RSC compatibility | PASS | Actual server-authored Next route imports public client DatePicker; HTTP200text/x-component contains client reference; streamed DatePicker field02/29/2024. Interactive client boundary only; no server-purity claim. |
| Browser compatibility | FAIL | Chromium156.0.8078.4, Firefox157.0, WebKit27.2 core select/accept and compact checks executed; cancelled reset + compact compression corroborated all3. macOS emulation only. |

## Actually viewed images

- test-results/ui-review/2026-11-28/date-picker/storybook-modal.png
- test-results/ui-review/2026-11-28/date-picker/harness-modal.png
- test-results/ui-review/2026-11-28/date-picker/cancelled-reset-after.png
- test-results/ui-review/2026-11-28/date-picker/dark-rtl.png
- test-results/ui-review/2026-11-28/date-picker/short.png
- test-results/ui-review/2026-11-28/date-picker/compact.png
- test-results/ui-review/2026-11-28/date-picker/long-uk.png
- test-results/ui-review/2026-11-28/date-picker/compact-320-targets.png
- test-results/ui-review/2026-11-28/date-picker/container-early.png
- test-results/ui-review/2026-11-28/date-picker/container-late.png
- test-results/ui-review/2026-11-28/date-picker/native-normal-contact.png
- test-results/ui-review/2026-11-28/date-picker/native-reduced-contact.png
- test-results/ui-review/2026-11-28/date-picker/native-mode-exit-contact.png
- test-results/ui-review/2026-11-28/date-picker/integration-contact.png
- test-results/ui-review/2026-11-28/date-picker/cross-compact-contact.png
- test-results/ui-review/2026-11-28/date-picker/native-frames/normal-0.64.png

Contact sheets are labelled unaltered-frame/image compositions (only thumbnail scaling); native sourceframes retained. Individualtiles notdirectlyopened are not separately claimed asdirectvisioncalls. Official sourceimages/Figma notcomparedpixel-for-pixel.

## Accessible references

- https://m3.material.io/components/date-pickers/overview
- https://m3.material.io/components/date-pickers/guidelines
- https://m3.material.io/components/date-pickers/specs
- https://m3.material.io/components/date-pickers/accessibility
- https://developer.android.com/develop/ui/compose/components/datepickers
- https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/examples/datepicker-dialog/
- https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form
- https://raw.githubusercontent.com/androidx/androidx/562af10d597c12bedfed92fa489ccaea56309999/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DatePickerModalTokens.kt (v0_210)

Exactpage access/HTTP200/title/headings/timestamps in source-access-control.json; officialMD3 JavaScript body actuallyloadedinChromium for each exactcomponentpage. NoFigma access/parity claimed. Localtypes/docs at originalHEAD read; pinnedAndroidX source retrieveddirectly ratherthan treating text-browsermiss asunavailability. Wholesale externaldownloads staylocalOnlyDoNotPublish/source-local. Publicmetadata containsheadings/accessonly, nofullsourcebodies.

## Findings and handoff

Overall FAIL. Threeconfirmedmedium/P2findings in findings.json: DPK-F01cancelledreset, DPK-F02compactcalendarcompression, DPK-F03latecustomportalhost. Parent shoulddeduplicate F01withsharedDateEntryissue andF03withsharedportalcontainerissue using independentlyconfirmedDatePickerpath. F02is aDatePickerpresentation fitfinding, not acompleteCalendar re-audit. Noissuesposted/assetsuploadedbythisagent.

Existingtest audit: inspectedcolocatedbrowser/quality/regression/touch/visualtitles andrelevant assertions afterdiscovery. Normaldraft/accept/cancel, shortheightfallback, nestedvisibility andaxe arecovered. Missingoracles: cancelledtrustedreset; callbackhostavailabilityafterclosedmount; actualcalendarwidth/dayhitdomains in320×700 (containment/successfultap alonepassescompressedcalendar). Addthose regressionswithrequirementIDs. Native motion needs recordercadence/nativepose adequacy, not merely token/duration; keep normal/reduced and interruption distinctions. Tests were notmodified/run asoracles; independentdiagnostics supply observations.

No baselinecandidatescreated; humanimage/diffbaseline review/signoff UNVERIFIED, noagentapprovalsubmitted. Fixidentity/post-fixQA NOT APPLICABLE tothisaudit-onlytask; fixes andindependentre-verification remainrequired beforeclean signoff. Remaininglimits arelisted in summary.json, includingphysicalmobile/AT/forcedcolors/exhaustiveattribute/defaultTemporalcallbackchecks andentrymotioncadence. Sharedservicesleftuntouched; allownbrowsercontexts/commandsclosed.
