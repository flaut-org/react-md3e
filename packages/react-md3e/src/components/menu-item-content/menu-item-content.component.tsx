import { ListItemContent } from '../list-item-content/list-item-content.component';
import { SelectionIndicator } from '../selection-indicator/selection-indicator.component';
import { menuTrailing } from './menu-item-content.styles';
import type { MenuItemContentAdapterProps } from './menu-item-content.types';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../internal/slots/render-slot-element';

export function MenuItemContent({
  children,
  leading,
  trailing,
  supportingText,
  checked = false,
  labelId,
  descriptionId,
  slots,
  slotProps,
  classNames,
}: MenuItemContentAdapterProps) {
  return (
    <ListItemContent
      primary={createSlotElement(
        slots?.label ?? 'span',
        { ...slotProps?.label, id: labelId ?? slotProps?.label?.id },
        children,
      )}
      secondary={
        supportingText != null
          ? createSlotElement(
              slots?.supportingText ?? 'span',
              { ...slotProps?.supportingText, id: descriptionId ?? slotProps?.supportingText?.id },
              supportingText,
            )
          : undefined
      }
      leading={checked ? <SelectionIndicator variant="checkmark" checked /> : leading}
      trailing={
        trailing != null
          ? createSlotElement(
              slots?.trailing ?? 'span',
              mergeSlotProps<'span'>({ className: menuTrailing }, slotProps?.trailing),
              trailing,
            )
          : undefined
      }
      slots={slots?.leadingIcon ? { leading: slots.leadingIcon } : undefined}
      slotProps={{
        ...(slotProps?.leadingIcon ? { leading: slotProps.leadingIcon } : {}),
        content: { className: classNames?.textLayout },
        primary: { className: classNames?.primary },
        secondary: { className: classNames?.secondary },
        trailing: { className: classNames?.trailingContainer },
      }}
    />
  );
}
