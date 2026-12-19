import { NavigationBar, NavigationItem, ThemeProvider } from '@flaut-travel/react-md3e';

const long = ['International destinations', 'Previously saved itineraries', 'Account and preferences'];
const short = ['Home', 'Saved', 'Account', 'Updates', 'Help'];

function destinations(labels: string[]) {
  return labels.map((label) => (
    <NavigationItem key={label} value={label} icon="◇">
      {label}
    </NavigationItem>
  ));
}

export default function NavigationOverflowPage() {
  return (
    <ThemeProvider>
      <main style={{ padding: 16 }}>
        {(['ltr', 'rtl'] as const).map((dir) => (
          <section key={dir} dir={dir}>
            {(['visible', 'hidden'] as const).map((overflow) => (
              <div key={overflow} style={{ inlineSize: 240, overflow }}>
                <NavigationBar
                  defaultValue={long[0]}
                  iconPosition="start"
                  slotProps={{ root: { 'aria-label': `Long ${overflow} ${dir}` } }}
                >
                  {destinations(long)}
                </NavigationBar>
              </div>
            ))}
            <NavigationBar defaultValue="Home" slotProps={{ root: { 'aria-label': `Five ${dir}` } }}>
              {destinations(short)}
            </NavigationBar>
            <NavigationBar defaultValue="Home" slotProps={{ root: { 'aria-label': `Three ${dir}` } }}>
              {destinations(short.slice(0, 3))}
            </NavigationBar>
          </section>
        ))}
      </main>
    </ThemeProvider>
  );
}
