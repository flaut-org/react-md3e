import { Menu, MenuRadioGroup, MenuRadioItem, ThemeProvider } from '@flaut-travel/react-md3e';

export default function MenuFocusPage() {
  return (
    <main>
      {(['light', 'dark'] as const).map((scheme) => (
        <ThemeProvider key={scheme} colorScheme={scheme}>
          {(['standard', 'vibrant'] as const).map((variant) => (
            <Menu
              key={variant}
              variant={variant}
              trigger={
                <button type="button">
                  {scheme} {variant}
                </button>
              }
            >
              <MenuRadioGroup label="Order" defaultValue="Alpha">
                {['Alpha', 'Beta', 'Gamma'].map((value) => (
                  <MenuRadioItem key={value} value={value} closeOnClick={false}>
                    {value}
                  </MenuRadioItem>
                ))}
              </MenuRadioGroup>
            </Menu>
          ))}
        </ThemeProvider>
      ))}
    </main>
  );
}
