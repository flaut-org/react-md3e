import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link, Typography } from '@flaut-travel/react-md3e';

const meta = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
  args: {
    children: 'Explore destinations',
    underline: 'always',
    variant: 'inherit',
    color: 'primary',
    slotProps: { root: { href: '#link-example-target' } },
  },
  argTypes: {
    underline: { control: 'select', options: ['always', 'hover', 'none'] },
    color: { control: 'select', options: ['primary', 'secondary', 'tertiary', 'onSurface', 'inherit'] },
    variant: { control: 'select', options: ['inherit', 'bodyLarge', 'bodyMedium', 'titleMedium', 'labelLarge'] },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Native anchor navigation with Material 3 theme colors and inherited typography. Familiar underline and component props; native href, events and ref belong in slotProps.root. Link is server-compatible and loads precompiled CSS automatically.',
      },
    },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Underlines: Story = {
  render: () => (
    <main className="example-stack">
      <Typography component="h1" variant="headlineMedium">
        Link underline styles
      </Typography>
      {(['always', 'hover', 'none'] as const).map((underline) => (
        <Typography key={underline} component="p" variant="bodyLarge">
          <Link underline={underline} slotProps={{ root: { href: '#link-example-target' } }}>
            {underline} underline
          </Link>
        </Typography>
      ))}
      <p id="link-example-target">Destination</p>
    </main>
  ),
};
export const Inherited: Story = {
  render: () => (
    <Typography component="p" variant="titleLarge" color="tertiary">
      Travel ideas <Link slotProps={{ root: { href: '#destinations' } }}>from your city</Link> and{' '}
      <Link color="inherit" slotProps={{ root: { href: '#dates' } }}>
        flexible dates
      </Link>
      .
    </Typography>
  ),
};
export const Button: Story = {
  render: () => (
    <Link component="button" slotProps={{ root: { onClick: () => undefined } }}>
      Show route details
    </Link>
  ),
};
export const RightToLeft: Story = {
  args: { children: 'ابحث عن رحلتك القادمة', slotProps: { root: { href: '#destinations', dir: 'rtl' } } },
};
