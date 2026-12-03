import { mergeSlotProps } from '../../../internal/slots/merge-slot-props';
import { resolveSlotProps } from '../../../internal/slots/resolve-slot-props';
import { chipLeading, chipIconFrame, chipGlyph, chipLabel, chipAvatar, chipTrailing } from '../chip.styles';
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

  return (
    <>
      {(icon != null || avatar != null || kind === 'filter') && (
        <span className={chipLeading} data-md3-chip-leading="" aria-hidden="true">
          <span className={chipIconFrame}>
            <LeadingIcon
              {...mergeSlotProps<'span'>(
                { className: avatar != null ? chipAvatar : chipGlyph },
                resolveSlotProps(leadingSlotProps, ownerState),
              )}
              data-md3-chip-original-icon=""
              data-md3-chip-avatar={avatar != null ? '' : undefined}
            >
              {avatar ?? icon}
            </LeadingIcon>
            {kind === 'filter' && (
              <SelectedIcon
                {...mergeSlotProps<'span'>(
                  { className: chipGlyph },
                  resolveSlotProps(slotProps?.selectedIcon, ownerState),
                )}
                data-md3-chip-check=""
              >
                {selectedIcon ?? (
                  <svg viewBox="0 0 24 24" focusable="false">
                    <path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                )}
              </SelectedIcon>
            )}
          </span>
        </span>
      )}
      <Label
        {...mergeSlotProps<'span'>({ className: chipLabel }, resolveSlotProps(slotProps?.label, ownerState))}
        data-md3-chip-label=""
      >
        {label}
      </Label>
      {trailingIcon != null && (
        <TrailingIcon
          {...mergeSlotProps<'span'>(
            { className: chipTrailing },
            resolveSlotProps(slotProps?.trailingIcon, ownerState),
          )}
          aria-hidden="true"
        >
          {trailingIcon}
        </TrailingIcon>
      )}
    </>
  );
}
