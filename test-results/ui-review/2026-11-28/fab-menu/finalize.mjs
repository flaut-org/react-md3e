import { readFile, writeFile, stat, access } from 'node:fs/promises';
const relative='test-results/ui-review/2026-11-28/fab-menu/';
const base=new URL('./',import.meta.url).pathname;
const path=name=>`${relative}${name}`;
const audit=JSON.parse(await readFile(`${base}audit-results.json`,'utf8'));
const initialStat=await stat(`${base}initial-inventory.md`);
const smoke=JSON.parse(await readFile(`${base}smoke.json`,'utf8'));
const proof=JSON.parse(await readFile(`${base}portal-proof.json`,'utf8'));
const normal=JSON.parse(await readFile(`${base}investigation-results.json`,'utf8'));
const contract='https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/fab.md';
const menuContract='https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/menu.md';
const environment={os:'macOS 27.2.1 arm64',node:'26.13.1',browsers:audit.versions,fixture:'Built public @flaut-travel/react-md3e at HEAD 7d51532e4ab8785c9ccca063079a47de7272f435; Vite 6206, Storybook 6106, production Next 3100',firefoxWorkaround:'Isolated CFFIXED_USER_HOME=/private/tmp/react-md3e-qa-firefox-fab-menu'};
const findings=[
  {
    id:'FM-F01',component:'FabMenu',title:'Keep the FAB menu popup attached to its trailing edge during width reveal',category:'visual defect',severity:'medium',priority:'P2',confidence:'confirmed',
    description:'During normal LTR opening in Chromium, the popup moves outward while its intrinsic width changes. Its trailing edge drifts about 36–40 CSS px from the fixed toggle edge and clips emerging pills/text against the viewport. Default real-clock two- and six-action mouse/keyboard controls reproduce this in actual native video frames. Toggle corner anchoring itself stays correct.',
    steps:[
      'Run the built public package and open /test-results/ui-review/2026-11-28/fab-menu/harness.html?size=large&count=6&noRipple=1 on the diagnostic Vite server (6206).',
      'Use Chromium 156 at a 1000×800 viewport with normal expressive motion and the default 24px trailing margin.',
      'Open Create actions by mouse or ArrowDown and inspect the entry native frames before it settles.',
      'Repeat with count=2; the clipping also reproduces. Standard motion in the main audit likewise crosses the viewport edge.',
    ],
    expected:'The popup and growing action pills retain the toggle trailing edge and stay within the viewport during reveal. Leading-side intrinsic-width overshoot is allowed while that attachment and readable spatial envelope hold.',
    actual:'Focused six-action mouse control reaches popup right=1015.375 while toggle/wrapper right=976 in a 1000px viewport. Keyboard reaches right=1016.078. Two actions reach right=1011.875. Four consecutive sampled bad poses span roughly 50ms; selected native painted frames show clipping. No exact sub-frame duration is claimed.',
    environment:{...environment,confirmedBrowser:'Chromium 156.0.8078.4'},invariantIds:['FM-03','FM-06'],
    sources:[{url:'https://m3.material.io/components/fab-menu/specs',note:'Official shared trailing-corner origin; rendered during discovery.'},{url:'https://m3.material.io/components/fab-menu/guidelines',note:'Menu remains anchored to originating FAB; expressive transitions are permitted.'},{url:contract,note:'Public contract: intrinsic item widths reveal from trailing edge; viewport constrains popup.'}],
    evidence:[path('finding-entry-clipping.png'),path('control-chromium-6-mouse-normal-native-entry.png'),path('control-chromium-2-mouse-normal-native-entry.png'),path('control-chromium-6-keyboard-normal-native-entry.png'),path('motion-quantification.json'),path('investigation-results.json'),path('control-chromium-6-mouse-normal.json'),...normal.filter(x=>x.engine==='chromium'&&!x.reduced).map(x=>x.videoPath.slice(x.videoPath.indexOf('test-results/')))],
    rootCause:'Likely feedback between the changing intrinsic popup width and positioner updates. This mechanism is an inference; the observed paired geometry and native clipping confirm the defect independently of exact cause.',
    suggestedSolution:'Keep the popup positioning reference width stable while its child pills reveal from the trailing edge, or otherwise update positioning without a one-frame trailing lag. Preserve intentional leading-side spring behavior and unscaled glyphs.',
    acceptanceCriteria:['Default real-time entry/exit keeps popup trailing attachment within the retained 1 CSS px measurement tolerance and inside viewport.','Two and six actions, all toggle sizes, standard/expressive schemes, LTR/RTL and interrupted reopen paths satisfy the spatial contract.','Native frames corroborate the paired-rectangle results; glyphs retain size and valid leading-side overshoot is not globally removed.','Retain and resolve reduced-motion/other-engine single-sample anomalies without silently treating them as PASS.'],
    regressionRecommendations:['Add default-clock recordMotion + analyzeSpatialConstraints coverage for actual popup/wrapper trailing edges and viewport containment.','Do not rely only on stretched/paused transitions, computed transforms or final bounds.','Review native frames and cadence/truncation, including a short viewport and real pointer/keyboard triggers.'],affectedComponents:['FabMenu'],
  },
  {
    id:'FM-F02',component:'FabMenu',title:'Refresh custom FAB menu containers after a later sibling ref attaches',category:'bug',severity:'medium',priority:'P2',confidence:'confirmed',
    description:'menuProps.container with a stable callback returning a later sibling ref resolves null on the initial child layout effect and falls back to the owning theme scope. The later sibling exists by user opening, but the popup remains outside it on first open and reopen. An earlier sibling control works. This causes the wrong popup container and inherited theme across all three tested engines.',
    steps:[
      'Open the fresh /test-results/ui-review/2026-11-28/fab-menu/portal-control.html consumer on Vite 6206 and verify marker fab-menu-portal-v2.',
      'The early-host and late-host divs both inherit a dark ThemeProvider inside a light owner. Each menu receives a stable callback () => ref.current.',
      'Open Early host actions: its popup is contained by early-host and uses dark colors.',
      'Open Late host actions after its sibling target is attached, then close and reopen.',
      'Inspect late-host.contains(popup), popup ancestor chain and computed palette in Chromium, Firefox or WebKit.',
    ],
    expected:'Once the supplied callback resolves an attached host, the popup uses that container and inherits that container theme, including when its sibling ref attached after the menu child mounted.',
    actual:'In all three engines, early-host.contains(popup)=true with dark popup. For both late opens, late-host exists but contains(popup)=false and popup theme remains light. Example late row uses rgb(212,195,253) background rather than the early dark rgb(87,77,114).',
    environment,invariantIds:['FM-16','FM-09'],
    sources:[{url:contract,note:'menuProps forwards container and other popup options.'},{url:menuContract,note:'Container accepts HTMLElement/callback; a custom container supplies inherited theme.'},{url:'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/internal/hooks/use-portal-container.hook.ts',note:'Hook documents refreshing a sibling ref on reopen; implementation effect depends on container/open.'}],
    evidence:[path('finding-portal-container.png'),path('portal-chromium-early-0.png'),path('portal-chromium-late-1.png'),path('portal-proof.json'),path('portal-control-v2.tsx'),path('portal-proof.mjs')],
    rootCause:'MenuPopup calls usePortalContainer(container) without the open value. The hook effect only reruns for container/open changes; a stable callback and undefined open retain the initial fallback host after a later sibling ref attaches. FabMenu forwards its public menuProps through this shared MenuPopup path.',
    suggestedSolution:'Resolve the callback again at an appropriate open lifecycle boundary after refs attach, including default-open/hydration cases. Keep the CSS-scope theme model and avoid copying computed styles.',
    acceptanceCriteria:['Stable callback targets declared before and after FabMenu both contain the popup on first interaction and reopening.','The popup inherits the supplied target theme and direction, rather than retaining fallback scope.','DefaultOpen, controlled open, keepMounted true/false and changed/late target cases have explicit lifecycle coverage.','Retest valid null fallback behavior and nested overlays; consolidate with any shared MenuPopup issue rather than issuing speculative catalog-wide duplicates.'],
    regressionRecommendations:['Add a public consumer with a later sibling ref target and a contrasting ThemeProvider.','Assert actual container ancestry and computed theme on first open/reopen; a usable-looking popup alone does not prove container placement.','Run representative Chromium/Firefox/WebKit cases with immutable harness freshness controls.'],affectedComponents:['FabMenu'],
  },
  {
    id:'FM-P01',component:'FabMenu',title:'Provide a width-reveal fallback when interpolate-size is unavailable',category:'improvement',severity:'low',priority:'P3',confidence:'proposal',
    description:'Firefox 157 and WebKit 27.2 do not support the intrinsic-size interpolation used by the FAB menu. Native controls show opacity transitions but item width changes directly from zero to intrinsic size. The library documents this browser limit and claims Chromium verification, so this is an enhancement proposal rather than an established unsupported-browser regression.',
    steps:['Open the normal-motion two-action control in Firefox 157 or WebKit 27.2.','Compare native entry frames and the item-width samples with Chromium; CSS.supports("interpolate-size","allow-keywords") is false in those engines.'],
    expected:'Optional improvement: keep a coherent trailing-edge reveal in engines lacking interpolate-size while preserving unscaled labels/icons and the same usable semantics.',
    actual:'First item widths contain only 0 and about 155.12px in Firefox/WebKit; Chromium records many intermediate widths. Toggle size still interpolates, and tested keyboard/mouse selection, focus, short layout and dismissal work.',
    environment,invariantIds:['FM-06','FM-18'],sources:[{url:contract,note:'Documentation explicitly limits intrinsic-width interpolation to browser support; exact cross-engine parity is not currently claimed.'},{url:'https://m3.material.io/components/fab-menu/guidelines',note:'Entering/exiting related actions should retain recognizable originating spatial relationships; no exact web timing mandate.'}],
    evidence:[path('control-firefox-2-mouse-normal-native-entry.png'),path('control-webkit-2-mouse-normal-native-entry.png'),path('investigation-results.json'),path('motion-quantification.json')],
    rootCause:'Documented reliance on browser support for interpolate-size: allow-keywords.',
    suggestedSolution:'Consider an @supports fallback that reveals/clips a naturally sized inner surface without scaling glyphs. Keep extracted CSS and reduced-motion behavior. Coordinate with FabMenuItem ownership and avoid a duplicate issue.',
    acceptanceCriteria:['Explicitly decide supported-engine motion expectations and document the fallback or retained limitation.','If implemented, native real-clock frames show intermediate reveal poses in targeted engines and preserve hit/focus/spatial contracts.','Reduced motion suppresses finite transitions; text/icons retain dimensions.'],regressionRecommendations:['Retain real CSS.supports and geometry probes in browser matrix.','Do not call opacity-only or endpoint-only samples equivalent intrinsic-width interpolation.'],affectedComponents:['FabMenu'],
  },
];

const images=[
  'storybook-open.png','harness-large-open.png','inflow-controlled-open.png',
  'chromium-short-rtl-first.png','chromium-short-rtl-last.png','firefox-short-rtl-last.png','webkit-short-rtl-last.png',
  'constrained-true.png','large-text.png','narrow-200percent-text-first.png','narrow-200percent-text-last.png',
  'theme-contact.png','forced-colors-focus.png','nested-dialog.png','nested-popover.png','action-result-dialog.png',
  'touch-real-gesture-scroll.png','finding-entry-clipping.png','finding-portal-container.png','portal-chromium-early-0.png','portal-chromium-late-1.png',
  'control-chromium-6-mouse-normal-native-entry.png','control-chromium-6-mouse-normal-native-exit.png',
  'control-chromium-6-keyboard-normal-native-entry.png','control-chromium-2-mouse-normal-native-entry.png',
  'control-chromium-2-mouse-reduce-native-entry.png','control-firefox-2-mouse-normal-native-entry.png','control-webkit-2-mouse-normal-native-entry.png',
].map(path);
const checklist=[
  ['Functional correctness','FAIL','FM-F02 valid container API ignored; state/native/form checks pass.',['audit-results.json','state-proof.json','portal-proof.json']],
  ['Behavioral correctness','PASS','Controlled/canceled state, disabled commands, focus and interruption exercised; exact two-item sub-frame stagger order unresolved.',['audit-results.json','state-proof.json']],
  ['Visual correctness','FAIL','Native entry clipping and wrong custom-host palette; inspected images.',['finding-entry-clipping.png','finding-portal-container.png']],
  ['Motion correctness','FAIL','FM-F01; isolated reduced/unsupported-engine poses remain UNVERIFIED.',['investigation-results.json','motion-quantification.json']],
  ['Layout stability','FAIL','Popup trailing position drifts while intrinsic width grows; reserved wrapper and sibling remain stable.',['state-proof.json','control-chromium-6-mouse-normal.json']],
  ['Accessibility','UNVERIFIED','Semantics/focus/forced colors checked; raw sentinel axe warnings retained; complete guard and assistive-technology validation not run.',['axe-open.json','axe-scoped.json','focus-and-outside.json']],
  ['Keyboard interaction','PASS','Three-engine real key navigation/selection/disabled focus/typeahead/Escape/Tab.',['audit-results.json']],
  ['Touch interaction','PASS','Chromium emulated tap, real dispatched touch scroll gestures and close; physical devices unverified.',['boundary-results.json','touch-real-gesture-scroll.png']],
  ['Responsive behavior','FAIL','Settled short/narrow/large text/resize usable; entry viewport clipping confirmed.',['boundary-results.json','finding-entry-clipping.png']],
  ['Integration','FAIL','Later-sibling custom portal defect; nested overlays, form and default/constrained scopes exercised.',['portal-proof.json','audit-results.json']],
  ['Theme compatibility','FAIL','Main light/dark × 3 families inspected; custom-host theme wrongly falls back.',['theme-contact.png','finding-portal-container.png']],
  ['RTL','PASS','Three-engine RTL short layout/keyboard and Chromium paired corner checks.',['audit-results.json']],
  ['SSR and hydration','PASS','Production Next /fabs server HTML and hydrated keyboard/close, no errors.',['next-fabs-server.html','audit-results.json']],
  ['RSC compatibility','UNVERIFIED','Actual Next server composition works; directives inspected; full package/streaming checks unexecuted, raw Node probe is not a valid client-boundary bundler test.',['module-boundaries.json']],
  ['Browser compatibility','FAIL','Confirmed custom-host defect in Chromium/Firefox/WebKit and Chromium motion defect; other-engine width interpolation is a documented limit.',['portal-proof.json','investigation-results.json']],
].map(([category,status,note,evidence])=>({category,status,note,evidence:evidence.map(path)}));
const summary={
  component:'FabMenu',slug:'fab-menu',overall:'FAIL',commit:'7d51532e4ab8785c9ccca063079a47de7272f435',reviewer:'/root/qa_fab_menu',
  discoverySavedAt:initialStat.birthtime.toISOString(),discoveryPreparationAt:'2026-11-28T19:57:01Z',firstUiCheckAt:smoke.firstUiCheckAt,
  browsers:Object.entries(audit.versions).map(([name,version])=>({name,version,os:environment.os})),environment,
  checklist,findingsCount:findings.length,findingsByConfidence:{confirmed:2,proposal:1,investigation:0},findingIds:findings.map(f=>f.id),
  observations:{mainAssertions:audit.checks.length,passed:audit.checks.filter(c=>c.pass).length,failed:audit.checks.filter(c=>!c.pass).length,scenarioRecords:audit.records.length,browserErrors:audit.errors.length,portalControls:proof.reduce((n,x)=>n+x.results.length,0)},
  methodologyGaps:[
    'Existing FAB menu tests chiefly stretch/pause/finish motion or inspect endpoints; no default-clock popup trailing-edge/viewport spatial regression.',
    'No FAB entries found in specification requirement inventory.',
    'Stable later-sibling callback containers need ancestry/theme assertions; apparent popup usability alone missed wrong placement.',
    'Native 25fps video cannot resolve every single rAF pose; raw intermediate geometry must be correlated with painted evidence.',
    'Whole-page axe diagnostic landmarks and redirecting focus sentinels need separate attribution; no blanket green scan claimed.',
  ],
  unverified:[
    'Reduced-motion and non-interpolating-engine one-rAF out-of-bounds pose paint exposure; affected spatial claim remains UNVERIFIED.',
    'Complete assistive-technology and each-focus-guard redirect behavior; raw axe sentinel findings retained.',
    'Full RSC/streaming/package validation and native Node server-boundary compatibility; only production Next component composition tested.',
    'Physical touch devices/keyboards and browsers/platforms beyond listed engine versions on macOS.',
    'Full engine × theme × motion × size Cartesian matrix; representative coverage only.',
    'Native browser zoom (200% text token tested instead); exact two-item sub-frame stagger order.',
    'Figma parity, exact official motion/video timing, baseline human signoff, post-fix independent re-verification.',
  ],
  independenceLimitations:['Public design docs exposed implementation/test claims before inventory; disclosed in immutable inventory and not used as correctness oracle.'],
  imagesViewed:images,artifacts:{inventory:path('initial-inventory.md'),report:path('report.md'),findings:path('findings.json')},
};

for(const image of images) await access(new URL(image.replace(relative,''),import.meta.url));
for(const finding of findings) for(const evidence of finding.evidence) await access(new URL(evidence.replace(relative,''),import.meta.url));
await writeFile(`${base}findings.json`,JSON.stringify(findings,null,2)+'\n');
await writeFile(`${base}summary.json`,JSON.stringify(summary,null,2)+'\n');
console.log({findings:findings.length,confirmed:2,proposals:1,imagesViewed:images.length,checklistRows:checklist.length,discoverySavedAt:summary.discoverySavedAt,firstUiCheckAt:summary.firstUiCheckAt,overall:summary.overall});
