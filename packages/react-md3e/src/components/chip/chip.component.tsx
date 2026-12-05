import { registerSlotComponent } from '../../internal/slots/render-slot-element';
import { ChipContent } from './chip-content/chip-content.component';
import { ChipDelete } from './chip-delete/chip-delete.component';
import { ChipInteractive } from './chip-interactive/chip-interactive.component';
import { chipClasses } from './chip.classes';
import { chipOwnerState, renderChipRoot, validateChip } from './chip-root-props';
import { chipAction, chipControl } from './chip.styles';
import type { ChipProps } from './chip.types';

/** Passive input tokens stay on the server. Actions and selection delegate to client primitives. */
export function Chip(props: ChipProps) {
  const { kind, readOnly, selected, defaultSelected, onSelectedChange, removable, onDelete, slots, slotProps, type } =
    props;
  const primaryAction =
    slots?.action ||
    slotProps?.action ||
    (type && type !== 'button') ||
    selected !== undefined ||
    defaultSelected !== undefined ||
    onSelectedChange;

  validateChip(props);

  if (kind === 'input' && (readOnly || !primaryAction)) {
    const ownerState = chipOwnerState(props);

    return renderChipRoot(
      props,
      ownerState,
      <>
        <span
          className={`${chipControl} ${chipAction} ${chipClasses.action} ${chipClasses.passive}`}
          data-md3-chip-passive=""
        >
          <ChipContent {...props} ownerState={ownerState} />
        </span>
        {!readOnly && (removable ?? Boolean(onDelete)) && <ChipDelete {...props} ownerState={ownerState} />}
      </>,
    );
  }

  return <ChipInteractive {...props} />;
}

registerSlotComponent(Chip);
