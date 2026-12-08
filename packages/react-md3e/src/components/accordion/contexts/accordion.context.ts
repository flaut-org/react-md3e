'use client';

import { createContext, useContext } from 'react';
import type { SyntheticEvent } from 'react';
import type { SlotProps, SlotPropsValue } from '../../../internal/slots/slots.types';
import type { AccordionOwnerState } from '../accordion.types';
import type { AccordionSummaryOwnerState } from '../accordion-summary/accordion-summary.types';

interface AccordionContextValue extends AccordionOwnerState {
  readonly summaryId: string;
  readonly regionId: string;
  readonly summarySlotSource: SlotPropsValue<SlotProps<'button'>, AccordionSummaryOwnerState> | undefined;
  readonly summarySlotProps: SlotProps<'button'> | undefined;
  readonly onChange: ((event: SyntheticEvent, expanded: boolean) => void) | undefined;
}

export const AccordionContext = createContext<AccordionContextValue | undefined>(undefined);

export function useAccordionContext() {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error('AccordionSummary must be rendered inside Accordion.');
  }

  return context;
}
