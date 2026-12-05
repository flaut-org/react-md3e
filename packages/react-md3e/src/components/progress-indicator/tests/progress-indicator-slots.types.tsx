import { createRef } from 'react';
import { ProgressIndicator } from '../progress-indicator.component';
import { progressIndicatorClasses, progressIndicatorTokens } from '..';
import type { ProgressIndicatorClassKey, ProgressIndicatorTokenKey } from '..';
import type {
  ProgressIndicatorProps,
  ProgressIndicatorOwnerState,
  ProgressIndicatorSlots,
  ProgressIndicatorSlotProps,
} from '../progress-indicator.types';

const named = { root: { 'aria-label': 'Upload' } };

export const slots: ProgressIndicatorSlots = {
  root: 'section',
  svg: 'svg',
  track: 'path',
  bar1: 'rect',
  bar2: 'rect',
  circle: 'path',
  orbit: 'g',
  stopIndicator: 'i',
};
export const slotProps: ProgressIndicatorSlotProps = {
  root: (state: ProgressIndicatorOwnerState) => ({
    'aria-label': `Upload ${state.value ?? 'pending'}`,
    'id': 'upload-progress',
    'dir': 'rtl',
    'ref': createRef<HTMLSpanElement>(),
    'className': state.variant,
    'style': { marginInline: 8 },
    'onClick': (event) => event.currentTarget.focus(),
    'data-progress': state.fraction,
  }),
  svg: { ref: createRef<SVGSVGElement>(), strokeWidth: 2 },
  track: ({ type }) => ({ className: type }),
  bar1: { ref: createRef<SVGRectElement>(), fill: 'currentColor' },
  bar2: ({ indeterminate }) => ({ opacity: indeterminate ? 0.8 : 1 }),
  circle: { ref: createRef<SVGPathElement>(), strokeLinecap: 'round' },
  orbit: { ref: createRef<SVGGElement>() },
  stopIndicator: { title: 'Completion marker', ref: createRef<HTMLSpanElement>() },
};
export const configured = (
  <ProgressIndicator type="circular" appearance="wavy" value={30} slots={slots} slotProps={slotProps} />
);
export const decorative = <ProgressIndicator slotProps={{ root: { 'aria-hidden': true } }} />;
export const indirect: ProgressIndicatorProps = { value: 50, slotProps: named };
export const classKey: ProgressIndicatorClassKey = 'bar2';
export const tokenKey: ProgressIndicatorTokenKey = 'activeColor';
export const cssContract = (
  <ProgressIndicator
    value={40}
    slotProps={{
      root: {
        'aria-label': 'Upload',
        'className': progressIndicatorClasses.root,
        'style': {
          [progressIndicatorTokens.activeColor]: 'rebeccapurple',
          [progressIndicatorTokens.trackColor]: 'mistyrose',
          [progressIndicatorTokens.size]: '72px',
          [progressIndicatorTokens.stopIndicatorSize]: '6px',
        },
      },
      bar1: { className: progressIndicatorClasses.bar1 },
    }}
  />
);

// @ts-expect-error The class map is readonly.
progressIndicatorClasses.bar2 = 'other';
// @ts-expect-error The token map is readonly.
progressIndicatorTokens.size = '--other';
// @ts-expect-error Private animation/geometry samples are not public token keys.
export const privateToken: ProgressIndicatorTokenKey = 'wavelength';

// @ts-expect-error Native className belongs in a slot.
export const native = <ProgressIndicator className="upload" slotProps={named} />;
// @ts-expect-error Ref belongs in a slot.
export const nativeRef = <ProgressIndicator ref={createRef<HTMLSpanElement>()} slotProps={named} />;
// @ts-expect-error Accessible naming belongs on the native root.
export const nativeName = <ProgressIndicator aria-label="Upload" />;
// @ts-expect-error A named or explicitly decorative root is required.
export const missingName = <ProgressIndicator slotProps={{ svg: { id: 'art' } }} />;
// @ts-expect-error Root callbacks must return a name or explicit decorative intent too.
export const unnamedCallback = <ProgressIndicator slotProps={{ root: () => ({ id: 'art' }) }} />;
// @ts-expect-error Determinate mode requires a value.
export const missingValue = <ProgressIndicator variant="determinate" slotProps={named} />;
// @ts-expect-error Buffer/query are not native MD3 variants.
export const buffer = <ProgressIndicator variant="buffer" slotProps={named} />;
// @ts-expect-error Absent MUI dashed-buffer anatomy is not an inert slot.
export const absentSlot = <ProgressIndicator slots={{ dashed: 'span' }} slotProps={named} />;
// @ts-expect-error Content is owned by ProgressIndicator.
export const content = <ProgressIndicator slotProps={{ root: { 'aria-label': 'Upload', 'children': 'Injected' } }} />;
export const raw: ProgressIndicatorProps = {
  slotProps: {
    root: {
      'aria-label': 'Upload',
      // @ts-expect-error Raw HTML cannot replace progress anatomy.
      'dangerouslySetInnerHTML': { __html: '<p>Injected</p>' },
    },
  },
};
// @ts-expect-error No native data-attribute index exists on own props.
export const nativeData: ProgressIndicatorProps = { 'slotProps': named, 'data-progress': 'upload' };
