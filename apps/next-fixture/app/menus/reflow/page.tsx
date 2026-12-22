import { Menu, MenuGroup, MenuItem, ThemeProvider } from '@flaut-travel/react-md3e';

const caption = 'Dokumentenfreigabeberechtigungseinstellungen';

export default function MenuReflowPage() {
  return (
    <ThemeProvider>
      <Menu
        trigger={<button type="button">Actions</button>}
        layout="grouped"
        slotProps={{ paper: { style: { width: 240 } } }}
      >
        <MenuGroup label={caption}>
          <MenuItem>{caption}</MenuItem>
          <MenuItem>Export</MenuItem>
          <MenuItem>Save</MenuItem>
        </MenuGroup>
        <MenuGroup label="Other">
          <MenuItem>Close</MenuItem>
        </MenuGroup>
      </Menu>
    </ThemeProvider>
  );
}
