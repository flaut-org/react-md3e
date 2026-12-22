import {
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  ThemeProvider,
} from '@flaut-travel/react-md3e';

export default function MenuShortcutsPage() {
  return (
    <ThemeProvider>
      <main>
        {['Ctrl+Shift+Alt+N', 'Ctrl+N', undefined].map((shortcut) => (
          <Menu key={shortcut ?? 'none'} trigger={<button type="button">{shortcut ?? 'No shortcut'}</button>}>
            <MenuItem leading="☆" supportingText="Create a fresh document" trailing={shortcut}>
              New document
            </MenuItem>
            <MenuCheckboxItem leading="☰" supportingText="Workspace navigation" trailing={shortcut}>
              Show sidebar
            </MenuCheckboxItem>
            <MenuRadioGroup slotProps={{ root: { 'aria-label': 'Documents' } }}>
              <MenuRadioItem value="open" leading="▣" supportingText="Choose an existing document" trailing={shortcut}>
                Open document
              </MenuRadioItem>
            </MenuRadioGroup>
          </Menu>
        ))}
      </main>
    </ThemeProvider>
  );
}
