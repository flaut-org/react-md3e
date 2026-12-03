import { RadioGroup } from '../radio-group.component';

export const group = (
  <RadioGroup
    name="cabin"
    value="economy"
    row
    onChange={(event, value) => {
      event.preventDefault();

      return value;
    }}
  />
);
// @ts-expect-error this slice supports string values only.
export const invalidValue = <RadioGroup value={42} />;
