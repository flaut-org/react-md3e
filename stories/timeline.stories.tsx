import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
  Button,
  Typography,
} from '@flaut-travel/react-md3e';
import type { TimelineDotColor } from '@flaut-travel/react-md3e/timeline';

const events = ['Booking confirmed', 'Departure', 'Arrival'];
const colors: TimelineDotColor[] = ['grey', 'primary', 'secondary', 'error', 'info', 'success', 'warning', 'inherit'];

const meta = {
  title: 'Components/Timeline',
  component: Timeline,
  tags: ['autodocs'],
  args: { 'position': 'right', 'aria-label': 'Journey events' },
  argTypes: { position: { control: 'select', options: ['right', 'left', 'alternate', 'alternate-reverse'] } },
  parameters: {
    docs: {
      description: {
        component:
          'MUI-compatible chronological composition using Material 3 colors/type. Seven passive server-compatible parts with compiled CSS; native root props and slots are supported. See docs/components/timeline.md for MUI System/typography compatibility limits.',
      },
    },
  },
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: (args) => (
    <Timeline {...args}>
      {events.map((event, index) => (
        <TimelineItem key={event}>
          <TimelineSeparator>
            <TimelineDot />
            {index < events.length - 1 && <TimelineConnector />}
          </TimelineSeparator>
          <TimelineContent>{event}</TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  ),
};

export const Left: Story = { ...Basic, args: { position: 'left' } };
export const Alternating: Story = { ...Basic, args: { position: 'alternate' } };
export const ReverseAlternating: Story = { ...Basic, args: { position: 'alternate-reverse' } };

export const OppositeContent: Story = {
  render: (args) => (
    <Timeline {...args} position="alternate">
      {events.map((event, index) => (
        <TimelineItem key={event}>
          <TimelineOppositeContent>
            <time>{`${9 + index}:00`}</time>
          </TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineDot color="primary" />
            {index < events.length - 1 && <TimelineConnector />}
          </TimelineSeparator>
          <TimelineContent>{event}</TimelineContent>
        </TimelineItem>
      ))}
    </Timeline>
  ),
};

export const ColorsAndVariants: Story = {
  render: () => (
    <>
      {(['filled', 'outlined'] as const).map((variant) => (
        <Timeline key={variant} aria-label={`${variant} markers`}>
          {colors.map((color, index) => (
            <TimelineItem key={color}>
              <TimelineSeparator>
                <TimelineDot variant={variant} color={color} />
                {index < colors.length - 1 && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>
                {color} — {variant}
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      ))}
    </>
  ),
};

export const RichContent: Story = {
  render: () => (
    <Timeline aria-label="Flight progress" position="alternate">
      <TimelineItem>
        <TimelineOppositeContent>09:30</TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot color="primary">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12 L10 17 L20 6" stroke="currentColor" strokeWidth="2" />
            </svg>
          </TimelineDot>
          <TimelineConnector />
        </TimelineSeparator>
        <TimelineContent>
          <Typography component="h2" variant="titleMedium">
            Ready to depart
          </Typography>
          <p>Boarding documents are available.</p>
          <Button variant="text" href="#documents">
            View documents
          </Button>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem>
        <TimelineOppositeContent>12:00</TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot variant="outlined" color="secondary" />
        </TimelineSeparator>
        <TimelineContent>Arrival at the destination</TimelineContent>
      </TimelineItem>
    </Timeline>
  ),
};
