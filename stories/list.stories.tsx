import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Avatar, List, ListItem, Button } from '@flaut-travel/react-md3e';
import type { ReadOnlyListProps } from '@flaut-travel/react-md3e';
import { starIcon } from './example-icons';
import {
  ExpandableExample,
  MultiActionExample,
  SingleActionExample,
} from './list/action-examples/action-examples.component';

type ListStoryArgs = Pick<ReadOnlyListProps, 'variant' | 'disablePadding'>;

const meta = {
  title: 'Components/List',
  component: List,
  tags: ['autodocs'],
  args: { variant: 'segmented', disablePadding: false },
  argTypes: {
    variant: { control: 'inline-radio', options: ['standard', 'segmented'] },
  },
  decorators: [
    (Story) => (
      <div className="story-list">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component:
          'MD3 Expressive list with static rows, primary button/link actions, independent controls, nested controlled/uncontrolled expansion and selectable listboxes. Base UI owns button/disclosure/selection primitives; styles and ripple use compiled CSS and inherited themes. Expansion is an inline web adaptation; full-screen container-transform/Figma parity is not claimed.',
      },
    },
  },
} satisfies Meta<ListStoryArgs>;

export default meta;
type Story = StoryObj<ListStoryArgs>;
export const Playground: Story = {
  render: (args) => (
    <List {...args}>
      <ListItem primary="Your journeys" leading={starIcon} />
      <ListItem primary="Travel inspiration" secondary="Discover somewhere new" leading={starIcon} />
      <ListItem
        primary="Saved collection"
        secondary="Journeys worth returning to, with supporting text that can wrap over more than one line."
        lines={3}
        leading={starIcon}
        trailing="12"
      />
    </List>
  ),
};
export const Standard: Story = { ...Playground, args: { variant: 'standard' } };
export const OneTwoThreeLines: Story = { ...Playground };
export const MediaAndOverline: Story = {
  render: (args) => (
    <List {...args}>
      <ListItem
        overline="Favorite destination"
        primary="Lisbon"
        secondary="Portugal"
        leading={<Avatar>L</Avatar>}
        leadingKind="avatar"
        trailing="3 days"
      />
      <ListItem
        primary="Helsinki"
        secondary="Explore the harbor"
        leadingKind="image"
        leading={
          <svg viewBox="0 0 56 56">
            <rect width="56" height="56" fill="#91b5ce" />
            <path d="M0 40 24 12l32 28v16H0" fill="#35596b" />
          </svg>
        }
      />
      <ListItem
        primary="A weekend away"
        secondary="Watch the travel guide"
        leadingKind="video"
        leading={
          <svg viewBox="0 0 100 56">
            <rect width="100" height="56" fill="#beabda" />
            <path d="m42 16 20 12-20 12z" fill="#473660" />
          </svg>
        }
      />
    </List>
  ),
};
export const SingleSelect: Story = {
  render: (args) => (
    <List
      {...args}
      selectionMode="single"
      defaultValue="en"
      slotProps={{
        root: {
          'aria-label': 'Language',
        },
      }}
    >
      <ListItem value="en" primary="English" leading="🇬🇧" />
      <ListItem value="es" primary="Español" leading="🇪🇸" />
      <ListItem value="fr" primary="Français" leading="🇫🇷" />
      <ListItem value="de" primary="Deutsch" leading="🇩🇪" disabled />
    </List>
  ),
};
export const MultipleSelect: Story = {
  render: (args) => (
    <List
      {...args}
      selectionMode="multiple"
      defaultValue={['nature']}
      controlPosition="start"
      slotProps={{
        root: {
          'aria-label': 'Travel interests',
        },
      }}
    >
      <ListItem value="nature" primary="Nature" secondary="Trails, parks and open skies" />
      <ListItem value="food" primary="Food" secondary="Local flavors and markets" />
      <ListItem value="museums" primary="Museums" secondary="Art, history and discovery" />
    </List>
  ),
};
export const ReadOnlySelection: Story = {
  render: (args) => (
    <List
      {...args}
      selectionMode="single"
      defaultValue="fr"
      readOnly
      slotProps={{
        root: {
          'aria-label': 'Saved language',
        },
      }}
    >
      <ListItem value="en" primary="English" />
      <ListItem value="fr" primary="Français" />
    </List>
  ),
};
export const Disabled: Story = {
  render: (args) => (
    <List
      {...args}
      selectionMode="multiple"
      defaultValue={['nature']}
      disabled
      slotProps={{
        root: {
          'aria-label': 'Unavailable interests',
        },
      }}
    >
      <ListItem value="nature" primary="Nature" />
      <ListItem value="food" primary="Food" />
    </List>
  ),
};
export const RightToLeft: Story = {
  render: (args) => (
    <List
      {...args}
      selectionMode="single"
      defaultValue="ar"
      slotProps={{
        root: {
          'dir': 'rtl',
          'aria-label': '\u0627\u0644\u0644\u063A\u0629',
        },
      }}
    >
      <ListItem value="ar" primary="العربية" />
      <ListItem value="en" primary="English" />
    </List>
  ),
};

function ControlledExample() {
  const [value, setValue] = useState('EUR');

  return (
    <>
      <List
        selectionMode="single"
        value={value}
        onValueChange={setValue}
        selectionIndicator="checkmark"
        slotProps={{
          root: {
            'aria-label': 'Currency',
          },
        }}
      >
        <ListItem value="EUR" primary="Euro" secondary="EUR" leading="€" />
        <ListItem value="USD" primary="US dollar" secondary="USD" leading="$" />
        <ListItem value="UAH" primary="Ukrainian hryvnia" secondary="UAH" leading="₴" />
      </List>
      <p>Selected: {value}</p>
      <Button
        variant="text"
        slotProps={{
          root: {
            onClick: () => setValue('USD'),
          },
        }}
      >
        Select USD from code
      </Button>
    </>
  );
}

export const Controlled: Story = { render: () => <ControlledExample /> };
export const SingleAction: Story = { render: (args) => <SingleActionExample variant={args.variant} /> };
export const SingleActionNavigation: Story = {
  render: (args) => (
    <List {...args}>
      <ListItem primary="Explore Lisbon" action={{ href: '#lisbon' }} />
      <ListItem primary="Explore Porto" action={{ href: '#porto' }} />
    </List>
  ),
};
export const MultiAction: Story = { render: (args) => <MultiActionExample variant={args.variant} /> };
export const Expandable: Story = { render: (args) => <ExpandableExample variant={args.variant} /> };
export const NestedExpandable: Story = { render: (args) => <ExpandableExample variant={args.variant} nested /> };
export const ControlledExpansion: Story = { render: (args) => <ExpandableExample variant={args.variant} controlled /> };
