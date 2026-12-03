import { ButtonGroupButton } from '@flaut-travel/react-md3e/button-group';
import { ButtonGroup } from '../button-group.component';
import type { ButtonGroupProps } from '../button-group.types';

export const single = (
  <ButtonGroup
    slotProps={{ root: { 'aria-label': 'Theme' } }}
    defaultValue="light"
    onChange={(_event, value) => value?.toUpperCase() === null}
  >
    <ButtonGroupButton value="light">Light</ButtonGroupButton>
  </ButtonGroup>
);
export const multiple = (
  <ButtonGroup
    slotProps={{ root: { 'aria-label': 'Filters' } }}
    selectionMode="multiple"
    value={['one']}
    onChange={(_event, value) => value.includes('one')}
  />
);
export const actions = <ButtonGroup slotProps={{ root: { 'aria-label': 'Actions' } }} selectionMode="none" />;
// @ts-expect-error Multiple selection requires an array.
export const invalid: ButtonGroupProps = {
  slotProps: { root: { 'aria-label': 'Invalid' } },
  selectionMode: 'multiple',
  value: 'one',
};
// @ts-expect-error Ordinary action groups have no selected value.
export const invalidAction: ButtonGroupProps = {
  slotProps: { root: { 'aria-label': 'Invalid' } },
  selectionMode: 'none',
  value: 'one',
};
// @ts-expect-error Each selectable child has a stable value.
export const missingValue = <ButtonGroupButton>Missing value</ButtonGroupButton>;
