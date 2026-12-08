import { Suspense } from 'react';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
} from '@flaut-travel/react-md3e/timeline';
import type { TimelineDotColor, TimelinePosition } from '@flaut-travel/react-md3e/timeline';
import { ThemeProvider } from '@flaut-travel/react-md3e/theme-provider';
import { TimelineDemo } from './timeline-demo/timeline-demo.component';
import { StreamedTimeline } from './streamed-timeline/streamed-timeline.component';
import { TimelineIcons } from './timeline-icons/timeline-icons.component';
import './timeline.css';

const positions: TimelinePosition[] = ['right', 'left', 'alternate', 'alternate-reverse'];
const colors: TimelineDotColor[] = ['grey', 'inherit', 'primary', 'secondary', 'error', 'info', 'success', 'warning'];
const longWord = 'AChronologicalEventWithAnUnbrokenNameThatMustWrapInsideItsOwnColumn';

function Event({ index, opposite = false, last = false }: { index: number; opposite?: boolean; last?: boolean }) {
  return (
    <TimelineItem>
      {opposite && <TimelineOppositeContent>{`${9 + index}:00`}</TimelineOppositeContent>}
      <TimelineSeparator>
        <TimelineDot color="primary" />
        {!last && <TimelineConnector />}
      </TimelineSeparator>
      <TimelineContent>{['Booking confirmed', 'Departure', 'Arrival'][index]}</TimelineContent>
    </TimelineItem>
  );
}

export default function TimelinePage() {
  return (
    <ThemeProvider colorScheme="light">
      <main className="timeline-fixture">
        <h1>Timeline</h1>
        {positions.map((position) => (
          <section key={position} aria-label={`${position} example`}>
            <h2>{position}</h2>
            <Timeline position={position} aria-label={`${position} events`} data-testid={`timeline-${position}`}>
              <>
                <Event index={0} opposite />
                <Event index={1} opposite />
                <Event index={2} last />
              </>
            </Timeline>
          </section>
        ))}
        <section className="timeline-narrow" aria-label="Narrow text">
          <Timeline aria-label="Narrow events" data-testid="narrow-timeline" position="alternate">
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent>{longWord}</TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineOppositeContent>{longWord}</TimelineOppositeContent>
              <TimelineSeparator>
                <TimelineDot />
              </TimelineSeparator>
              <TimelineContent>Complete event text wraps.</TimelineContent>
            </TimelineItem>
          </Timeline>
        </section>
        <Timeline position="alternate" dir="rtl" aria-label="RTL events" data-testid="rtl-timeline">
          <Event index={0} opposite />
          <Event index={1} opposite last />
        </Timeline>
        <Timeline position="left" aria-label="Item overrides" data-testid="override-timeline">
          <TimelineItem position="right">
            <TimelineSeparator>
              <TimelineDot />
            </TimelineSeparator>
            <TimelineContent>Explicit right</TimelineContent>
          </TimelineItem>
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot />
            </TimelineSeparator>
            <TimelineContent>Inherited left</TimelineContent>
          </TimelineItem>
        </Timeline>
        <Timeline position="left" aria-label="Outer events" data-testid="outer-timeline">
          <TimelineItem>
            <TimelineSeparator>
              <TimelineDot />
            </TimelineSeparator>
            <TimelineContent>
              Outer event
              <Timeline aria-label="Nested events" data-testid="nested-timeline">
                <Event index={0} last />
              </Timeline>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
        <section className="timeline-custom" aria-label="Inherited customization">
          <Timeline aria-label="Custom events" data-testid="custom-timeline">
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot />
                <TimelineConnector />
              </TimelineSeparator>
              <TimelineContent className="timeline-local-content">Custom style</TimelineContent>
            </TimelineItem>
            <TimelineItem>
              <TimelineSeparator>
                <TimelineDot />
              </TimelineSeparator>
              <TimelineContent>Inherited tokens</TimelineContent>
            </TimelineItem>
          </Timeline>
        </section>
        {(['filled', 'outlined'] as const).map((variant) => (
          <Timeline key={variant} aria-label={`${variant} colors`} data-testid={`${variant}-timeline`}>
            {colors.map((color, index) => (
              <TimelineItem key={color}>
                <TimelineSeparator>
                  <TimelineDot color={color} variant={variant} data-testid={`${variant}-${color}`} />
                  {index < colors.length - 1 && <TimelineConnector />}
                </TimelineSeparator>
                <TimelineContent>
                  {color} {variant}
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        ))}
        <ThemeProvider colorScheme="dark">
          <Timeline aria-label="Dark events" data-testid="dark-timeline">
            <Event index={0} opposite last />
          </Timeline>
        </ThemeProvider>
        <TimelineIcons />
        <TimelineDemo>
          <Event index={0} opposite />
          <Event index={1} opposite last />
        </TimelineDemo>
        <Suspense fallback={<p>Loading timeline…</p>}>
          <StreamedTimeline />
        </Suspense>
        <section id="timeline-destination" tabIndex={-1} aria-label="Itinerary">
          <p>Your itinerary</p>
        </section>
      </main>
    </ThemeProvider>
  );
}
