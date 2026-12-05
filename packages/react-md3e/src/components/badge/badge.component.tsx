import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { badgeClasses } from './badge.classes';
import { badgeRoot, badgeIndicator } from './badge.styles';
import type { BadgeOwnerState, BadgeProps } from './badge.types';

const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

function formatLabel(content: BadgeProps['badgeContent'], max: number) {
  if (typeof content === 'number') {
    if (!Number.isFinite(content) || content < 0) {
      return '';
    }

    const limit = Number.isFinite(max) ? Math.min(999, Math.max(0, Math.floor(max))) : 999;
    const count = Math.floor(content);

    return count > limit ? `${limit}+` : String(count);
  }

  const characters = Array.from(segmenter.segment((content ?? '').trim()), ({ segment }) => segment);

  return characters.length > 4 ? `${characters.slice(0, 3).join('')}…` : characters.join('');
}

export function Badge({
  children,
  badgeContent,
  variant = badgeContent == null ? 'small' : 'large',
  max = 999,
  showZero = false,
  invisible = false,
  slots,
  slotProps,
}: BadgeProps) {
  const label = variant === 'large' ? formatLabel(badgeContent, max) : '';
  const hidden =
    invisible || (variant === 'large' && (!label || (typeof badgeContent === 'number' && label === '0' && !showZero)));
  const anchored = children != null && typeof children !== 'boolean';
  const ownerState: BadgeOwnerState = { badgeContent, variant, max, showZero, invisible, label, hidden, anchored };
  const rootProps = mergeSlotProps<'span'>(
    { className: [badgeRoot, badgeClasses.root, anchored && badgeClasses.anchored].filter(Boolean).join(' ') },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const badgeProps = mergeSlotProps<'span'>(
    {
      className: [badgeIndicator, badgeClasses.badge, badgeClasses[variant], hidden && badgeClasses.invisible]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.badge, ownerState),
  );

  return createSlotElement(
    slots?.root ?? 'span',
    {
      ...rootProps,
      'dangerouslySetInnerHTML': undefined,
      'data-md3-badge': '',
      'data-anchored': anchored,
    },
    children,
    createSlotElement(
      slots?.badge ?? 'span',
      {
        ...badgeProps,
        'dangerouslySetInnerHTML': undefined,
        'tabIndex': slots?.badge ? -1 : undefined,
        'aria-hidden': true,
        'data-md3-badge-indicator': '',
        'data-variant': variant,
        'data-invisible': hidden,
      },
      label,
    ),
  );
}

registerSlotComponent(Badge, 'root');
