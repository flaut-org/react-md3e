import { Button, Chip, NavigationBar, NavigationItem, Shape, Slider, Switch } from '@flaut-travel/react-md3e';
import { createTheme } from '@flaut-travel/react-md3e/theme';
import { version } from '@flaut-travel/react-md3e/package.json';
import { categories, components } from '@/lib/catalog';
import { CodeBlock } from '@/ui/code-block';
import { CopyButton } from '@/ui/copy-button';
import { Icon } from '@/ui/icon';
import { RouterLink } from '@/ui/router-link';
import { ComposeExample, ThemePreview } from './home/playground';
import s from './home/home.module.css';

const channel = version.split('-')[1]?.split('.')[0];
const install = `npm install @flaut-travel/react-md3e${channel ? `@${channel}` : ''}`;

const snippet = `import { Button, Surface } from '@flaut-travel/react-md3e';

export default function AccountBanner() {
  return (
    <Surface color="surfaceContainerLow" shape="extraLarge">
      <Button href="/account" size="medium">
        View account
      </Button>
    </Surface>
  );
}`;

const features = [
  [
    'dns',
    'React Server Components',
    'Render layouts, typography, and surfaces on the server. Interactive controls hydrate in the browser.',
  ],
  [
    'css',
    'Build-time CSS',
    'Import a component to load its compiled styles. No client-side style engine or compiler plugin is required.',
  ],
  [
    'accessibility_new',
    'Accessible interactions',
    'Base UI handles keyboard navigation and focus. Components respect reduced motion and forced colors.',
  ],
  [
    'palette',
    'Customizable themes',
    'Choose seed colors, contrast, typography, and motion. Apply your theme with ThemeProvider or a stylesheet.',
  ],
  [
    'code_blocks',
    'Familiar React APIs',
    'Use typed props, slots, and refs to customize native elements without replacing the behavior of a component.',
  ],
] as const;

function themeVariables(seed: `#${string}`) {
  const { cssVariables } = createTheme({ sourceColor: seed });

  return {
    seed,
    colors: Object.fromEntries(Object.entries(cssVariables).filter(([key]) => key.startsWith('--md-sys-color-'))),
  };
}

const palettes = [
  themeVariables('#6750A4'),
  themeVariables('#006C55'),
  themeVariables('#A03658'),
  themeVariables('#1658AC'),
];
const standardMotion = Object.fromEntries(
  Object.entries(createTheme({ motionScheme: 'standard' }).cssVariables).filter(([key]) =>
    key.startsWith('--md-sys-motion-spring-'),
  ),
);

function Hero() {
  return (
    <section className={s.hero}>
      <div className={s.lead}>
        <span className={s.eyebrow}>
          <Icon name="auto_awesome" size={16} /> React 19 &amp; Material 3 Expressive
        </span>
        <h1>Material Design 3 Expressive for React</h1>
        <p>
          Build expressive interfaces with React components, precompiled CSS, and native support for React Server
          Components.
        </p>
        <div className={s.ctas}>
          <Button component={RouterLink} href="/getting-started/" startIcon={<Icon name="rocket_launch" size={20} />}>
            Get started
          </Button>
          <Button component={RouterLink} href="/components/" variant="tonal">
            Explore components
          </Button>
        </div>
        <div className={s.install}>
          <span aria-hidden="true">$</span>
          <code>{install}</code>
          <CopyButton text={install} />
        </div>
      </div>
      <ThemePreview palettes={palettes} standardMotion={standardMotion} />
    </section>
  );
}

const examples = [
  {
    slug: 'button',
    title: 'Button',
    detail: 'Filled, tonal, elevated, outlined, and text variants with shape morphing.',
    preview: (
      <>
        {(['filled', 'tonal', 'outlined'] as const).map((variant) => (
          <Button key={variant} component={RouterLink} variant={variant} href="/components/button/#variants">
            {variant.charAt(0).toUpperCase() + variant.slice(1)}
          </Button>
        ))}
      </>
    ),
  },
  {
    slug: 'split-button',
    title: 'SplitButton',
    detail: 'Pair a primary action with a menu of related choices.',
    preview: <ComposeExample />,
  },
  {
    slug: 'switch',
    title: 'Switch & Slider',
    detail: 'Toggle a setting or adjust a value with a pointer, touch, or keyboard.',
    preview: (
      <>
        <div className={s.switches}>
          <Switch
            defaultChecked
            checkedIcon={<Icon name="check" size={16} />}
            slotProps={{ root: { 'aria-label': 'Notifications' } }}
          />
          <Switch slotProps={{ root: { 'aria-label': 'Vibration' } }} />
        </div>
        <Slider defaultValue={66} slotProps={{ root: { 'aria-label': 'Volume' } }} />
      </>
    ),
  },
  {
    slug: 'chip',
    title: 'Chip',
    detail: 'Assist, filter, input, and suggestion chips for compact choices.',
    preview: (
      <>
        <Chip kind="filter" defaultSelected label="Actions" />
        <Chip kind="filter" label="Inputs" />
        <Chip kind="filter" label="Navigation" />
      </>
    ),
  },
  {
    slug: 'navigation',
    title: 'NavigationBar',
    detail: 'Group destinations in navigation bars, rails, and drawers.',
    preview: (
      <NavigationBar
        defaultValue="home"
        iconPosition="top"
        slotProps={{ root: { 'aria-label': 'Navigation example' } }}
      >
        <NavigationItem component={RouterLink} href="/" value="home" icon={<Icon name="home" size={20} />}>
          Home
        </NavigationItem>
        <NavigationItem
          component={RouterLink}
          href="/components/"
          value="catalog"
          icon={<Icon name="widgets" size={20} />}
        >
          Catalog
        </NavigationItem>
        <NavigationItem component={RouterLink} href="/theming/" value="theme" icon={<Icon name="palette" size={20} />}>
          Themes
        </NavigationItem>
      </NavigationBar>
    ),
  },
  {
    slug: 'shape',
    title: 'Shape',
    detail: 'Material 3 Expressive cookies, flowers, clovers, arches, and soft bursts.',
    preview: (
      <>
        <Shape variant="cookie7Sided" size="small" color="primary" />
        <Shape variant="clover4Leaf" size="small" color="tertiary" />
        <Shape variant="arch" size="small" color="secondary" />
      </>
    ),
  },
];

function Examples() {
  return (
    <section className={s.examples} aria-labelledby="explore">
      <div className={s.galleryHeader}>
        <div>
          <h2 id="explore">Explore components</h2>
          <p>
            {components.length} React component families across {categories.length} Material 3 categories.
          </p>
        </div>
        <Button
          component={RouterLink}
          href="/components/"
          variant="outlined"
          endIcon={<Icon name="arrow_forward" size={18} />}
        >
          View all components
        </Button>
      </div>
      <div className={s.gallery}>
        {examples.map(({ title, slug, detail, preview }) => (
          <article key={slug} className={s.card}>
            <div className={s.preview} data-example={slug}>
              {preview}
            </div>
            <div className={s.caption}>
              <h3>
                {slug === 'switch' ? (
                  <>
                    <RouterLink href="/components/switch/">Switch</RouterLink> &amp;{' '}
                    <RouterLink href="/components/slider/">Slider</RouterLink>
                  </>
                ) : (
                  <RouterLink href={`/components/${slug}/`}>{title}</RouterLink>
                )}
              </h3>
              <p>{detail}</p>
              <Icon name="arrow_forward" size={20} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ColorRoles() {
  return (
    <section id="theming" className={s.theming}>
      <RouterLink href="/theming/" className={s.band}>
        <div className={s.bandTitle}>
          <span>Material 3 Expressive</span>
          <h2>Tonal hierarchy, dynamic color, and expressive geometry</h2>
          <p>
            Start with one seed color to generate light and dark palettes. Set corner radii and motion independently in
            the theme builder.
          </p>
        </div>
        <div className={s.swatches}>
          <div>
            Primary<code>role: primary</code>
          </div>
          <div>
            Primary Container<code>tonal fill</code>
          </div>
          <div>
            Secondary<code>nav &amp; chips</code>
          </div>
          <div>
            Tertiary<code>accent</code>
          </div>
        </div>
      </RouterLink>
    </section>
  );
}

function Guides() {
  return (
    <section id="guides" className={s.guides}>
      <div className={s.lead}>
        <h2>Built for React Server Components &amp; build-time CSS</h2>
        <p>
          Import components directly into Next.js Server Components. Your bundler includes the styles for the components
          you use.
        </p>
        <CodeBlock title="app/page.tsx · Server Component" code={snippet} />
      </div>
      <div className={s.features}>
        {features.map(([icon, title, description]) => (
          <div key={icon} className={s.feature}>
            <Icon name={icon} size={24} />
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main id="main" className={s.home}>
      <Hero />
      <Examples />
      <ColorRoles />
      <Guides />
    </main>
  );
}
