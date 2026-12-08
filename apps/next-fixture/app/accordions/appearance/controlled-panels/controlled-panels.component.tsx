'use client';

import { useState } from 'react';
import { Accordion, AccordionSummary, AccordionDetails } from '@flaut-travel/react-md3e/accordion';

export function ControlledAccordionPanels({
  prefix,
  unmountOnExit = false,
}: {
  readonly prefix: string;
  readonly unmountOnExit?: boolean;
}) {
  const [expanded, setExpanded] = useState<number | false>(2);

  return (
    <div data-testid={prefix}>
      {[1, 2, 3].map((number) => (
        <Accordion
          key={number}
          expanded={expanded === number}
          onChange={(_event, next) => setExpanded(next ? number : false)}
          data-testid={`${prefix}-${number}`}
          slotProps={{ transition: { unmountOnExit } }}
        >
          <AccordionSummary
            expandIcon={
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="currentColor" d="m7 10 5 5 5-5-1.4-1.4L12 12.2 8.4 8.6Z" />
              </svg>
            }
          >
            Panel {number}
          </AccordionSummary>
          <AccordionDetails>
            <p>I am content for panel {number}.</p>
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}
