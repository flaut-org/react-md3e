---
'@flaut-travel/react-md3e': minor
---

Add the RSC-compatible InitColorSchemeScript bootstrap and an explicit inheriting ThemeProvider
color scheme. Saved document preferences can take effect before hydration without a client theme
provider, while independent nested system/light/dark scopes retain their existing behavior.
