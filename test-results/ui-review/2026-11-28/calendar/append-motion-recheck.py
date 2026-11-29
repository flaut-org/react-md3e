from pathlib import Path
import json
p=Path('test-results/ui-review/2026-11-28/calendar');rel=str(p)
r=json.loads((p/'motion-preference-recheck-results.json').read_text())
images=['chromium-pref-reduced-completed-to-normal-native-0.png','chromium-pref-reduced-completed-to-normal-native-2.png','firefox-pref-reduced-completed-to-normal-native-2.png','webkit-pref-reduced-completed-to-normal-native-2.png','chromium-pref-prop-true-to-false-native-2.png','chromium-pref-normal-completed-preference-cycle-native-2.png','chromium-pref-prop-true-media-control-native-2.png']
f=json.loads((p/'findings.json').read_text())
new={
'id':'CAL-F04','component':'Calendar','title':'Completed reduced-motion navigation replays stale month when animations are enabled','category':'bug','severity':'medium','priority':'P2','confidence':'confirmed',
'description':'After a month navigation completes with reduced motion or reduceAnimations enabled, the transition retains its outgoing month and active flag. Disabling the reduction without any navigation replays the completed month slide, makes the superseded month visible again, and displaces the current month by a full viewport width. This is the shared CalendarTransition mechanism independently reported for RangeCalendar; consolidate into one shared issue after comparing the two owners\' evidence.',
'steps':['Render Calendar defaultValue="2026-11-18", today="2026-11-20" under prefers-reduced-motion: reduce.','Activate Next month once and wait700ms. The current December grid is settled and the hidden previous November frame remains mounted.','Change the media preference to no-preference without navigation or changing value/view/month.','Observe the old November content becoming visible under the December heading as the current grid slides in again.','Equivalent prop control: navigate with reduceAnimations=true, wait700ms, then update only reduceAnimations=false without remounting.'],
'expected':'Changing animation policy after a finite navigation has settled must not replay that navigation or expose a stale month. The current month remains at its settled rectangle; prior content stays hidden/absent. Policy changes affect subsequent legitimate transitions.',
'actual':'All three engines replay the slide on reduce→no-preference and reduceAnimations=true→false. Same root DOM identity, same December heading and unchanged navigation/selection event counts exclude remount/new-navigation explanations. Current-grid displacement peaks at336px; old November frame is visible for24–47 sampled frames;21 Chromium/WebKit and41 Firefox distinct moving poses. Normal-completed preference cycle and holding reduceAnimations=true while toggling media remain stationary.',
'environment':'HEAD7d51532; macOS arm64; Playwright1.64.1; Chromium156.0.8078.4, Firefox157.0, WebKit27.2;1000×850; fresh immutable calendar-motion-pref-v1 fixture marker; actual real-clock intermediate rectangles and native screenshots.',
'invariantIds':['CAL-17','CAL-09','CAL-10'],
'sources':[{'url':'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/docs/components/calendar.md','note':'Public finite slide lifecycle/reduced-motion contract; local pinned source accessed. Rest-state preference invariant is independently derived from inline date-selection purpose.'},{'url':'https://drafts.csswg.org/mediaqueries-5/#prefers-reduced-motion','note':'CSS Media Queries5 draft4Nov2026 accessed28Nov2026; preference indicates desired motion policy, not a date-navigation request.'},{'url':'https://github.com/flaut-org/react-md3e/blob/7d51532e4ab8785c9ccca063079a47de7272f435/packages/react-md3e/src/components/calendar/calendar-transition/calendar-transition.component.tsx','note':'Source inspected after independent reproduction: previous/active cleanup occurs only on enter animationend.'}],
'evidence':[f'{rel}/motion-preference-recheck-results.json',f'{rel}/motion-preference-recheck-command.log',f'{rel}/motion-preference-recheck-v1.mjs',f'{rel}/harness-motion-pref-v1.tsx',f'{rel}/chromium-pref-reduced-completed-to-normal-native-0.png',f'{rel}/chromium-pref-reduced-completed-to-normal-native-2.png',f'{rel}/firefox-pref-reduced-completed-to-normal-native-2.png',f'{rel}/webkit-pref-reduced-completed-to-normal-native-2.png',f'{rel}/chromium-pref-prop-true-to-false-native-2.png',f'{rel}/chromium-pref-reduced-completed-to-normal-motion.json'],
'rootCause':'CalendarTransition clears previous and active only on md3-calendar-enter animationend. Reduced media and reduceAnimations apply animation:none, so completion never clears that state. Re-enabling CSS animation exposes the retained previous frame and restarts the active current/previous animations.',
'suggestedSolution':'Complete transition state cleanup when navigation is rendered without motion, and make enabling motion after a settled transition incapable of replaying an already completed transition. Keep active in-progress preference changes and normal navigation cleanup deterministic.',
'acceptanceCriteria':['After reduced-media navigation settles, changing to no-preference produces no current-grid movement, stale outgoing visibility or new month/value callbacks.','After reduceAnimations=true navigation settles, setting only that prop false has the same stable result.','Normal-completed preference cycles and a still-true reduceAnimations prop remain stationary.','Subsequent genuine previous/next navigation retains the documented adjacent opaque paging envelope, including RTL and rapid interaction.','Calendar and independently verified RangeCalendar controls pass in Chromium/Firefox/WebKit with adequate real-clock paired geometry and viewed native frames.'],
'regressionRecommendations':['Add a shared CalendarTransition lifecycle regression for policy changes at rest after motion-disabled navigation; include CAL-17 or a promoted requirement ID.','Measure actual current/outgoing bounding rectangles and unchanged callback counts, not only CSS animation names/endpoints.','Cover media and prop toggles, normal-completed and prop-locked controls, plus subsequent normal navigation.'],
'affectedComponents':['Calendar']}
if not any(x['id']==new['id'] for x in f):f.append(new)
(p/'findings.json').write_text(json.dumps(f,indent=2)+'\n')
s=json.loads((p/'summary.json').read_text());s['findingsCount']=len(f);s['confirmedFindingsCount']=2;s['proposalFindingsCount']=2;s['overallResult']='FAIL'
s['motionPreferenceRecheck']={'savedContract':'CAL-17 amendment v2 in report.md before recheck UI','exposure':'Parent supplied RangeCalendar suspicion; not blind discovery. Other-owner artifacts not read.','started':r['started'],'finished':r['finished'],'result':'FAIL','finding':'CAL-F04','browsers':['Chromium156.0.8078.4','Firefox157.0','WebKit27.2'],'evidence':f'{rel}/motion-preference-recheck-results.json'}
for row in s['checklist']:
 if row['category']=='Motion correctness':row['status']='FAIL';row['evidenceOrLimits']='CAL-17/CAL-F04: after completed reduced-media or reduceAnimations navigation, enabling motion replays stale slide in all3 engines. Original constant-policy CAL-09/10 scope still passes. Actual paired336px displacement and native frames; motion-preference-recheck-results.json.'
 if row['category']=='Layout stability':row['status']='FAIL';row['evidenceOrLimits']='CAL-17 current-grid at-rest position changes by336px after policy toggle; root/header/after stay stable. Custom-label contract remains separately UNVERIFIED.'
 if row['category']=='Visual correctness':row['status']='FAIL';row['evidenceOrLimits']='CAL-17/CAL-F04: superseded November grid visible under December heading after policy-only toggle; native frames viewed across all3 engines. Existing dimension/caption proposals remain unresolved; no Figma parity.'
 if row['category']=='Behavioral correctness':row['evidenceOrLimits']+=' CAL-17 policy-only change also replays completed navigation; CAL-F04.'
 if row['category']=='Browser compatibility':row['evidenceOrLimits']+=' CAL-F04 additionally reproduces in all3 engines with normal-completed and prop-locked controls.'
for im in images:
 if f'{rel}/{im}'not in s['imagesViewed']:s['imagesViewed'].append(f'{rel}/{im}')
s['methodologyGaps'].append('Earlier fixed reduced-motion checks verified outgoing hidden/animation:none but omitted later media/prop re-enabling; a retained active transition can pass those checks yet replay stale content.')
(p/'summary.json').write_text(json.dumps(s,indent=2)+'\n')
lines=[]
for name,e in r['engines'].items():
 for c in e['cases']:
  v=c['spatial']['violations'];span=max((x['time']for x in v),default=0)-min((x['time']for x in v),default=0)
  lines.append(f"| {name} | {c['scenario']} | {'FAIL'if v else 'PASS'} | {len(v)} / {c['distinctMovedX']} / {c['maxDisplacement']:.1f}px | {c['spatial']['maxFrameGapMs']:.1f}ms / {span:.1f}ms | {c['visibleOutgoingFrames']} |")
with(p/'report.md').open('a')as out:
 out.write('''

## Focused motion-preference recheck — execution and disposition

Latest inventory: original v1 plus pre-test CAL-17 amendment above. Fresh immutable module/HTML marker `calendar-motion-pref-v1` verified. All before/after samples retained the same Calendar root DOM identity and exactly one navigation/value event count before and after the policy-only change. Heading remained December2026, with no selection/view/month action or remount. Runtime/HEAD unchanged.

**CAL-17 FAIL / A-CAL-PREF-REPLAY confirmed defect / CAL-F04 medium P2.** Completed reduced-media navigation followed by no-preference, and completed reduceAnimations=true navigation followed by prop=false, replay the already completed slide in all3 engines. The current grid moves336px away from its settled position and stale November dates appear under December's heading. The normal-completed preference-cycle control and prop-true/media-change control pass in all3 engines.

| Engine | Scenario | Result | Spatial violations / distinct displaced poses / peak displacement | Max rAF gap / observed violation sample span | Visible outgoing sampled frames |
|---|---|---|---|---|---|
''')
 out.write('\n'.join(lines))
 out.write('''

Recording adequacy: all records nontruncated; monotonic timestamps; each declared paired relationship has adequate samples.100ms max-gap threshold and .5px tolerance were unchanged. Offending replay sequences max gaps10–20ms; the largest86ms gap is the nonmoving Firefox prop-locked control and remains below the predeclared100ms criterion. Observed violating sample spans330–333ms describe sampled evidence, not exact continuous/sub-frame duration. Native frames were actually viewed; no clock fixture or computed-transform-only oracle used. Original bounded constant-policy paging evidence remains valid; this newly tested lifecycle boundary changes current Motion/Visual/Layout checklist results to FAIL.

Competing explanations and discrimination: a new navigation/remount is excluded by unchanged root identity, heading and callback counts; fixture staleness excluded by new module/marker and observed media/data-reduce changes. A browser-only artifact is excluded by three-engine reproduction and passing normal-completed/prop-locked controls. Source inspected after reproduction shows CalendarTransition only clears previous/active on enter animationend; motion-disabled navigation never emits it, and policy re-enabling revives retained state. This explains the shared mechanism without editing implementation.

Actual images viewed during recheck:
''')
 out.write('\n'.join('- `'+im+'`'for im in images))
 out.write('''

New artifacts: motion-preference-recheck-results.json, per-engine/per-scenario motion JSON and native frames, motion-preference-recheck-v1.mjs, fresh harness-motion-pref-v1.html/.tsx. Command: `asdf exec node test-results/ui-review/2026-11-28/calendar/motion-preference-recheck-v1.mjs` (authorized browser escalation). No unrelated audit repeated, implementation changes, baselines or approval.

Current handoff supersedes the earlier count only: **4 findings total:2 medium confirmed defects and2 low proposals**. CAL-F04 is one additional shared-motion finding to merge with the RangeCalendar owner's independent finding; this owner directly verifies Calendar only. Existing CAL-F01/02/03 remain unchanged. Full previous limitations remain. Fix and independent re-verification pending audit-only scope.
''')
print('Appended CAL-F04; current findings',len(f),'confirmed',s['confirmedFindingsCount'])
