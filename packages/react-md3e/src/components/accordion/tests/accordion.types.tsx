import { createRef } from 'react';
import type { SyntheticEvent } from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  AccordionActions,
  accordionTokens,
} from '@flaut-travel/react-md3e/accordion';
import type { AccordionProps, AccordionSummaryProps, AccordionDetailsSlots } from '@flaut-travel/react-md3e';
import { AccordionDetails as SubpathDetails } from '@flaut-travel/react-md3e/accordion-details';

const props: Omit<AccordionProps, 'children'> = {
  defaultExpanded: true,
  onChange: (event: SyntheticEvent, expanded: boolean) => {
    event.preventDefault();

    return expanded;
  },
  style: { [accordionTokens.shape]: '20px' },
  className: 'consumer',
  ref: createRef<HTMLDivElement>(),
};
const summary: AccordionSummaryProps = {
  'id': 'summary',
  'aria-controls': 'region',
  'expandIcon': '+',
  'onClick': (event) => event.currentTarget.focus(),
  'ref': createRef<HTMLButtonElement>(),
};
const detailsRoot: AccordionDetailsSlots['root'] = 'section';

export const indexedSlotTypes = <AccordionDetails slots={{ root: detailsRoot }}>Typed slot</AccordionDetails>;

export const compatible = (
  <Accordion
    {...props}
    slotProps={{
      heading: { component: 'h2' },
      transition: { unmountOnExit: true, mountOnEnter: true },
      root: ({ expanded }) => ({ 'data-expanded': expanded }),
    }}
  >
    <AccordionSummary {...summary}>Title</AccordionSummary>
    <AccordionDetails>
      <input aria-label="Note" />
    </AccordionDetails>
    <AccordionActions disableSpacing>Actions</AccordionActions>
  </Accordion>
);
export const polymorphic = (
  <Accordion component="section" aria-label="Section">
    <AccordionSummary component="div" role="button">
      Title
    </AccordionSummary>
    <SubpathDetails component="article">Body</SubpathDetails>
  </Accordion>
);

// @ts-expect-error MUI's expanded property is boolean, not a group value array.
export const invalidState: Pick<AccordionProps, 'expanded'> = { expanded: ['one'] };
// @ts-expect-error Keep the MUI event-first callback signature.
export const invalidCallback: Pick<AccordionProps, 'onChange'> = { onChange: (next: boolean) => next };
// @ts-expect-error No mandatory runtime system styling.
export const runtimeSx: AccordionProps = { children: 'Title', sx: { margin: 2 } };
// @ts-expect-error Native div props do not accept href.
export const invalidNative = <AccordionDetails href="/invalid" />;
