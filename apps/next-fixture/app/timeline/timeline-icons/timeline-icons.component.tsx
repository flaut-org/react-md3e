import type { ReactNode } from 'react';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineOppositeContent,
} from '@flaut-travel/react-md3e/timeline';
import type { ComponentStyle } from '@flaut-travel/react-md3e';

function Icon({ width, height }: { width: number; height: number }) {
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <rect x="1" y="1" width={width - 2} height={height - 2} fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const examples: { name: string; child?: ReactNode; style?: ComponentStyle; before?: boolean; after?: boolean }[] = [
  { name: 'empty' },
  { name: 'text', child: <span>✓</span> },
  { name: 'square', child: <Icon width={24} height={24} /> },
  { name: 'wide', child: <Icon width={48} height={12} /> },
  { name: 'tall', child: <Icon width={12} height={48} /> },
  { name: 'large-text', child: <span>✓</span>, style: { fontSize: 32, lineHeight: '48px' } },
  { name: 'custom-minimum', child: <Icon width={24} height={24} />, style: { '--md-comp-timeline-dot-size': '80px' } },
  {
    name: 'custom-insets',
    child: <Icon width={12} height={48} />,
    style: { '--md-comp-timeline-dot-padding': '8px', '--md-comp-timeline-dot-border-width': '3px' },
  },
  {
    name: 'zero-insets',
    child: <Icon width={24} height={24} />,
    style: { '--md-comp-timeline-dot-padding': '0px', '--md-comp-timeline-dot-border-width': '0px' },
  },
  { name: 'before-connector', child: <Icon width={24} height={24} />, before: true, after: false },
  {
    name: 'both-connectors',
    child: <Icon width={12} height={48} />,
    before: true,
    after: true,
    style: { '--md-comp-timeline-separator-gap': '8px' },
  },
  {
    name: 'siblings',
    child: (
      <>
        <Icon width={12} height={24} />
        <Icon width={12} height={24} />
      </>
    ),
  },
];

export function TimelineIcons() {
  return (
    <section className="timeline-icons" aria-label="Icon geometry examples">
      <h2>Icon geometry</h2>
      <span aria-hidden="true" data-testid="timeline-text-reference">
        ✓
      </span>
      {(['filled', 'outlined'] as const).map((variant) => (
        <Timeline key={variant} aria-label={`${variant} icons`} data-testid={`${variant}-icon-timeline`}>
          {examples.map(({ name, child, style, before, after }, index) => (
            <TimelineItem key={name} {...(style ? { style } : {})}>
              <TimelineOppositeContent>09:30</TimelineOppositeContent>
              <TimelineSeparator>
                {before && <TimelineConnector />}
                <TimelineDot variant={variant} color="primary" data-testid={`${variant}-icon-${name}`}>
                  {child}
                </TimelineDot>
                {(after ?? index < examples.length - 1) && <TimelineConnector />}
              </TimelineSeparator>
              <TimelineContent>{name}</TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      ))}
      <Timeline aria-label="Connector only" data-testid="connector-only-timeline">
        <TimelineItem>
          <TimelineOppositeContent>09:30</TimelineOppositeContent>
          <TimelineSeparator>
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>Connector only</TimelineContent>
        </TimelineItem>
      </Timeline>
    </section>
  );
}
