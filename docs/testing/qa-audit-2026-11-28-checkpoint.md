# Independent UI QA checkpoint: 40 of 77 reports

Historical checkpoint saved at the user's request on 29 November 2026. The audit was subsequently resumed and completed on 30 November 2026 (Europe/Kyiv).

**Current result: 77 component reports by 77 independent UI QA owners; 228 reviewed findings consolidated into 129 created and individually verified GitHub Issues.** The [complete final report](https://github.com/flaut-org/react-md3e/blob/e1e9263db90330f4bb1b5608ed036762df8801bf/test-results/ui-review/2026-11-28/consolidated-report.ru.md) contains every component result, all Issue links, category/severity counts, methodology observations and unverified scenarios. All Issues use milestone 1; 340 inline attachments were verified. Evidence is preserved on the separate `qa-audit-evidence/2026-11-28` branch, with immutable image URLs.

**Everything below describes the historical 40-report snapshot.** Its separate backup remains unchanged. Use the final report and current machine state for completed progress; do not restart the old remaining queue. The supplementary Linux comparison finished with 30/32 tests passing and two retained cadence failures; affected motion remains UNVERIFIED. Component implementation, product tests and visual baselines remain unchanged.

- Source commit: `7d51532e4ab8785c9ccca063079a47de7272f435`; package `1.0.0-alpha.3`.
- Completed: **40 reports by 40 independent UI QA owners**. A 41st owner, CardActionArea, stopped after discovery and before any component UI check.
- Remaining: **37 components**: CardActionArea checkpoint plus 36 unstarted owners.
- Backlog: **120 raw findings, 69 consolidated draft candidates**, comprising 40 confirmed groups, 21 proposals and 8 investigations. Severity: 5 high, 29 medium, 35 low. Final cross-catalog and GitHub deduplication remains pending.
- GitHub Issues created: **0**. Evidence branch published: **none**.
- Images/contact sheets explicitly listed as viewed by completed owners: **1361**. This does not imply every retained image was inspected.
- Component implementation, product tests and visual baselines are unchanged. No baseline signoff or Git commit was created.
- All owner browsers and the three shared test servers are stopped.

## Saved state and backup

The complete working directory is [test-results/ui-review/2026-11-28](../../test-results/ui-review/2026-11-28/). It includes the original user request, agent instructions, initial invariant inventories, reports, findings, summaries, harnesses, recordings, images, source-access records, review decisions and resumable orchestration scripts.

- [Machine-readable checkpoint](../../test-results/ui-review/2026-11-28/catalog/pause-checkpoint.json): completed/unfinished owners, hashes of the 160 final deliverables, environment, services and next steps.
- [Component queue](../../test-results/ui-review/2026-11-28/catalog/audit-state.json): 40 reported, 1 checkpointed, 36 pending.
- [Partial consolidated report](../../test-results/ui-review/2026-11-28/consolidated-report.ru.md): per-component outcomes, counts, candidate backlog, methodology observations and limitations.
- [Original scope](../../test-results/ui-review/2026-11-28/orchestration/original-user-request.md) and [agent brief](../../test-results/ui-review/2026-11-28/orchestration/agent-brief.md).
- [Continuity notes](../../test-results/ui-review/2026-11-28/orchestration/current-notes.md), [remaining plan](../../test-results/ui-review/2026-11-28/orchestration/remaining-plan.md) and [deferred consolidation questions](../../test-results/ui-review/2026-11-28/catalog/deferred-consolidation.json).
- [Reusable Issue Template](../../.github/ISSUE_TEMPLATE/ui-qa-audit.md).

A separate local backup, [react-md3e-ui-qa-40-reports-2026-11-29.tgz](../../react-md3e-ui-qa-40-reports-2026-11-29.tgz), preserves the entire diagnostic directory plus this document and the Issue Template. Its [archive receipt](qa-audit-2026-11-28-checkpoint.archive.json) records the SHA-256, size and verification. The archive and `test-results` are ignored by Git; they must be retained locally or copied to controlled storage. Neither is a published GitHub artifact. The receipt is external to the archive to avoid a self-referential hash.

Restore into a worktree at the recorded source commit, after checking for newer work:

```sh
shasum -a 256 react-md3e-ui-qa-40-reports-2026-11-29.tgz
tar -xzf react-md3e-ui-qa-40-reports-2026-11-29.tgz
asdf exec node test-results/ui-review/2026-11-28/orchestration/validate-deliverables.mjs
```

Compare the first command with the receipt before extraction. Restore does not install dependencies, browser binaries, built package/Storybook/Next outputs or Docker state. Reuse existing built outputs at the matching commit, or rebuild them before starting any component reviewer. Never rebuild shared outputs while reviewers are testing.

## Resume procedure

1. Read this checkpoint, machine state, original scope, agent brief and applicable current AGENTS.md/workflow. Confirm the source commit; if implementation has changed, retain these results as evidence for the old commit and explicitly assess affected checks.
2. Only after explicit user resumption, change `audit-state.json` phase from `paused_by_user` to `active`, preserving the pause record. Keep one independent `ui-qa` owner per component, at most three active subagents plus the orchestrator. Give each isolated artifact directories and the original requirements; do not disclose other audit findings before its initial discovery.
3. Restart the shared services from the repository root in separate sessions, using the saved [service definitions](../../test-results/ui-review/2026-11-28/orchestration/services.json):

```sh
asdf exec npm run serve:storybook -- --port 6106
asdf exec npm exec -- vite --config test-results/ui-review/2026-11-28/orchestration/harness.vite.config.mjs
asdf exec npm run start --workspace=@react-md3e/next-fixture -- --port 3100
```

4. Resume **CardActionArea** first with its [checkpoint](../../test-results/ui-review/2026-11-28/card-action-area/checkpoint.md), [machine checkpoint](../../test-results/ui-review/2026-11-28/card-action-area/checkpoint.json) and unchanged initial inventory. Its harness and controller exist but were never loaded. Discovery is complete; component UI checks executed: **0**. Prefer the original owner `/root/qa_card_action_area` if it still exists; otherwise assign a dedicated replacement, recording prior exposure. Write the missing motion/touch controllers and complete the finite matrix before a report. The original inventory must remain unchanged; append justified revisions.
5. Fill other slots from the pending queue. After each full report, run `summarize-progress.mjs --compact` and `validate-deliverables.mjs`; read findings and apply explicit review decisions before consolidating. Do not silently re-audit the first 40 components or convert unresolved claims to PASS.
6. After all **77** reports, complete remaining consolidation and canonical unchanged-baseline comparison, refresh all-state GitHub inventory, curate and publish durable evidence on a separate branch, render English Issues with the new template, and create/verify them via `gh CLI`, existing labels and milestone [1.0.0 stable release](https://github.com/flaut-org/react-md3e/milestone/1). The saved scripts enforce the 77-report publication gate. Finish the original final report only then.

## Environment and retained caveats

Use `asdf exec`: Node 26.13.1, npm 11.20.0; Playwright 1.64.1; macOS 27.2.1 arm64. Audited engines: Chromium 156.0.8078.4, Firefox 157.0, WebKit 27.2. Local browser/loopback execution needs the environment's authorized sandbox escalation. Firefox uses component-specific `CFFIXED_USER_HOME` under `/private/tmp`, never a changed HOME.

Vite ignores the diagnostic directory's watcher: after a module has loaded, use immutable new module filenames/queries and assert the actual fixture version and effective CSS viewport. Native WebKit Tab preferences, actual forced-colors behavior, capture cadence and recording artifacts need native controls. A screenshot file alone is not visual inspection. Plain SSR or bare Node mixed-barrel failures are not an RSC purity oracle; use the retained production Next/Flight evidence.

Canonical Linux comparison is **UNVERIFIED**. Only an isolated source copy and pinned linux/amd64 Docker image were prepared; the actual UI comparison has not run. Full `npm run check`, real screen readers, physical mobile devices, complete Cartesian combinations and formal performance budgets remain unverified where not individually recorded. Eleven methodology observations and every owner's limitations are preserved in the partial report. Proposals and investigations must keep their confidence/category.

## Completed reports

- [Button](../../test-results/ui-review/2026-11-28/button/report.md) — qa_button
- [Fab](../../test-results/ui-review/2026-11-28/fab/report.md) — qa_fab
- [ExtendedFab](../../test-results/ui-review/2026-11-28/extended-fab/report.md) — qa_extended_fab
- [FabMenu](../../test-results/ui-review/2026-11-28/fab-menu/report.md) — qa_fab_menu
- [FabMenuItem](../../test-results/ui-review/2026-11-28/fab-menu-item/report.md) — qa_fab_menu_item
- [SplitButton](../../test-results/ui-review/2026-11-28/split-button/report.md) — qa_split_button
- [Calendar](../../test-results/ui-review/2026-11-28/calendar/report.md) — qa_calendar
- [CalendarDay](../../test-results/ui-review/2026-11-28/calendar-day/report.md) — qa_calendar_day
- [RangeCalendar](../../test-results/ui-review/2026-11-28/range-calendar/report.md) — qa_range_calendar
- [ThemeProvider](../../test-results/ui-review/2026-11-28/theme-provider/report.md) — qa_theme_provider
- [IconButton](../../test-results/ui-review/2026-11-28/icon-button/report.md) — qa_icon_button
- [AppBar](../../test-results/ui-review/2026-11-28/app-bar/report.md) — qa_app_bar
- [Dialog](../../test-results/ui-review/2026-11-28/dialog/report.md) — qa_dialog
- [DialogTitle](../../test-results/ui-review/2026-11-28/dialog-title/report.md) — qa_dialog_title
- [DialogContent](../../test-results/ui-review/2026-11-28/dialog-content/report.md) — qa_dialog_content
- [DialogContentText](../../test-results/ui-review/2026-11-28/dialog-content-text/report.md) — qa_dialog_content_text
- [DialogActions](../../test-results/ui-review/2026-11-28/dialog-actions/report.md) — qa_dialog_actions
- [List](../../test-results/ui-review/2026-11-28/list/report.md) — qa_list
- [ListItem](../../test-results/ui-review/2026-11-28/list-item/report.md) — qa_list_item
- [Checkbox](../../test-results/ui-review/2026-11-28/checkbox/report.md) — qa_checkbox
- [Switch](../../test-results/ui-review/2026-11-28/switch/report.md) — qa_switch
- [Slider](../../test-results/ui-review/2026-11-28/slider/report.md) — qa_slider
- [Radio](../../test-results/ui-review/2026-11-28/radio/report.md) — qa_radio
- [RadioGroup](../../test-results/ui-review/2026-11-28/radio-group/report.md) — qa_radio_group
- [Avatar](../../test-results/ui-review/2026-11-28/avatar/report.md) — qa_avatar
- [Badge](../../test-results/ui-review/2026-11-28/badge/report.md) — qa_badge
- [TextField](../../test-results/ui-review/2026-11-28/text-field/report.md) — qa_text_field
- [Autocomplete](../../test-results/ui-review/2026-11-28/autocomplete/report.md) — qa_autocomplete
- [Popover](../../test-results/ui-review/2026-11-28/popover/report.md) — qa_popover
- [Surface](../../test-results/ui-review/2026-11-28/surface/report.md) — qa_surface
- [Card](../../test-results/ui-review/2026-11-28/card/report.md) — qa_card
- [CardContent](../../test-results/ui-review/2026-11-28/card-content/report.md) — qa_card_content
- [CardActions](../../test-results/ui-review/2026-11-28/card-actions/report.md) — qa_card_actions
- [CardMedia](../../test-results/ui-review/2026-11-28/card-media/report.md) — qa_card_media
- [Shape](../../test-results/ui-review/2026-11-28/shape/report.md) — qa_shape
- [Typography](../../test-results/ui-review/2026-11-28/typography/report.md) — qa_typography
- [Skeleton](../../test-results/ui-review/2026-11-28/skeleton/report.md) — qa_skeleton
- [Divider](../../test-results/ui-review/2026-11-28/divider/report.md) — qa_divider
- [Tooltip](../../test-results/ui-review/2026-11-28/tooltip/report.md) — qa_tooltip
- [Menu](../../test-results/ui-review/2026-11-28/menu/report.md) — qa_menu

## Unfinished components

- PopoverClose — not started
- CardActionArea — discovery checkpoint; no UI tests
- Search — not started
- SearchBar — not started
- Collapsible — not started
- ButtonGroup — not started
- ButtonGroupButton — not started
- SegmentedButton — not started
- ButtonSegment — not started
- BottomSheet — not started
- SideSheet — not started
- Snackbar — not started
- LoadingIndicator — not started
- ProgressIndicator — not started
- MenuItem — not started
- MenuCheckboxItem — not started
- MenuRadioItem — not started
- MenuRadioGroup — not started
- MenuGroup — not started
- MenuDivider — not started
- MenuSubmenu — not started
- Tabs — not started
- TabList — not started
- Tab — not started
- TabPanel — not started
- NavigationBar — not started
- NavigationRail — not started
- NavigationDrawer — not started
- NavigationItem — not started
- Chip — not started
- ChipSet — not started
- Toolbar — not started
- ToolbarOverflow — not started
- DateField — not started
- DateRangeField — not started
- DatePicker — not started
- DateRangePicker — not started
