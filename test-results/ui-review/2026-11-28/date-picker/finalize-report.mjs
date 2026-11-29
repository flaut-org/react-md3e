import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const root=new URL('./',import.meta.url);
const prefix='test-results/ui-review/2026-11-28/date-picker/';
const timing=JSON.parse(await readFile(new URL('discovery-timing.json',root),'utf8'));
const inventory=await readFile(new URL('initial-inventory.md',root),'utf8');
const completedAt=new Date().toISOString();
const head='7d51532e4ab8785c9ccca063079a47de7272f435';
const doc=`https://github.com/flaut-org/react-md3e/blob/${head}/docs/components/date-pickers.md`;
const env={os:'macOS 27 arm64',chromium:'156.0.8078.4',firefox:'157.0',webkit:'27.2',node:'26.13.1',packageHead:head,consumer:'built public @flaut-travel/react-md3e via isolated Vite; built Storybook; production Next'};
const findings=[
  {
    id:'DPK-F01',component:'DatePicker',title:'DatePicker resets its date even when the native form reset is cancelled',category:'bug',severity:'medium',priority:'P2',confidence:'confirmed',
    description:'An uncontrolled named DatePicker discards the edited date when the consumer prevents a trusted native reset. The visible date, hidden ISO value and FormData revert to defaultValue while an equivalent bare text input keeps the edited value. Reproduced with React onReset, native bubble and native capture prevention in Chromium; native cancellation corroborated in Firefox and WebKit. Ordinary reset works and no synthetic change/accept callbacks fire.',
    steps:['Render an uncontrolled DatePicker name="departure" defaultValue="2024-02-28" and an equivalent bare text input in a form.','Prevent the form reset with onReset(event => event.preventDefault()) or a native cancelable reset listener.','Edit both dates to 03/10/2024 using actual input.','Click the native reset button; inspect final defaultPrevented, UI and FormData.'],
    expected:'The trusted reset ends defaultPrevented=true; both controls retain edited values and the picker retains departure=2024-03-10. Controlled ownership is separate.',
    actual:'Final defaultPrevented=true and bare input remains03/10/2024, but DatePicker becomes02/28/2024 and departure=2024-02-28. Event isTrusted=true. No change/accept callback accounts for the silent reversion.',
    environment:env,invariantIds:['DPK-03'],
    sources:[{url:'https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#resetting-a-form',note:'A cancelled reset aborts the reset algorithm; consulted in real Chromium.'},{url:doc+'#drafts-confirmation-and-forms',note:'Public uncontrolled defaultValue/native reset and ISO form participation contract.'}],
    evidence:[prefix+'audit-v2.json',prefix+'cross-browser-v2.json',prefix+'cancelled-reset-after.png',prefix+'harness-v2.tsx'],
    rootCause:'Shared DateEntry installs a synchronous native reset listener that clears editing state and calls picker state.reset without examining cancellation. React prevention may occur later in propagation; even capture-prevented reset is ignored.',
    suggestedSolution:'Defer reset synchronization until final cancellation state is available and restore uncontrolled state only for an uncancelled native reset. Preserve callback silence and caller-owned controlled values.',
    acceptanceCriteria:['React onReset, native capture and native bubble prevention preserve edited visible/canonical/FormData values.','Ordinary native reset restores defaultValue without synthetic change/accept.','Trusted event order and final defaultPrevented are recorded against an equivalent bare input in supported engines.'],
    regressionRecommendations:['Add ordinary and cancelled trusted-reset regression to DatePicker form path; include defaultValue, hidden ISO serialization and callback counts.','Consolidate the mechanism with DateField/DateRangeField/DateRangePicker only where each accepted API has independent evidence.'],
    affectedComponents:['DatePicker']
  },
  {
    id:'DPK-F02',component:'DatePicker',title:'Compact DatePicker modals squeeze the calendar below its required target size',category:'specification deviation',severity:'medium',priority:'P2',confidence:'confirmed',
    description:'At320×700 CSS px the responsive modal keeps calendar mode in a272px-wide panel. Day columns shrink to about35.42px and unique hit widths measured33–38.5px, with overlapping40px selected/today circles. All three installed engines reproduce the272px calendar and35.43px day width. Width359/360/376 controls also compress the calendar. This is an MD3/local documented-fit deviation; no WCAG24px minimum failure is claimed.',
    steps:['Use responsive DatePicker with default theme and fixed date/today in an actual320×700 CSS viewport with viewport meta.','Open using the calendar icon; confirm actual innerWidth/clientWidth=320 and calendar mode.','Inspect calendar width, day bounding rectangles, unique same-owner hit domains and selected/today circles.','Compare with the unchanged roomy360px calendar and test359/360/376 widths or320px Firefox/WebKit controls.'],
    expected:'A full calendar keeps its documented360×416 layout and48px day targets. If that geometry cannot fit, select a usable full-screen/input presentation rather than shrinking the calendar. Expressive transient overshoot is unrelated to settled compression.',
    actual:'Settled320×700 calendar272×416; day width35.42/35.43px, with reduced unique hit domains. Touch selection still works, but target density and geometry violate the declared contract. The320×640 fullscreen example also visually compresses its calendar.',
    environment:{...env,viewport:'320×700 CSS px, Chromium/WebKit emulated mobile touch; Firefox viewport+touch; also359/360/376×700 Chromium'},invariantIds:['DPK-05','DPK-06','DPK-07'],
    sources:[{url:'https://m3.material.io/components/date-pickers/guidelines',note:'Responsive layout says not to scale the date picker to breakpoints; real-browser HTTPS200 content accessed.'},{url:'https://m3.material.io/components/date-pickers/accessibility',note:'Interactive picker targets48×48dp; CSS px/dp adaptation at device scale1 is declared in inventory.'},{url:doc+'#presentation-and-accessibility',note:'Full360px calendar panels,48px targets and fit/input fallback.'},{url:'https://raw.githubusercontent.com/androidx/androidx/562af10d597c12bedfed92fa489ccaea56309999/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/DatePickerModalTokens.kt',note:'Pinned v0_210 container360 and visual day40.'}],
    evidence:[prefix+'compact-320-targets.png',prefix+'cross-compact-contact.png',prefix+'followup-v2.json',prefix+'final-checks.json',prefix+'compact.png'],
    rootCause:'usePickerMedia tests modal calendar fit by height only. Dialog gutters reduce usable inline width while Calendar max-inline-size:100% and fractional columns squeeze the360px calendar.',
    suggestedSolution:'Include available inline width and modal gutters in presentation fit decisions; use full-screen where a360px calendar can fit and input mode when it cannot. Preserve day targets rather than scaling columns.',
    acceptanceCriteria:['At320×700 and320×640 required controls remain reachable and a visible calendar never shrinks its48px day targets.','At widths around360px and modal gutter boundaries, presentation changes preserve the documented full calendar or input fallback.','Real touch selection, mode switching and open-overlay resize remain operable in Chromium, Firefox and WebKit.'],
    regressionRecommendations:['Assert actual day rectangles and unique hit domains in compact real CSS viewports, not just overlay containment or successful taps.','Add responsive width-boundary cases alongside existing short-height fallback tests.'],affectedComponents:['DatePicker']
  },
  {
    id:'DPK-F03',component:'DatePicker',title:'DatePicker ignores a custom portal host that becomes available before opening',category:'bug',severity:'medium',priority:'P2',confidence:'confirmed',
    description:'A supported stable container callback initially returningnull is not re-evaluated when its host commits before modal opening. The picker appears under its fallback light scope instead of the requested dark host, both on first open and reopen. A host present before picker mount works. The corrected control establishes callback availability and actual ancestry; this is a shared portal mechanism corroboration, not a new positioning engine problem.',
    steps:['Render a closed modal DatePicker container={stableCallback} while the callback returnsnull.','Mount its custom host inside a dark ThemeProvider before opening.','Open the picker and inspect closest host ancestry and computed color scheme; close fully and reopen.','Compare with a host mounted before the picker.'],
    expected:'Once the callback returns an available host before opening, the panel mounts in that host and inherits its scope. Null fallback applies while no host is available.',
    actual:'Late-host first/reopen panels remain outside#custom-host with light scheme/backgroundrgb(236,230,240). The preexisting-host control is inside#custom-host with dark scheme/backgroundrgb(33,30,38). A repeated bounded check corroborated the difference.',
    environment:{...env,testedBrowser:'Chromium156.0.8078.4',variant:'modal'},invariantIds:['DPK-09','DPK-11'],
    sources:[{url:doc+'#public-api',note:'DatePicker exposes the existing Dialog/Popover container contract.'},{url:`https://github.com/flaut-org/react-md3e/blob/${head}/docs/components/dialog.md#theme-portal-and-server-boundary`,note:'Custom container controls DOM theme/stacking scope; callback form supported.'}],
    evidence:[prefix+'container-early.png',prefix+'container-late.png',prefix+'followup-v2.json',prefix+'final-checks.json',prefix+'harness-v3.tsx'],
    rootCause:'Dialog passes container to usePortalContainer without its open argument, so a stable callback that initially resolvednull is not refreshed when opening. DatePicker forwards the accepted container unchanged.',
    suggestedSolution:'Refresh callback resolution when the overlay opens while retaining default fallback and theme inheritance. Consolidate with the shared portal-container lifecycle issue.',
    acceptanceCriteria:['Preexisting and late-committed hosts receive first/reopened modal DatePicker content.','A still-null callback retains documented default-scope fallback.','Focus, dismissal and theme/container nesting continue to work.'],
    regressionRecommendations:['Use a stable callback initiallynull and a host mounted before real opener activation; assert DOM ancestry plus scoped color.','Keep an early-host control so the fixture cannot mistake ref commit order for an always-ignored container prop.'],affectedComponents:['DatePicker']
  }
];
const checklist=[
 ['Functional correctness','FAIL','DPK-01/02 core lifecycle/ownership PASS; DPK-03 cancelled reset FAIL (F01). audit-v1/v2.json, cross-browser-v2.json.'],
 ['Behavioral correctness','FAIL','Draft cancel/accept/invalid modes and settled focus PASS; prevented reset silently reverts date (F01), late container first/reopen wrong scope (F03).'],
 ['Visual correctness','FAIL','Viewed anatomy/theme/RTL/native frames; compact calendar compresses and circles overlap (F02); exact Figma/image-spec parity UNVERIFIED.'],
 ['Motion correctness','UNVERIFIED','DPK-08: actual15 normal intermediate poses; zero sampled violations. Entry max gaps71.3/69.3ms exceed unchanged50ms; native frames viewed, no sub-frame certainty. Mode/exit/rapid narrower recordings adequate.'],
 ['Layout stability','FAIL','DPK-05/06 compact full-calendar width FAIL(F02). Roomy motion sampled spatial bounds hold; entry sampling has limits.'],
 ['Accessibility','FAIL','Corrected-document axe0; names/grid one tab stop/modes tested; compact target size violates MD3/local48px contract(F02). AT/physical-device checks UNVERIFIED.'],
 ['Keyboard interaction','UNVERIFIED','Fresh pointer/keyboard entry, Alt+Down, Space, arrows, Escape,100ms Tab/Shift+Tab trails and detached exit return PASS. Unspaced original Tab burst transient guard/body observation not fully attributed.'],
 ['Touch interaction','FAIL','Actual emulated taps/input/calendar accept succeeded; compact touch targets FAIL(F02). Physical devices/keyboards UNVERIFIED.'],
 ['Responsive behavior','FAIL','320×640/700,359/360/376×700,600×480/700,900×360,1280×900 and open resize tested. Width fit FAIL(F02); short input fallback/recovery PASS.'],
 ['Integration','FAIL','Native cancelled reset F01 and late custom container F03. Hidden transformed ancestor/outer Dialog/portal hit testing and top-first dismissal narrow PASS.'],
 ['Theme compatibility','FAIL','Material light/dark, expressive Arabic RTL and forest standard tested. Late host loses requested theme F03. Forced colors and exhaustive override combinations UNVERIFIED.'],
 ['RTL','PASS','Arabic inherited RTL screenshot viewed; ArrowRight fromFeb28 focusesFeb27, Enter+OK storesISO2024-02-27 (final-checks.json). Narrow tested scope.'],
 ['SSR and hydration','PASS','Production Next/date-pickers HTML has Server picker/date; JS-disabled field02/29/2024/font16/no overlay; real hydrated selection and console clean.'],
 ['RSC compatibility','PASS','Actual server-authored Next route imports public client DatePicker; HTTP200text/x-component contains client reference; streamed DatePicker field02/29/2024. Interactive client boundary only; no server-purity claim.'],
 ['Browser compatibility','FAIL','Chromium156.0.8078.4, Firefox157.0, WebKit27.2 core select/accept and compact checks executed; cancelled reset + compact compression corroborated all3. macOS emulation only.'],
].map(([category,status,evidence])=>({category,status,evidence}));
const images=['storybook-modal.png','harness-modal.png','cancelled-reset-after.png','dark-rtl.png','short.png','compact.png','long-uk.png','compact-320-targets.png','container-early.png','container-late.png','native-normal-contact.png','native-reduced-contact.png','native-mode-exit-contact.png','integration-contact.png','cross-compact-contact.png','native-frames/normal-0.64.png'].map(x=>prefix+x);
const summary={component:'DatePicker',slug:'date-picker',worktreeHead:head,discoverySavedAt:timing.discoverySavedAt,firstUiCheckAt:timing.firstUiCheckAt,completedAt,initialInventorySha256:createHash('sha256').update(inventory).digest('hex'),overallResult:'FAIL',browsers:[{name:'Chromium',version:env.chromium},{name:'Firefox',version:env.firefox},{name:'WebKit',version:env.webkit}],checklist,findingsCount:findings.length,findingsBySeverity:{medium:3},methodologyGaps:['Effective pseudo-element hit areas cannot be inferred from visual BCR; corrected after raw failure.','Native exit completion must precede restoration assertions;350ms was premature.','Own diagnostic missing html lang caused original axe failure; corrected immutable HTML, rule unchanged.','Reduced rapid waitForFunction options were originally supplied as argument; original truncated evidence retained; corrected branch runs without requiring reduced animation.','Vite immutable harness versions and marker/actual viewport/no error-overlay gates used; first host control had ref commit-order mistake, corrected and retained raw results.','ffmpeg1011 lacked VP9 decoder and system Python lacked PIL; matching installed ffmpeg1013 and browser canvas contact assembly succeeded.','Initial external-update control obscured by popup; scheduled ordinary consumer update corrects fixture.'],unverified:['Entry motion coverage beyond sampled frames: unchanged50ms cadence limit exceeded on original and clean real-clock runs.','Unspaced Tab burst transient focus guard/body behavior attribution;100ms paced keyboard trails and actual detached return pass.','Figma parity and official image-embedded detailed numeric parity (not claimed).','Physical mobile devices/keyboards, assistive-technology matrix, forced colors, exhaustive native attributes/first-legend exception and prop Cartesian product.','Default Temporal callback representation was not explicitly asserted; ISO callback/lifecycle representation exercised.','Velocity-preserving retargeting, CI/canonical screenshot equality and baseline human signoff.','Fixes and post-fix independent re-verification: no fixes authorized/applied.'],imagesViewed:images,localOnlyDoNotPublish:[prefix+'source-local/',prefix+'production-server.html',prefix+'production-rsc.txt'],publicSafeSourceMetadata:[prefix+'source-access-control.json'],servicesClosed:'All own browser/context processes and bounded diagnostic commands completed; shared services untouched.'};
await writeFile(new URL('findings.json',root),JSON.stringify(findings,null,2),{flag:'wx'});
await writeFile(new URL('summary.json',root),JSON.stringify(summary,null,2),{flag:'wx'});
const previous=(await readFile(new URL('report.md',root),'utf8')).replace('(execution in progress)','(completed audit)');
const append=`
## Execution and invariant results

Completed mechanically ${completedAt}. First library UI check ${timing.firstUiCheckAt}, after inventory ${timing.discoverySavedAt}. InventorySHA256 ${summary.initialInventorySha256}. No product/test/criteria/baseline changes; parent untracked files untouched. Actual engines: Chromium${env.chromium}, Firefox${env.firefox}, WebKit${env.webkit}; macOS27arm64/Node26.13.1 viaasdf. Firefox uses documented isolatedCFFIXED_USER_HOME; no genuineiOS/physical keyboard claim. Services6106/6206/3100 provided by parent, not rebuilt/restarted.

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
| DPK-09/v1 | FAIL | NestedDialog/docked escape and Hebrew-style logical direction not assumed: actualArabic ArrowRightFeb28→Feb27 and ISOaccept exercised; dark/forest scopes work. Supported late custom host loses scope(F03). |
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
${checklist.map(r=>`| ${r.category} | ${r.status} | ${r.evidence} |`).join('\n')}

## Actually viewed images

${images.map(x=>'- '+x).join('\n')}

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
`;
await writeFile(new URL('report.md',root),previous+append);
console.log(JSON.stringify({completedAt,findingsCount:findings.length,checklistRows:checklist.length,imagesViewed:images.length,inventorySha256:summary.initialInventorySha256}));
