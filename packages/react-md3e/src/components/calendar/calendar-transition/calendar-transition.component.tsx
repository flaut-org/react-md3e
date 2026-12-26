'use client';

import { useState, useSyncExternalStore } from 'react';
import type { ElementType, ReactNode } from 'react';
import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import type { SlotProps } from '../../../internal/slots/slots.types';
import { calendarTransition } from '../calendar.styles';
import { calendarClasses } from '../calendar.classes';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(notify: () => void) {
  const media = window.matchMedia(reducedMotionQuery);

  media.addEventListener('change', notify);

  return () => media.removeEventListener('change', notify);
}

const prefersReducedMotion = () => window.matchMedia(reducedMotionQuery).matches;

function resolveSlideDirection(previous: HTMLDivElement | null) {
  const viewport = previous?.parentElement;

  if (viewport && getComputedStyle(viewport).direction === 'rtl') {
    viewport.dataset.slideRtl = '';

    return () => {
      delete viewport.dataset.slideRtl;
    };
  }

  return undefined;
}

interface CalendarTransitionProps {
  readonly transitionKey: string;
  readonly order: number;
  readonly reduceAnimations: boolean;
  readonly className?: string | undefined;
  readonly root?: ElementType | undefined;
  readonly rootProps?: SlotProps<'div'> | undefined;
  readonly children: ReactNode;
}

/** Keep opaque adjacent month frames; CSS slides the full viewport without a fade. */
export function CalendarTransition({
  transitionKey,
  order,
  reduceAnimations,
  className,
  root,
  rootProps,
  children,
}: CalendarTransitionProps) {
  const reduced =
    useSyncExternalStore(subscribeToMotionPreference, prefersReducedMotion, () => false) || reduceAnimations;
  const [frame, setFrame] = useState({
    key: transitionKey,
    order,
    children,
    previous: null as ReactNode,
    active: false,
    direction: 'forward',
  });

  if (frame.key !== transitionKey || frame.children !== children || (frame.active && reduced)) {
    const changed = frame.key !== transitionKey;
    const previous = changed ? frame.children : frame.previous;
    const direction = order < frame.order ? 'backward' : 'forward';

    setFrame({
      key: transitionKey,
      order,
      children,
      previous: reduced ? null : previous,
      active: !reduced && (changed || frame.active),
      direction: changed ? direction : frame.direction,
    });
  }

  return createSlotElement(
    root ?? 'div',
    {
      ...mergeSlotProps<'div'>(
        {
          className: [
            calendarTransition,
            calendarClasses.viewTransitionContainer,
            frame.direction === 'forward' ? calendarClasses.transitionForward : calendarClasses.transitionBackward,
            frame.active && calendarClasses.transitionActive,
            reduceAnimations && calendarClasses.reduceAnimations,
            className,
          ]
            .filter(Boolean)
            .join(' '),
        },
        rootProps,
      ),
      'data-direction': frame.direction,
      'data-reduce': reduceAnimations,
      'data-active': frame.active,
      'data-md3-calendar-transition': '',
      'role': 'presentation',
    },
    frame.previous && (
      <div
        key={`previous-${frame.key}`}
        className={calendarClasses.previousView}
        ref={resolveSlideDirection}
        data-calendar-previous=""
        inert
        aria-hidden="true"
      >
        {frame.previous}
      </div>
    ),
    <div
      key={transitionKey}
      className={calendarClasses.currentView}
      data-calendar-current=""
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget && event.animationName.startsWith('md3-calendar-enter')) {
          setFrame((current) => ({ ...current, previous: null, active: false }));
        }
      }}
    >
      {children}
    </div>,
  );
}
