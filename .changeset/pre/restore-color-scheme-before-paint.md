---
'@flaut-travel/react-md3e': major
---

Add the RSC-compatible InitColorSchemeScript bootstrap and an explicit inheriting ThemeProvider
color scheme. Saved document preferences can take effect before hydration without a client theme
provider, while independent nested system/light/dark scopes retain their existing behavior.

BREAKING CHANGE: `ThemeProviderOwnerState.colorScheme` is now `ColorSchemeScope`, including `inherit`.
Existing `slotProps.root` callbacks that assign this value to `ColorSchemePreference` need to use
`ColorSchemeScope` for scope-local values/helper parameters, or explicitly narrow out `inherit` before
using a stored preference. This affects the exported owner-state type even if a particular provider
never uses `inherit`. `ColorSchemePreference` remains `light | dark | system`; inherited scopes are
not silently mapped to `system`. See the callback migration in `docs/theming.md`.

Keep nonce-related hydration diagnostics scoped to the nonced bootstrap script for supported early
React 19 releases; unrelated and non-nonced configuration mismatches are not suppressed.
