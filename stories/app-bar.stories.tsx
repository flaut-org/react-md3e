import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { AppBar, IconButton, Search } from '@flaut-travel/react-md3e';
import { menuIcon, moreIcon, starIcon } from './example-icons';
import { ThemeSwitchingAppBar } from './app-bar/theme-switching-app-bar/theme-switching-app-bar.component';

const navigation = (
  <IconButton
    variant="standard"
    slotProps={{
      root: {
        'aria-label': 'Open navigation',
      },
    }}
  >
    {menuIcon}
  </IconButton>
);
const actions = (
  <>
    <IconButton
      variant="standard"
      slotProps={{
        root: {
          'aria-label': 'Favorite',
        },
      }}
    >
      {starIcon}
    </IconButton>
    <IconButton
      variant="standard"
      slotProps={{
        root: {
          'aria-label': 'More options',
        },
      }}
    >
      {moreIcon}
    </IconButton>
  </>
);
const meta = {
  title: 'Components/AppBar',
  component: AppBar,
  tags: ['autodocs'],
  args: {
    title: 'Your collection',
    position: 'static',
    variant: 'small',
    titleAlign: 'start',
    scrolled: false,
    navigationIcon: navigation,
    actions,
  },
  argTypes: {
    variant: { control: 'select', options: ['search', 'small', 'mediumFlexible', 'largeFlexible'] },
    position: { control: 'select', options: ['static', 'relative', 'sticky', 'fixed', 'absolute'] },
    titleAlign: { control: 'inline-radio', options: ['start', 'center'] },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    navigationIcon: { control: false },
    actions: { control: false },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="story-app-bar">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'Server-compatible MD3 Expressive app bar. Flexible variants replace the older medium/large designs. Scroll elevation is controlled by scrolled; no scroll listener or client theme context is installed. Stories use static positioning unless stated otherwise.',
      },
    },
  },
} satisfies Meta<typeof AppBar>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const Variants: Story = {
  render: (args) => (
    <div className="story-grid">
      {(['small', 'mediumFlexible', 'largeFlexible'] as const).map((variant) => (
        <AppBar {...args} key={variant} variant={variant} title={variant} />
      ))}
    </div>
  ),
};
export const WithSubtitle: Story = {
  render: (args) => (
    <div className="story-grid">
      {(['small', 'mediumFlexible', 'largeFlexible'] as const).map((variant) => (
        <AppBar {...args} key={variant} variant={variant} subtitle="Recently added to your library" />
      ))}
    </div>
  ),
};
export const Centered: Story = { args: { titleAlign: 'center', title: 'Collection' } };
export const Scrolled: Story = { args: { scrolled: true } };
export const ThemeSwitching: Story = {
  render: (_args, context) => (
    <ThemeSwitchingAppBar motionScheme={context.globals.motionScheme === 'standard' ? 'standard' : 'expressive'} />
  ),
};
export const RightToLeft: Story = {
  args: {
    title: 'المكتبة',
    subtitle: 'المجموعات المحفوظة',
    slotProps: {
      root: {
        dir: 'rtl',
      },
    },
  },
};
export const CustomTitle: Story = { args: { children: <strong>Flaut · Discover a new journey</strong> } };
export const SearchAppBar: Story = {
  args: {
    variant: 'search',
    children: (
      <Search label="Search collection">
        <a href="#collection">Explore collection</a>
      </Search>
    ),
  },
};
export const CenteredSearch: Story = {
  args: {
    variant: 'search',
    titleAlign: 'center',
    actions: (
      <IconButton
        variant="standard"
        slotProps={{
          root: {
            'aria-label': 'More options',
          },
        }}
      >
        {moreIcon}
      </IconButton>
    ),
    children: (
      <Search
        label="Search collection"
        leading={null}
        disableClearable
        trailing={
          <IconButton
            variant="standard"
            slotProps={{
              root: {
                'aria-label': 'Voice search',
              },
            }}
          >
            {starIcon}
          </IconButton>
        }
      >
        <a href="#collection">Explore collection</a>
      </Search>
    ),
  },
};
export const ScrolledSearch: Story = { ...SearchAppBar, args: { ...SearchAppBar.args, scrolled: true } };

function ScrollExample() {
  const [scrolled, setScrolled] = useState(false);

  return (
    <div className="story-scroll" onScroll={(event) => setScrolled(event.currentTarget.scrollTop > 0)}>
      <AppBar
        title="Scroll this panel"
        navigationIcon={navigation}
        actions={actions}
        position="sticky"
        scrolled={scrolled}
      />
      <div className="story-scroll-content">Scroll elevation is owned by the application.</div>
    </div>
  );
}

export const Sticky: Story = { render: () => <ScrollExample /> };
export const Collapsing: Story = {
  args: {
    variant: 'largeFlexible',
    subtitle: 'Scroll to collapse',
    scrollBehavior: 'exitUntilCollapsed',
    scrolled: undefined,
    position: 'sticky',
  },
  render: (args) => (
    <div className="story-scroll">
      <AppBar {...args} />
      <div className="story-scroll-content">
        The flexible bar collapses to its compact layout and expands at the start of the content.
      </div>
    </div>
  ),
};
export const QuickReturn: Story = {
  args: { scrollBehavior: 'enterAlways', scrolled: undefined, position: 'sticky' },
  render: (args) => (
    <div className="story-scroll">
      <AppBar {...args} />
      <div className="story-scroll-content">Scroll down to hide the bar, then up to reveal it.</div>
    </div>
  ),
};
export const Pinned: Story = {
  args: { scrollBehavior: 'pinned', scrolled: undefined, position: 'sticky' },
  render: (args) => (
    <div className="story-scroll">
      <AppBar {...args} />
      <div className="story-scroll-content">The bar keeps its size and changes its surface automatically.</div>
    </div>
  ),
};
export const Fixed: Story = {
  render: (args) => (
    <div className="story-fixed">
      <AppBar {...args} position="fixed" />
      <div className="story-scroll-content">Fixed bars require a content offset in the application.</div>
    </div>
  ),
};
