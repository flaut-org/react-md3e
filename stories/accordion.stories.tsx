import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Accordion, AccordionSummary, AccordionDetails, AccordionActions, Button } from '@flaut-travel/react-md3e';

const icon = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="m7 10 5 5 5-5-1.4-1.4L12 12.2 8.4 8.6Z" />
  </svg>
);
const meta = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <main style={{ maxWidth: 640, margin: '24px auto' }}>
        <h1>Accordion</h1>
        <h2>Travel options</h2>
        <Story />
      </main>
    ),
  ],
  args: {
    children: (
      <>
        <AccordionSummary expandIcon={icon}>Baggage allowance</AccordionSummary>
        <AccordionDetails>One cabin bag and one personal item are included.</AccordionDetails>
        <AccordionActions>
          <Button variant="text">Cancel</Button>
          <Button>Save</Button>
        </AccordionActions>
      </>
    ),
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Playground: Story = {};
export const InitiallyExpanded: Story = { args: { defaultExpanded: true } };
export const Disabled: Story = { args: { disabled: true } };
export const WithoutGutters: Story = { args: { defaultExpanded: true, disableGutters: true, square: true } };

function ControlledPanels() {
  const [expanded, setExpanded] = useState<number | false>(0);

  return (
    <>
      {['Baggage', 'Seat selection', 'Travel documents'].map((label, index) => (
        <Accordion
          key={label}
          expanded={expanded === index}
          onChange={(_event, next) => setExpanded(next ? index : false)}
        >
          <AccordionSummary expandIcon={icon}>{label}</AccordionSummary>
          <AccordionDetails>Manage {label.toLowerCase()} for your journey.</AccordionDetails>
        </Accordion>
      ))}
    </>
  );
}

export const Controlled: Story = { render: () => <ControlledPanels /> };
