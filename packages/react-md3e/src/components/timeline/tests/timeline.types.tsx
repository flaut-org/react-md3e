import { createRef } from 'react';
import type { ComponentPropsWithRef } from 'react';
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineDot,
  TimelineContent,
  TimelineOppositeContent,
  timelineDotTokens,
} from '@flaut-travel/react-md3e/timeline';
import type { TimelinePosition, TimelineProps, TimelineDotProps } from '@flaut-travel/react-md3e';

const position: TimelinePosition = 'alternate-reverse';
const rootProps: TimelineProps = { 'aria-label': 'Events', 'ref': createRef<HTMLUListElement>(), 'position': position };
const dotProps: TimelineDotProps = {
  color: 'success',
  variant: 'outlined',
  style: { [timelineDotTokens.size]: '24px' },
};

export const compatibleComposition = (
  <Timeline {...rootProps} className="consumer" onKeyDown={(event) => event.currentTarget.focus()}>
    <TimelineItem position="left" ref={createRef<HTMLLIElement>()}>
      <TimelineOppositeContent component="time" dateTime="2026-12-07" variant="bodyMedium">
        Today
      </TimelineOppositeContent>
      <TimelineSeparator>
        <TimelineDot {...dotProps} />
        <TimelineConnector />
      </TimelineSeparator>
      <TimelineContent component="a" href="/event" paragraph gutterBottom noWrap align="center">
        Event
      </TimelineContent>
    </TimelineItem>
  </Timeline>
);

function CustomRoot({ requiredName, ...props }: ComponentPropsWithRef<'ol'> & { requiredName: string }) {
  return <ol {...props} aria-label={requiredName} />;
}

export const polymorphic = (
  <Timeline component={CustomRoot} requiredName="Custom" ref={createRef<HTMLOListElement>()} />
);
export const callbackSlots = (
  <Timeline slotProps={{ root: (state) => ({ title: state.position, style: { padding: '8px' } }) }} />
);

// @ts-expect-error Only the four MUI position values are supported.
export const invalidPosition = <Timeline position="center" />;
// @ts-expect-error Default list root cannot accept anchor-only attributes.
export const invalidNative = <Timeline href="/invalid" />;
// @ts-expect-error A polymorphic custom root retains its required props.
export const missingCustomProp = <Timeline component={CustomRoot} />;
// @ts-expect-error Dot variants have no MD2 contained alias.
export const invalidVariant = <TimelineDot variant="contained" />;
// @ts-expect-error MUI System runtime styling is deliberately absent.
export const invalidSx = <Timeline sx={{ padding: 2 }} />;
// @ts-expect-error Typography uses native Material 3 variant names.
export const invalidTypographyAlias = <TimelineContent variant="body2" />;
