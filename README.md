# Independent react-md3e UI QA evidence

Audit started 2026-11-28 against [7d51532e4ab8](https://github.com/flaut-org/react-md3e/commit/7d51532e4ab8785c9ccca063079a47de7272f435). This dedicated evidence branch contains diagnostic consumer fixtures, pre-test inventories, independent reports, screenshots, native-frame/video evidence and raw observations. It is separate from the product branch and contains no product fixes or approved visual baselines.

[Component catalog](test-results/ui-review/2026-11-28/catalog/catalog.md) · [Audit progress](test-results/ui-review/2026-11-28/catalog/audit-state.json) · [Audit execution contract](test-results/ui-review/2026-11-28/orchestration/agent-brief.md)

All PASS claims are scoped to actually executed checks. UNVERIFIED scenarios, source-access limitations, emulated devices and unresolved anomalies remain explicit in individual reports. Images used in Issues are pinned to their immutable evidence commit.

Publication preserves independently viewed component captures, directly referenced finding images, selected readable official-source excerpts, native recordings and raw observations. Explicit local-only whole-reference images are retained locally with their exact official URLs and source facts recorded. Redundant uninspected individual capture frames are retained locally; viewed contact sheets and source recordings provide the durable visual evidence. Full external-source downloads are also retained locally; exact official URLs and revisions remain in reports. The exclusion manifest records these publication choices.

For reproduction, use a checkout of the audited source, install its pinned toolchain/dependencies, build the public package, and retrieve the relevant diagnostic directory from this branch at the same relative path. The diagnostic Vite config in orchestration serves the repository root. Read each independent report for its exact commands and environment; this evidence-only branch is not a buildable product checkout.

## Complete audit and verified backlog

All 77 public React components were independently audited. The 228 reviewed source findings were consolidated into 129 individually verified GitHub Issues.

[Full Russian report: component results, every Issue, categories, severity, methodology and limitations](test-results/ui-review/2026-11-28/consolidated-report.ru.md) · [Creation and verification journal](test-results/ui-review/2026-11-28/catalog/created-issues.json) · [Final backlog verification](test-results/ui-review/2026-11-28/catalog/final-backlog-verification.json)
