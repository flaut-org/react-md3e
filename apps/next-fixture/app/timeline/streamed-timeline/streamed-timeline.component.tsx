import { setTimeout } from 'node:timers/promises';
import { connection } from 'next/server';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineContent,
  TimelineOppositeContent,
} from '@flaut-travel/react-md3e/timeline';

export async function StreamedTimeline() {
  await connection();
  await setTimeout(80);

  return (
    <Timeline aria-label="Streamed events" data-testid="streamed-timeline">
      <TimelineItem>
        <TimelineOppositeContent>Tomorrow</TimelineOppositeContent>
        <TimelineSeparator>
          <TimelineDot color="success" />
        </TimelineSeparator>
        <TimelineContent>Streamed arrival</TimelineContent>
      </TimelineItem>
    </Timeline>
  );
}
