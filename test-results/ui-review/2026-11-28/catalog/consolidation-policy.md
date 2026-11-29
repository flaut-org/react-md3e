# Backlog consolidation rules

- Preserve every independent raw finding. Record create / merge / existing-issue duplicate /
  non-actionable or disproven disposition explicitly; do not silently drop an anomaly.
- Confirmed means a credible explicit/derived invariant was violated with adequate observation,
  independent of whether the exact implementation root cause is known. Unresolved expectation,
  attribution or evidence remains an investigation. Proposals are not demonstrated runtime failures.
- Group findings only when they represent the same actionable shared mechanism. List actual evidenced
  components, retain each independent report and evidence, and distinguish any untested likely impact.
  Similar appearance alone does not establish common cause. Distinct fixes remain separate Issues.
- Check existing open and closed GitHub Issues again after the entire catalog reports, before creation.
  The initial GitHub inventory was empty; that is not a guarantee against concurrent new Issues.
- Use the existing type/area/component/priority/status labels. Do not invent component labels for
  every exported composition part; body fields and existing semantic-family labels identify scope.
- Documentation contradictions may be confirmed API inconsistencies and use type: documentation.
  Documented partial support can be a missing-feature proposal; it is not automatically a regression.
- Severity describes user impact and confidence stays separate. Priority is a release-planning label,
  not a claim that an optional API gap is a bug. Retain original reviewer severity unless a recorded
  consolidation rationale justifies a change. Avoid unsupported global accessibility/conformance claims.
- Every Issue uses every heading from .github/ISSUE_TEMPLATE/ui-qa-audit.md. Defects need concrete
  reproduction/captured transient; optional proposals may use a concrete use case instead.
- Inline only relevant, actually inspected diagnostic screenshots/contact sheets/native frames.
  Link useful raw geometry/event data and fixtures. Publish in a dedicated GitHub evidence branch,
  pin all Issue evidence to an immutable commit, then verify exact bytes via public URLs.
- No product fixes, test edits, baseline updates, threshold changes or human baseline signoff.
  Unexecuted browser/device/AT/visual-baseline/motion/performance scenarios remain UNVERIFIED.
- Resolve diagnostic-cache adequacy controls for Button/TextField before publishing any finding.
  Retain stale fixtures, invalid selectors, early-settlement and mobile-meta errors as execution
  artifacts with corrected controls; they must not become component defects.
