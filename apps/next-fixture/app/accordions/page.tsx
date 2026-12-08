import { Suspense } from 'react';
import { connection } from 'next/server';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AccordionActions,
  Button,
  ThemeProvider,
  Typography,
} from '@flaut-travel/react-md3e';
import { AccordionDemo } from './accordion-demo/accordion-demo.component';
import './accordions.css';

async function StreamedAccordion() {
  await connection();
  await new Promise((resolve) => {
    setTimeout(resolve, 120);
  });

  return (
    <Accordion data-testid="streamed" defaultExpanded>
      <AccordionSummary id="streamed-summary" aria-controls="streamed-region">
        Streamed panel
      </AccordionSummary>
      <AccordionDetails>Streamed server details</AccordionDetails>
    </Accordion>
  );
}

export default function AccordionsPage() {
  return (
    <ThemeProvider colorScheme="light" slotProps={{ root: { className: 'accordion-fixture' } }}>
      <main>
        <Typography component="h1" variant="headlineLarge">
          Accordion
        </Typography>
        <Typography component="h2" variant="titleLarge">
          Travel options
        </Typography>
        <section aria-label="Server accordion panels" data-testid="server-group">
          <Accordion data-testid="server-first">
            <AccordionSummary id="server-summary" aria-controls="server-region">
              Server panel
            </AccordionSummary>
            <AccordionDetails>
              <p>Server-rendered body, retained for SEO.</p>
            </AccordionDetails>
            <AccordionActions>
              <Button variant="text">Read more</Button>
            </AccordionActions>
          </Accordion>
          <Accordion data-testid="server-second">
            <AccordionSummary>Independent sibling</AccordionSummary>
            <AccordionDetails>Independent content</AccordionDetails>
          </Accordion>
        </section>
        <AccordionDemo />
        <Suspense fallback={<p data-testid="streaming-fallback">Loading panel…</p>}>
          <StreamedAccordion />
        </Suspense>
      </main>
    </ThemeProvider>
  );
}
