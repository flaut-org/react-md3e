import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { createSlotElement } from '../../../internal/slots/render-slot-element';
import { chipClasses } from '../chip.classes';
import { chipLeading, chipContentFrame, chipGlyph, chipLabel, chipAvatar, chipTrailing } from '../chip.styles';
import type { ChipOwnerState, ChipProps } from '../chip.types';

type ChipContentProps = ChipProps & { readonly ownerState: ChipOwnerState };

/** Passive slot presentation; CSS selects the checkmark without scaling or replacing label glyphs. */
export function ChipContent({
  label,
  kind,
  icon,
  avatar,
  trailingIcon,
  selectedIcon,
  slots,
  slotProps,
  ownerState,
}: ChipContentProps) {
  const Label = slots?.label ?? 'span';
  const LeadingIcon = (avatar != null ? slots?.avatar : slots?.icon) ?? 'span';
  const SelectedIcon = slots?.selectedIcon ?? 'span';
  const TrailingIcon = slots?.trailingIcon ?? 'span';
  const leadingSlotProps = avatar != null ? slotProps?.avatar : slotProps?.icon;

  const text = createSlotElement(
    Label,
    {
      ...mergeSlotProps<'span'>(
        { className: `${chipLabel} ${chipClasses.label}` },
        resolveSlotProps(slotProps?.label, ownerState),
      ),
      'data-md3-chip-label': '',
    },
    label,
  );

  return (
    <>
      {(icon != null || avatar != null || kind === 'filter') && (
        <span className={chipLeading} data-md3-chip-leading="" aria-hidden="true">
          <span className={chipContentFrame}>
            {createSlotElement(
              LeadingIcon,
              {
                ...mergeSlotProps<'span'>(
                  {
                    className:
                      avatar != null ? `${chipAvatar} ${chipClasses.avatar}` : `${chipGlyph} ${chipClasses.icon}`,
                  },
                  resolveSlotProps(leadingSlotProps, ownerState),
                ),
                'data-md3-chip-original-icon': '',
                'data-md3-chip-avatar': avatar != null ? '' : undefined,
              },
              avatar ?? icon,
            )}
            {kind === 'filter' &&
              createSlotElement(
                SelectedIcon,
                {
                  ...mergeSlotProps<'span'>(
                    { className: `${chipGlyph} ${chipClasses.selectedIcon}` },
                    resolveSlotProps(slotProps?.selectedIcon, ownerState),
                  ),
                  'data-md3-chip-check': '',
                },
                selectedIcon ?? (
                  <svg viewBox="0 0 24 24" focusable="false">
                    <path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                ),
              )}
          </span>
        </span>
      )}
      {kind === 'filter' && icon == null ? <span className={chipContentFrame}>{text}</span> : text}
      {trailingIcon != null &&
        createSlotElement(
          TrailingIcon,
          {
            ...mergeSlotProps<'span'>(
              { className: `${chipTrailing} ${chipClasses.trailingIcon}` },
              resolveSlotProps(slotProps?.trailingIcon, ownerState),
            ),
            'aria-hidden': true,
          },
          trailingIcon,
        )}
    </>
  );
}
