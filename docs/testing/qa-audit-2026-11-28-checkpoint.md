# Independent UI QA audit, November 2026

The audit finished on November 30, 2026, in the Europe/Kyiv time zone. The
[final report in Russian](https://github.com/flaut-org/react-md3e/blob/e1e9263db90330f4bb1b5608ed036762df8801bf/test-results/ui-review/2026-11-28/consolidated-report.ru.md)
records each component's results, issue links, severity and category counts, methods, and unverified scenarios.

Each of 77 independent reviewers submitted one component report. Reviewers consolidated 228 findings
into 129 GitHub issues for [milestone 1](https://github.com/flaut-org/react-md3e/milestone/1).
They verified each issue and 340 inline attachments. The `qa-audit-evidence/2026-11-28` branch
holds the evidence with commit-specific image URLs. The supplementary Linux comparison passed
30 of 32 checks. Two recordings failed the sampling interval requirement. The affected motion
remains UNVERIFIED. The audit left component code, product tests, and visual baselines unchanged.

## Checkpoint on November 29

The following figures describe the earlier checkpoint, not the completed audit. The archived queue
is historical. Do not resume it or use it as the current status.

| Item             | State at the checkpoint                                                                 |
| ---------------- | --------------------------------------------------------------------------------------- |
| Source           | Commit `7d51532e4ab8785c9ccca063079a47de7272f435`, package `1.0.0-alpha.3`              |
| Reports          | 40 complete, one through discovery only, 36 not started                                 |
| Findings         | 120 raw findings, 69 drafts pending cross-component and GitHub deduplication            |
| Draft categories | 40 confirmed groups, 21 proposals, and 8 investigations                                 |
| Draft severity   | 5 high, 29 medium, and 35 low                                                           |
| Publication      | No GitHub issues created and no evidence branch published yet                           |
| Images           | Reviewers listed 1,361 images and contact sheets as inspected, not every retained image |
| Repository       | No component, product test, or baseline changes. No baseline signoff or commit.         |
| Services         | All reviewer browsers and three shared test servers stopped                             |

## Saved state and backup

The local archive `react-md3e-ui-qa-40-reports-2026-11-29.tgz` contains the diagnostic directory,
the original checkpoint document, and the [issue template](../../.github/ISSUE_TEMPLATE/ui-qa-audit.md).
Git ignores the archive and `test-results/`. Neither the backup nor its local files are part of a
fresh checkout. The separate [archive receipt](qa-audit-2026-11-28-checkpoint.archive.json) records
the SHA-256 digest, size, file counts, and verification limits. It does not claim a byte-by-byte
comparison after extraction.

The following paths are relative to `test-results/ui-review/2026-11-28/` inside that archive:

| Archive path                                                                                                   | Contents                                                                                        |
| -------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `catalog/pause-checkpoint.json`                                                                                | Reviewer status, hashes of 160 deliverables, environment, services, and next steps at the pause |
| `catalog/audit-state.json`                                                                                     | Original queue with phase `paused_by_user`                                                      |
| `consolidated-report.ru.md`                                                                                    | Partial report, draft findings, 11 observations about the methods, and each reviewer's limits   |
| `orchestration/original-user-request.md` and `orchestration/agent-brief.md`                                    | Original scope and reviewer instructions                                                        |
| `orchestration/current-notes.md`, `orchestration/remaining-plan.md`, and `catalog/deferred-consolidation.json` | Handoff and unresolved questions at the pause                                                   |
| `orchestration/services.json`                                                                                  | Storybook on port 6106, the Vite fixture, and the production Next.js fixture on port 3100       |
| `card-action-area/checkpoint.md` and `card-action-area/checkpoint.json`                                        | CardActionArea discovery and controller status                                                  |

Component directories include initial inventories, reports, findings, summaries, fixtures, recordings,
images, source access records, and review decisions. The original audit assigned one independent
reviewer per component, with at most three reviewers working at once. Reviewers used separate artifact
directories and received the original requirements before seeing other findings. The archived
`summarize-progress.mjs` and `validate-deliverables.mjs` scripts tracked reports. Publication required
all 77 reports, review of findings, and comparison against existing issues.

### Inspect the archived checkpoint

1. Use a separate worktree at the recorded source commit. Extraction can overwrite newer documentation.
2. Run `shasum -a 256 react-md3e-ui-qa-40-reports-2026-11-29.tgz`. Compare the digest with the receipt
   before extraction.
3. If the digest matches, run `tar -xzf react-md3e-ui-qa-40-reports-2026-11-29.tgz`.
4. To check the restored deliverables, run
   `asdf exec node test-results/ui-review/2026-11-28/orchestration/validate-deliverables.mjs`.

The archive excludes Git history, dependencies, browser binaries, builds, and Docker state.
It cannot reproduce a test environment on its own.

## Environment and retained caveats

The reviewers used `asdf exec`, Node 26.13.1, npm 11.20.0, and Playwright 1.64.1 on macOS 27.2.1 arm64.
The tested engines were Chromium 156.0.8078.4, Firefox 157.0, and WebKit 27.2. Firefox used a separate
temporary `CFFIXED_USER_HOME` for each component without changing `HOME`.

Vite did not watch the diagnostic directory. Reviewers needed distinct module names or queries and
checks of the loaded fixture version and effective CSS viewport. WebKit Tab preferences, forced colors,
sampling intervals, and recording artifacts required native controls. A saved screenshot did not prove
inspection. Reviewers used production Next.js and Flight evidence to assess RSC boundaries rather
than relying on server rendering or bare Node imports of a mixed barrel.

At the checkpoint, the Linux comparison was UNVERIFIED. Only an isolated source copy and the pinned
`linux/amd64` image were ready. The final comparison results appear above. The full `npm run check`,
screen readers, physical mobile devices, all combinations of conditions, and formal performance budgets
remain UNVERIFIED unless an individual report records evidence. Proposals and investigations retain
their original category and confidence.

## Completed reports

These are the 40 reports in the local archive at the checkpoint. Paths are relative to
`test-results/ui-review/2026-11-28/`.

| Component         | Archive path                    | Reviewer                 |
| ----------------- | ------------------------------- | ------------------------ |
| Button            | `button/report.md`              | `qa_button`              |
| Fab               | `fab/report.md`                 | `qa_fab`                 |
| ExtendedFab       | `extended-fab/report.md`        | `qa_extended_fab`        |
| FabMenu           | `fab-menu/report.md`            | `qa_fab_menu`            |
| FabMenuItem       | `fab-menu-item/report.md`       | `qa_fab_menu_item`       |
| SplitButton       | `split-button/report.md`        | `qa_split_button`        |
| Calendar          | `calendar/report.md`            | `qa_calendar`            |
| CalendarDay       | `calendar-day/report.md`        | `qa_calendar_day`        |
| RangeCalendar     | `range-calendar/report.md`      | `qa_range_calendar`      |
| ThemeProvider     | `theme-provider/report.md`      | `qa_theme_provider`      |
| IconButton        | `icon-button/report.md`         | `qa_icon_button`         |
| AppBar            | `app-bar/report.md`             | `qa_app_bar`             |
| Dialog            | `dialog/report.md`              | `qa_dialog`              |
| DialogTitle       | `dialog-title/report.md`        | `qa_dialog_title`        |
| DialogContent     | `dialog-content/report.md`      | `qa_dialog_content`      |
| DialogContentText | `dialog-content-text/report.md` | `qa_dialog_content_text` |
| DialogActions     | `dialog-actions/report.md`      | `qa_dialog_actions`      |
| List              | `list/report.md`                | `qa_list`                |
| ListItem          | `list-item/report.md`           | `qa_list_item`           |
| Checkbox          | `checkbox/report.md`            | `qa_checkbox`            |
| Switch            | `switch/report.md`              | `qa_switch`              |
| Slider            | `slider/report.md`              | `qa_slider`              |
| Radio             | `radio/report.md`               | `qa_radio`               |
| RadioGroup        | `radio-group/report.md`         | `qa_radio_group`         |
| Avatar            | `avatar/report.md`              | `qa_avatar`              |
| Badge             | `badge/report.md`               | `qa_badge`               |
| TextField         | `text-field/report.md`          | `qa_text_field`          |
| Autocomplete      | `autocomplete/report.md`        | `qa_autocomplete`        |
| Popover           | `popover/report.md`             | `qa_popover`             |
| Surface           | `surface/report.md`             | `qa_surface`             |
| Card              | `card/report.md`                | `qa_card`                |
| CardContent       | `card-content/report.md`        | `qa_card_content`        |
| CardActions       | `card-actions/report.md`        | `qa_card_actions`        |
| CardMedia         | `card-media/report.md`          | `qa_card_media`          |
| Shape             | `shape/report.md`               | `qa_shape`               |
| Typography        | `typography/report.md`          | `qa_typography`          |
| Skeleton          | `skeleton/report.md`            | `qa_skeleton`            |
| Divider           | `divider/report.md`             | `qa_divider`             |
| Tooltip           | `tooltip/report.md`             | `qa_tooltip`             |
| Menu              | `menu/report.md`                | `qa_menu`                |

## Unfinished components

CardActionArea stopped after discovery. Its reviewer, `qa_card_action_area`, had not loaded the
fixture or controller or run UI checks. The initial inventory remained intact. Motion and touch
controllers were still pending.

The following components had not started at the checkpoint:

- PopoverClose, Search, SearchBar, Collapsible, ButtonGroup, ButtonGroupButton
- SegmentedButton, ButtonSegment, BottomSheet, SideSheet, Snackbar, LoadingIndicator
- ProgressIndicator, MenuItem, MenuCheckboxItem, MenuRadioItem, MenuRadioGroup, MenuGroup
- MenuDivider, MenuSubmenu, Tabs, TabList, Tab, TabPanel
- NavigationBar, NavigationRail, NavigationDrawer, NavigationItem, Chip, ChipSet
- Toolbar, ToolbarOverflow, DateField, DateRangeField, DatePicker, DateRangePicker
