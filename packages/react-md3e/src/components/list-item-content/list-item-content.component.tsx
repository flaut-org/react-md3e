import { isValidElement } from 'react';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../internal/slots/render-slot-element';
import { Avatar } from '../avatar/avatar.component';
import {
  listLeading,
  listContent,
  listPrimary,
  listSecondary,
  listOverline,
  listTrailing,
  listTrailingIcon,
} from './list-item-content.styles';
import type { ListItemContentAdapterProps } from './list-item-content.types';

export function ListItemContent({
  primary,
  secondary,
  overline,
  children,
  leading,
  leadingKind = 'icon',
  trailing,
  trailingKind = 'text',
  indicator,
  controlPosition = 'end',
  slots,
  slotProps,
}: ListItemContentAdapterProps) {
  return (
    <>
      {controlPosition === 'start' && indicator}
      {leading != null &&
        createSlotElement(
          slots?.leading ?? 'span',
          {
            ...mergeSlotProps<'span'>({ className: listLeading }, slotProps?.leading),
            'data-leading-kind': leadingKind,
            'aria-hidden': true,
          },
          leadingKind === 'avatar' && !isValidElement(leading) ? <Avatar>{leading}</Avatar> : leading,
        )}
      {createSlotElement(
        slots?.content ?? 'span',
        mergeSlotProps<'span'>({ className: listContent }, slotProps?.content),
        overline != null &&
          createSlotElement(
            slots?.overline ?? 'span',
            mergeSlotProps<'span'>({ className: listOverline }, slotProps?.overline),
            overline,
          ),
        createSlotElement(
          slots?.primary ?? 'span',
          { ...mergeSlotProps<'span'>({ className: listPrimary }, slotProps?.primary), 'data-md3-list-primary': '' },
          primary ?? children,
        ),
        secondary != null &&
          createSlotElement(
            slots?.secondary ?? 'span',
            {
              ...mergeSlotProps<'span'>({ className: listSecondary }, slotProps?.secondary),
              'data-md3-list-secondary': '',
            },
            secondary,
          ),
      )}
      {(trailing != null || (controlPosition === 'end' && indicator != null)) &&
        createSlotElement(
          slots?.trailing ?? 'span',
          {
            ...mergeSlotProps<'span'>({ className: listTrailing }, slotProps?.trailing),
            'data-trailing-kind': trailingKind,
          },
          trailing != null && (
            <span className={trailingKind === 'icon' ? listTrailingIcon : undefined}>{trailing}</span>
          ),
          controlPosition === 'end' && indicator,
        )}
    </>
  );
}
