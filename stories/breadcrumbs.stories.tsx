import type { Meta, StoryObj } from '@storybook/react-vite';
import { Breadcrumbs, Card, CardContent, Button } from '@flaut-travel/react-md3e';

const destinations = (
  <>
    <Button variant="text" href="#home">
      Home
    </Button>
    <Button variant="text" href="#destinations">
      Destinations
    </Button>
    <span aria-current="page">Kyiv</span>
  </>
);

const meta = {
  title: 'Components/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  args: { children: destinations, wrap: true, slotProps: { root: { 'aria-label': 'Page hierarchy' } } },
  parameters: {
    docs: {
      description: {
        component:
          'Server-compatible Material You web adaptation: native hierarchical navigation, composed Button navigation and actions without underlines, decorative RTL-aware separators and wrapping or local scrolling. Native attributes belong in semantic slots; current-page ARIA belongs to the child link or label.',
      },
    },
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const CustomSeparator: Story = { args: { separator: '/' } };
export const WithIcons: Story = {
  render: () => (
    <Breadcrumbs slotProps={{ root: { 'aria-label': 'Icon hierarchy' } }}>
      <Button variant="text" href="#home" slotProps={{ root: { 'aria-label': 'Home' } }}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="m12 3 9 8h-3v10h-5v-6h-2v6H6V11H3Z" />
        </svg>
      </Button>
      <Button variant="text" href="#destinations">
        Destinations
      </Button>
      <span aria-current="page">Kyiv</span>
    </Breadcrumbs>
  ),
};
export const LongTrail: Story = {
  render: () => (
    <div style={{ maxInlineSize: 340 }}>
      <Breadcrumbs slotProps={{ root: { 'aria-label': 'Long page hierarchy' } }}>
        <Button variant="text" href="#home">
          Home
        </Button>
        <Button variant="text" href="#explore">
          Explore destinations
        </Button>
        <Button variant="text" href="#europe">
          Europe and neighboring regions
        </Button>
        <span aria-current="page">An extraordinarily long destination name for a family holiday</span>
      </Breadcrumbs>
    </div>
  ),
};
export const SingleRow: Story = {
  render: () => (
    <div style={{ maxInlineSize: 320 }}>
      <Breadcrumbs wrap={false} slotProps={{ root: { 'aria-label': 'Scrollable page hierarchy' } }}>
        <Button variant="text" href="#home">
          Home
        </Button>
        <Button variant="text" href="#explore">
          Explore destinations
        </Button>
        <Button variant="text" href="#europe">
          Europe and neighboring regions
        </Button>
        <Button variant="text" href="#kyiv" slotProps={{ root: { 'aria-current': 'page' } }}>
          Kyiv
        </Button>
      </Breadcrumbs>
    </div>
  ),
};
export const RightToLeft: Story = {
  args: {
    slotProps: { root: { 'dir': 'rtl', 'aria-label': 'مسار التنقل' } },
    children: [
      <Button key="home" variant="text" href="#home">
        الرئيسية
      </Button>,
      <Button key="places" variant="text" href="#destinations">
        الوجهات
      </Button>,
      <span key="page" aria-current="page">
        القدس
      </span>,
    ],
  },
};
export const InCard: Story = {
  render: () => (
    <Card>
      <CardContent>
        <Breadcrumbs>{destinations}</Breadcrumbs>
      </CardContent>
    </Card>
  ),
};

export const Actions: Story = {
  render: () => (
    <Breadcrumbs slotProps={{ root: { 'aria-label': 'Action hierarchy' } }}>
      <Button variant="text" slotProps={{ root: { onClick: () => undefined } }}>
        Choose destination
      </Button>
      <Button variant="text" href="#home">
        Home
      </Button>
      <Button variant="text" disabled>
        Unavailable
      </Button>
      <span aria-current="page">Current page</span>
    </Breadcrumbs>
  ),
};
