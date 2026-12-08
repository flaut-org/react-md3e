'use client';

import { useRef, useState } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AccordionActions,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Popover,
  ThemeProvider,
  accordionSummaryTokens,
  accordionDetailsTokens,
} from '@flaut-travel/react-md3e';

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="m7 10 5 5 5-5-1.4-1.4L12 12.2 8.4 8.6Z" />
    </svg>
  );
}

export function AccordionDemo() {
  const [expanded, setExpanded] = useState<string | false>(false);
  const [events, setEvents] = useState('none');
  const [eventCount, setEventCount] = useState(0);
  const [dialogOpen, setDialogOpen] = useState(false);
  const nativeRef = useRef<HTMLButtonElement>(null);
  const slotRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <section aria-label="Controlled accordion" data-testid="controlled-group">
        {['first', 'second'].map((name) => (
          <Accordion
            key={name}
            expanded={expanded === name}
            data-testid={`controlled-${name}`}
            onChange={(event, next) => {
              setEvents(`${event.type}:${next}:${'nativeEvent' in event}`);
              setEventCount((count) => count + 1);
              setExpanded(next ? name : false);
            }}
          >
            <AccordionSummary expandIcon={<ExpandIcon />}>Controlled {name}</AccordionSummary>
            <AccordionDetails>
              <p>{name} controlled content</p>
            </AccordionDetails>
          </Accordion>
        ))}
        <output data-testid="change-event">{events}</output>
        <output data-testid="change-count">{eventCount}</output>
      </section>
      <Accordion
        expanded={false}
        onChange={(event, next) => setEvents(`rejected:${event.type}:${next}`)}
        data-testid="rejected"
      >
        <AccordionSummary>Rejected update</AccordionSummary>
        <AccordionDetails>Rejected content</AccordionDetails>
      </Accordion>
      <Accordion data-testid="prevented">
        <AccordionSummary onClick={(event) => event.preventDefault()}>Prevented summary</AccordionSummary>
        <AccordionDetails>Prevented content</AccordionDetails>
      </Accordion>
      <Accordion data-testid="retained">
        <AccordionSummary expandIcon={<ExpandIcon />}>Retained note</AccordionSummary>
        <AccordionDetails>
          <label>
            Retained note input
            <input aria-label="Retained note input" defaultValue="initial" />
          </label>
          <Button variant="text">Retained action</Button>
        </AccordionDetails>
      </Accordion>
      <Accordion data-testid="unmounted" slotProps={{ transition: { unmountOnExit: true } }}>
        <AccordionSummary>Unmounted note</AccordionSummary>
        <AccordionDetails>
          <input aria-label="Unmounted note input" defaultValue="initial" />
        </AccordionDetails>
      </Accordion>
      <Accordion data-testid="lazy" slotProps={{ transition: { mountOnEnter: true } }}>
        <AccordionSummary>Lazy note</AccordionSummary>
        <AccordionDetails>
          <input aria-label="Lazy note input" defaultValue="initial" />
        </AccordionDetails>
      </Accordion>
      <Accordion disabled data-testid="disabled">
        <AccordionSummary expandIcon={<ExpandIcon />}>Disabled panel</AccordionSummary>
        <AccordionDetails>Disabled content</AccordionDetails>
      </Accordion>
      <Accordion
        data-testid="custom"
        defaultExpanded
        disableGutters
        square
        elevation={0}
        component="section"
        className="accordion-custom"
        style={{ [accordionSummaryTokens.minHeight]: '60px', [accordionDetailsTokens.padding]: '12px 30px' }}
        slotProps={{
          heading: { component: 'h2' },
          region: { 'data-testid': 'custom-region' },
          transition: { 'data-testid': 'custom-transition' },
        }}
      >
        <AccordionSummary
          id="custom-summary"
          aria-controls="custom-content"
          ref={nativeRef}
          slotProps={{
            root: ({ expanded: open }) => ({
              'data-expanded': open,
              'ref': slotRef,
              'onClick': () => setEvents(`refs:${nativeRef.current === slotRef.current}`),
            }),
          }}
          expandIcon={<ExpandIcon />}
        >
          Custom slots
        </AccordionSummary>
        <AccordionDetails className="accordion-local-details">Token overrides and composed refs</AccordionDetails>
        <AccordionActions disableSpacing>
          <Button variant="text">Cancel customization</Button>
          <Button>Save customization</Button>
        </AccordionActions>
      </Accordion>
      <section className="accordion-constrained" aria-label="Constrained integration">
        <Accordion data-testid="integration">
          <AccordionSummary expandIcon={<ExpandIcon />}>Nested controls</AccordionSummary>
          <AccordionDetails>
            <Accordion data-testid="nested">
              <AccordionSummary>Nested panel</AccordionSummary>
              <AccordionDetails>Nested content</AccordionDetails>
            </Accordion>
            <Button
              variant="text"
              slotProps={{ root: { 'onClick': () => setDialogOpen(true), 'aria-label': 'Open accordion dialog' } }}
            >
              Open dialog
            </Button>
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)}>
              <DialogTitle>Accordion dialog</DialogTitle>
              <DialogContent>
                <input aria-label="Dialog note" />
              </DialogContent>
            </Dialog>
            <Popover
              trigger={
                <Button variant="text" slotProps={{ root: { 'aria-label': 'Open accordion popover' } }}>
                  Open popover
                </Button>
              }
              slotProps={{ paper: { 'aria-label': 'Accordion popover' } }}
            >
              <input aria-label="Popover note" />
            </Popover>
          </AccordionDetails>
        </Accordion>
      </section>
      <ThemeProvider colorScheme="dark">
        <Accordion data-testid="dark" defaultExpanded>
          <AccordionSummary expandIcon={<ExpandIcon />}>Dark panel</AccordionSummary>
          <AccordionDetails>Dark content remains readable.</AccordionDetails>
        </Accordion>
      </ThemeProvider>
      <section dir="rtl" aria-label="RTL panels">
        <Accordion defaultExpanded data-testid="rtl">
          <AccordionSummary expandIcon={<ExpandIcon />}>تفاصيل الرحلة ومعلومات الأمتعة</AccordionSummary>
          <AccordionDetails>معلومات الرحلة</AccordionDetails>
          <AccordionActions>
            <Button variant="text">إلغاء</Button>
            <Button>حفظ</Button>
          </AccordionActions>
        </Accordion>
      </section>
      <Accordion data-testid="long" defaultExpanded>
        <AccordionSummary expandIcon={<ExpandIcon />}>
          A long journey description that should remain fully readable when the panel becomes narrow and the text wraps
          onto multiple lines
        </AccordionSummary>
        <AccordionDetails>ExtraordinarilyLongUnbrokenDestinationNameForTheEntireFamilyHoliday</AccordionDetails>
        <AccordionActions>
          <Button variant="text">Cancel long journey</Button>
          <Button>Save long journey</Button>
        </AccordionActions>
      </Accordion>
    </>
  );
}
