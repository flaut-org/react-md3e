# Post-observation amendment A1

Mechanically recorded 2026-11-28T23:28:14.269Z. Original inventory remains immutable.

Initial WebKit checks retained in audit-results.json: DA-05 Tab assumptions failed (focus ids blank); Space then changed a bare input, making downstream cancel/form counts invalid. WebKit parent nested close restored focus to an earlier body button, while the action row remained visible. Competing causes: wrapper focus interception vs WebKit native button pointer/tab preference vs parent focus behavior; no disposition yet.

Planned discriminating controls before rerun: compare equivalent bare native button form with DialogActions; explicit focus before Enter/Space; actual Tab and Option+Tab from fresh pointer-first/keyboard-first entry; observe activeElement immediately after pointer click, then nested open/close with explicit keyboard-focused opener. DA-05 expected outcome refined only to preserve the user agent's equivalent native Tab model; native Tab must not be intercepted by this passive wrapper. The initial unconditional Tab-to-each-button assumption is an open platform oracle error, not silently converted to PASS. DA-07 nested opener restoration can only be attributed if opener actually received focus before opening; otherwise inspect parent control and retain original observation.

DA-08 react-server check uses direct built static module because raw Node does not interpret client-reference directives in the public mixed Dialog/root barrel; ordinary SSR still imports public root/subpath. Production Next proves server-authored public composition at /dialog; standalone hydration separately required. No extra product behavior contract added.
