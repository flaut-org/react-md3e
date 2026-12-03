import type { ReactNode } from 'react';
import type { SlotPropsMap, Slots } from '../../internal/slots/slots.types';

export type ListControlPosition = 'start' | 'end';

export type ListLeadingKind = 'icon' | 'avatar' | 'image' | 'video';

export interface ListItemContentProps {
  readonly primary?: ReactNode;
  readonly secondary?: ReactNode;
  readonly overline?: ReactNode;
  readonly children?: ReactNode;
  readonly leading?: ReactNode;
  readonly leadingKind?: ListLeadingKind | undefined;
  readonly trailing?: ReactNode;
  readonly trailingKind?: 'text' | 'icon' | undefined;
  /** Minimum height/alignment configuration; text remains free to wrap and grow. */
  readonly lines?: 1 | 2 | 3 | undefined;
}

interface ListItemContentElements {
  readonly leading: 'span';
  readonly content: 'span';
  readonly primary: 'span';
  readonly secondary: 'span';
  readonly overline: 'span';
  readonly trailing: 'span';
}

/** Private presentation plumbing; the public ListItemContentProps contract stays content-only. */
export interface ListItemContentAdapterProps extends ListItemContentProps {
  readonly indicator?: ReactNode;
  readonly controlPosition?: ListControlPosition;
  readonly slots?: Slots<ListItemContentElements> | undefined;
  readonly slotProps?: SlotPropsMap<ListItemContentElements> | undefined;
}
