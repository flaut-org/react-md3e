import fs from 'node:fs';
import { applyReviewedFindings } from './apply-reviewed-findings.mjs';

const root = 'test-results/ui-review/2026-11-28';
const path = `${root}/catalog/group-overrides.json`;
const overrides = JSON.parse(fs.readFileSync(path));

applyReviewedFindings('NavigationDrawer', {
  'NDQ-F01': {
    group: 'menu-late-callback-container',
    note: 'Reviewed valid earlier-ref host versus stable late host committed before opening, first/reopen ancestry and inherited green/default color controls in all3 engines. NavigationPanel omits open in exact same usePortalContainer resolver lifecycle; merge common mechanism, not separate drawer task. Earlier invalid later-sibling early control is retained and explicitly corrected.',
  },
  'NDQ-F02': {
    extraLabels: ['area: md3'],
    note: 'Confirmed low baseline MD3 conformance difference: ordinary plain string at default360px/14px occupies40px at20px line-height, both variants/all3 engines; complete accessible name and56px row remain. Exact official drawer guidance independently consulted before UI. Keep distinct from enlarged-text accessibility adaptation and Rail wrapping. Do not claim inaccessible destinations or prescribe losing full enlarged text.',
  },
  'NDQ-F03': {
    group: 'upstream-webkit-focus-guards',
    extraLabels: ['area: a11y', 'upstream'],
    note: 'Unfiltered WebKit two unnamed guards/axe, same pinned BaseUI1.9 intentional VoiceOver compatibility branch, tested focus works. Merge existing AT investigation; no real VoiceOver/upstream-minimal run and no confirmed speech harm. Exact source mechanism, not merely similar axe output.',
  },
});

applyReviewedFindings('Button', {
  'BTN-F01': {
    replaceExisting: true,
    group: 'custom-component-button-semantics',
    labels: ['type: bug', 'area: a11y', 'component: button', 'priority: P1', 'status: confirmed'],
    note: 'Original independent Button3engine intrinsic-div versus ref/prop-forwarding-div keyboard/role evidence and immutable cache-control recheck retained. NavigationItem independently reproduces identical INLINE component-identity nativeButton predicate in a second module; one architectural inference-policy Issue. There is no shared helper function. Collapsible omission that also breaks intrinsic div remains a distinct cause/task.',
  },
});

applyReviewedFindings('NavigationItem', {
  'NAVITEM-F01': {
    group: 'custom-component-button-semantics',
    extraLabels: ['area: a11y', 'component: button'],
    note: 'All3 engines intrinsic-div role/Space control and native forwarding-button control pass; forwarding-div no role/EnterSpace0 plus explicitdisabled remainsTabstop/noariaDisabled/normalpaint although pointer callback correctly blocked. Root confirmed same INLINE nativeButton algorithm as Button at originalHEAD; no helper/module-sharing claim, no unsupported slot-control extrapolation.',
  },
  'NAVITEM-F02': {
    group: 'expanded-rail-full-row-target',
    extraLabels: ['area: md3', 'area: a11y', 'component: navigation-rail'],
    note: 'Independent preUI NI11 source conflict/target-vs-indicator distinction; actual short Account target outside-point verified within rail and beyond pill, LTRRTL pointer/touch all3, native/fullWidth controls via Rail owner. Exact same parent fit-content width policy, so merge Rail task. Documented local adaptation retained; no blanket minimum48/WCAG failure claim.',
  },
});

const portal = overrides['menu-late-callback-container'];
portal.component = 'Menu, FabMenu, Popover, Search, BottomSheet, SideSheet, MenuSubmenu, NavigationDrawer';
portal.description += ' NavigationDrawer independently reproduces the same resolver omission in NavigationPanel: a real earlier host is honored, a stable host committed before opening is ignored first/reopen in all three engines, and a host-scoped green surface falls back to the default palette.';
portal.rootCause += ' NavigationPanel also calls usePortalContainer(container) without open; NavigationDrawer independently establishes its stable-late-host ancestry and color consequences.';
portal.evidenceImages.push(`${root}/navigation-drawer/proof-v3/portal-host-comparison.png`);
portal.acceptanceCriteria[0] = 'Later-sibling stable callback targets contain Menu, FabMenu, Search, BottomSheet, SideSheet, MenuSubmenu and NavigationDrawer on first opening after attachment and reopening; preserve the explicitly qualified Popover policy scope.';
portal.consolidationRationale += ' NavigationDrawer provides an independent corrected earlier-ref/late-committed-host control with actual host-color loss, and its NavigationPanel caller omits the exact same resolver refresh argument. Extend the same architectural lifecycle task without implying every caller shares one wrapper.';

const guards = overrides['upstream-webkit-focus-guards'];
guards.component = 'Dialog, Popover, Tooltip, MenuSubmenu, NavigationDrawer';
guards.description += ' NavigationDrawer independently exposes two unnamed guard buttons around its named modal nav in WebKit; Chromium/Firefox unfiltered scans are clean and tested keyboard containment/restoration works. The owner identifies the same intentional Base UI1.9.0 guard branch; actual VoiceOver speech remains unverified.';
guards.consolidationRationale += ' NavigationDrawer supplies its own unfiltered AX/axe and pinned compatibility-guard attribution, with no claim of actual speech harm. The same primitive/platform/AT question belongs in this existing investigation.';

overrides['custom-component-button-semantics'] = {
  primaryKey: 'Button:BTN-F01',
  component: 'Button, NavigationItem',
  title: '[Button, NavigationItem] Preserve button semantics for custom non-native components',
  category: 'accessibility', severity: 'high', priority: 'P1', confidence: 'confirmed',
  labels: ['type: bug', 'area: a11y', 'component: button', 'priority: P1', 'status: confirmed'],
  description: 'The accepted polymorphic component API treats every non-string component as a native button, even when a compatible ref/DOM-prop-forwarding component renders a div. Independent Button and NavigationItem consumers reproduce missing button role and zero Enter/Space activation in Chromium, Firefox and WebKit, while the equivalent intrinsic div and native forwarding button controls work. NavigationItem also independently confirms that its explicitly disabled forwarding div stays in the Tab order without aria-disabled or disabled presentation; its disabled pointer callback is correctly blocked. Do not generalize that additional disabled measurement to every Button variant.',
  expected: 'Supported forwarding and intrinsic render targets with the same non-native DOM semantics expose button role, meaningful keyboard activation and correct disabled state. Native buttons and router/anchor compositions retain their own semantics.',
  actual: 'Both independent component owners observe focusable forwarding divs without button role or Enter/Space callbacks, versus working intrinsic div controls; Base UI reports a nativeButton mismatch. NavigationItem additionally observes disabled forwarding div tabindex0/aria-disabled absent/normal foreground versus intrinsic disabled tabindex-1/aria-disabled true. All three engines reproduce the reported controls.',
  rootCause: 'Button and NavigationItem each contain the same inline nativeButton={!component || component === \'button\' || typeof component !== \'string\'} predicate in their own modules. A function or forwardRef object is not proof of its rendered DOM tag, so Base UI incorrectly skips its non-native adapter. This is a duplicated inference policy, not a shared helper. Collapsible has a separate omitted-nativeButton problem that also breaks intrinsic div and remains a separate Issue.',
  suggestedSolution: 'Use an explicit supported native/non-native render contract or another reliable adaptation for compatible custom components; preserve native button, anchor/router, ref/DOM-prop and disabled behavior. Apply the same resolved policy to both independently evidenced modules without exposing unrelated primitive internals.',
  evidenceImages: [`${root}/button/chromium-cache-control-v2-200.png`, `${root}/navigation-item/artifacts/chromium-polymorphic.png`, `${root}/navigation-item/artifacts/chromium-poly-disabled-control.png`],
  additionalSources: [{url: 'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/button/button.component.tsx', note: 'Button inline nativeButton predicate, independently matched to NavigationItem at the audited commit.'}],
  consolidationRationale: 'Two independent reviewers reproduce the same intrinsic-versus-forwarding non-native role/keyboard mismatch in all three engines. Original source contains an identical component-identity predicate in each of Button and NavigationItem, so one native/non-native adaptation-policy task covers both modules. Extra NavigationItem disabled evidence is scoped explicitly; the separate Collapsible intrinsic-div failure has a different omission mechanism and is not merged.',
};

overrides['expanded-rail-full-row-target'] = {
  primaryKey: 'NavigationRail:RAIL-F01',
  component: 'NavigationRail, NavigationItem',
  title: '[NavigationRail] Restore full-row hit targets for expanded content indicators',
  description: 'Official MD3 rail sources separate a full-width destination target from its content-hugging indicator. The documented local web adaptation instead makes the actual NavigationItem target fit its content. Independent Rail and Item auditors verify points inside spare row space hit a non-item DIV and do not select, while the same pill and fullWidth/native controls activate. Rail owner covers default220px modal touch and360px pointer controls; Item independently adds short-label LTR/RTL pointer and emulated-touch controls in all three engines. This is a confirmed MD3 conformance gap with an explicit local adaptation, not an undocumented regression or a claimed WCAG48px target violation.',
  rootCause: 'NavigationRail parent styles apply fit-content inline size and20px margins to the interactive NavigationItem, coupling its target to the content pill. Both independent owners measure the same actual hit anatomy; NavigationItem participates but the Rail width policy owns the deviation.',
  evidenceImages: [`${root}/navigation-rail/artifacts/target-proof-v1/pointer.png`, `${root}/navigation-rail/artifacts/target-proof-v1/touch.png`],
  consolidationRationale: 'Both independent preUI inventories identify the full-row target versus content-sized indicator distinction and documented adaptation. Separate real input controls reproduce the same Rail fit-content target policy, including points independently proven outside the short pill yet inside row bounds, with LTR/RTL and touch evidence. One parent target/indicator separation task covers both public components.',
};

fs.writeFileSync(path, `${JSON.stringify(overrides, null, 2)}\n`);
