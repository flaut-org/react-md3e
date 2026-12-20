# Internal helpers

Keep these modules out of public exports. Separate pure helpers from browser hooks so server components
can import them without adding a client boundary.

- [Slots](slots/README.md) define native prop types, merge props and refs, and adapt composed elements.
- [Hooks](hooks/README.md) handle React state, browser subscriptions, and interaction.
- [Breakpoints](breakpoints.ts) define default widths for both theme generation and picker capability queries.
  Pickers can read the defaults without importing the generator.
- [Indicators](indicators/) share range logic between LoadingIndicator and ProgressIndicator.
- [Ripple](ripple/) and [selection controls](selection-control/) keep shared styles separate from hooks.

For shared React components, follow the [component ownership rules](../../../../docs/component-structure.md).
