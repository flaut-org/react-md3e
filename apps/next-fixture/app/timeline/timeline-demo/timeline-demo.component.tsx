'use client';

import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineContent,
} from '@flaut-travel/react-md3e/timeline';
import { Button } from '@flaut-travel/react-md3e/button';

/** Consumer events/ref and deferred server JSX cross the actual client boundary here. */
export function TimelineDemo({ children }: { children: ReactNode }) {
  const root = useRef<HTMLUListElement>(null);
  const [activations, setActivations] = useState(0);
  const [nativeEvents, setNativeEvents] = useState(0);
  const [slotEvents, setSlotEvents] = useState(0);

  return (
    <>
      <Timeline
        ref={root}
        aria-label="Interactive events"
        data-testid="interactive-timeline"
        tabIndex={-1}
        onClick={() => setNativeEvents((value) => value + 1)}
        slotProps={{ root: { onClick: () => setSlotEvents((value) => value + 1) } }}
      >
        <TimelineItem>
          <TimelineSeparator>
            <TimelineDot color="primary" data-testid="timeline-icon-dot">
              <span
                aria-hidden="true"
                data-testid="timeline-icon-glyph"
                style={{ display: 'block', width: 24, height: 24, font: '24px/24px monospace' }}
              >
                {activations % 2 === 0 ? 'a' : 'o'}
              </span>
            </TimelineDot>
          </TimelineSeparator>
          <TimelineContent>
            <a href="#timeline-destination">Read itinerary</a>
            <Button slotProps={{ root: { onClick: () => setActivations((value) => value + 1) } }}>Confirm</Button>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
      <output data-testid="timeline-events">{`${activations} actions, ${nativeEvents} native, ${slotEvents} slot`}</output>
      <button type="button" onClick={() => root.current?.focus()}>
        Focus timeline
      </button>
      <Timeline position="alternate" aria-label="Deferred server events" data-testid="deferred-timeline">
        {children}
      </Timeline>
    </>
  );
}
