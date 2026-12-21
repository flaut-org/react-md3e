import { readFileSync } from 'node:fs';
import path from 'node:path';
import { RouterLink as Link } from '@/ui/router-link';
import { version } from '@flaut-travel/react-md3e/package.json';
import { Tab, TabList, TabPanel, Tabs } from '@flaut-travel/react-md3e/tabs';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { CodeBlock } from '@/ui/code-block';
import { CopyButton } from '@/ui/copy-button';
import { DocumentLayout } from '@/ui/document-layout';
import { Icon } from '@/ui/icon';
import guide from '@/ui/guide.module.css';
import { SaveTrip } from './save-trip';
import styles from './getting-started.module.css';

export const metadata = {
  title: 'Getting started',
  description: 'Install react-md3e, build a toggle button, and apply a Material 3 theme in a React 19 app.',
};

const headings = [
  { id: 'installation', title: 'Installation' },
  { id: 'first-component', title: 'Your first component' },
  { id: 'theming', title: 'Apply a theme' },
  { id: 'nextjs', title: 'Next.js integration' },
  { id: 'next-steps', title: 'Next steps' },
];

const channel = version.split('-')[1]?.split('.')[0];
const packageSpec = `@flaut-travel/react-md3e${channel ? `@${channel}` : ''}`;
const managers = ['npm', 'pnpm', 'yarn', 'bun'];
const buttonCode = readFileSync(path.join(process.cwd(), 'app/getting-started/save-trip.tsx'), 'utf8').trimEnd();
const theme = createTheme({ sourceColor: '#006c55' });
const themeCode = `import { createTheme } from '@flaut-travel/react-md3e/theme';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { SaveTrip } from './save-trip';

const theme = createTheme({ sourceColor: '${theme.sourceColor}' });

export default function Page() {
  return (
    <ThemeProvider theme={theme} colorScheme="inherit">
      <SaveTrip />
    </ThemeProvider>
  );
}`;

function InstallCommand() {
  return (
    <Tabs defaultValue="npm" slotProps={{ root: { className: styles.install } }}>
      <TabList selectionFollowsFocus slotProps={{ root: { 'aria-label': 'Package manager' } }}>
        {managers.map((manager) => (
          <Tab key={manager} value={manager}>
            {manager}
          </Tab>
        ))}
      </TabList>
      {managers.map((manager) => {
        const command = `${manager} ${manager === 'npm' ? 'install' : 'add'} ${packageSpec}`;

        return (
          <TabPanel key={manager} value={manager}>
            <div className={styles.command}>
              <pre>
                <code>{command}</code>
              </pre>
              <CopyButton text={command} label="Copy command" />
            </div>
          </TabPanel>
        );
      })}
    </Tabs>
  );
}

export default function GettingStarted() {
  return (
    <DocumentLayout headings={headings} next={{ title: 'Button', href: '/components/button/' }}>
      <header className={guide.intro}>
        <nav className={guide.crumbs} aria-label="Breadcrumb">
          <Link href="/guides/">Guides</Link>
          <Icon name="chevron_right" size={16} />
          <span aria-current="page">Getting started</span>
        </nav>
        <h1>Getting started</h1>
        <p>Build a toggle button for a travel app, then change its colors with a Material 3 theme.</p>
      </header>
      <section className="prose">
        <h2 id="installation">Installation</h2>
        <p>
          Start with a project that uses React 19 and React DOM 19. Choose your package manager and run the command in
          your application directory.
        </p>
        <InstallCommand />
        <p>
          Next.js and Vite load the compiled CSS when you import a component. You can use the default colors without a
          theme provider.
        </p>
      </section>
      <section className="prose">
        <h2 id="first-component">Your first component</h2>
        <p>
          Create <code>save-trip.tsx</code> next to your page. Render <code>&lt;SaveTrip /&gt;</code> on the page. Press{' '}
          <strong>Save trip</strong> to select the button. Press it again to clear the selection.
        </p>
        <div className={styles.example}>
          <div className={styles.preview}>
            <SaveTrip />
          </div>
          <CodeBlock code={buttonCode} title="save-trip.tsx" />
        </div>
        <p>
          The <code>selected</code> prop controls the appearance and <code>aria-pressed</code> state.{' '}
          <Link href="/slots/button/">Button slots</Link> let you pass native attributes and handlers to a specific
          element. Here, <code>slotProps.root.onClick</code> handles activation on the button itself.
        </p>
      </section>
      <section className="prose">
        <h2 id="theming">Apply a theme</h2>
        <p>
          In a Server Component, call <code>createTheme</code> with a seed color. Wrap the button in{' '}
          <code>ThemeProvider</code> to apply the new palette to that part of the page.
        </p>
        <div className={styles.example}>
          <ThemeProvider theme={theme} colorScheme="inherit" slotProps={{ root: { className: styles.preview } }}>
            <SaveTrip />
          </ThemeProvider>
          <CodeBlock code={themeCode} title="app/page.tsx" />
        </div>
        <p>
          The button now uses a green palette. The <code>inherit</code> setting follows the color scheme of the page. If
          your app has no server rendering,{' '}
          <Link href="/guides/theming/#export-a-custom-theme-as-build-time-css">export the theme as CSS</Link> during
          the build instead.
        </p>
      </section>
      <section className="prose">
        <h2 id="nextjs">Next.js integration</h2>
        <p>
          With the App Router, put both files in <code>app/</code>. Keep <code>&apos;use client&apos;</code> in{' '}
          <code>save-trip.tsx</code> for state and event handling. Leave the page and theme generator on the server.
        </p>
        <p>
          The examples import component subpaths, which work with both Turbopack and Webpack. If you use Webpack and
          import from the package root, enable{' '}
          <Link href="/guides/css-loading/#nextjs-webpack-root-imports">package import optimization</Link> to exclude
          unrelated styles.
        </p>
      </section>
      <section className="prose">
        <h2 id="next-steps">Next steps</h2>
        <ul>
          <li>
            <Link href="/components/">Browse components</Link> and try interactive examples.
          </li>
          <li>
            <Link href="/theming/">Create a palette</Link> and export your theme.
          </li>
          <li>
            <Link href="/guides/customization/">Customize a component</Link> with classes and CSS variables.
          </li>
        </ul>
      </section>
    </DocumentLayout>
  );
}
