---
'@flaut-travel/react-md3e': major
---

Give ThemeProvider an explicit component API with slots.root and slotProps.root, backed by shared
server-safe slot types and prop composition. Move native attributes, className, style, events and
ref from the top level into slotProps.root. Export ThemeProviderSlots and ThemeProviderSlotProps
from the root and theme-provider entries. Root replacements retain the CSS scope, generated token
styles and component-owned theme attributes without adding hooks or a client boundary.
