import { Divider } from '../divider.component';

export const vertical = <Divider orientation="vertical" flexItem decorative />;
// @ts-expect-error MD3 divider variants are explicit.
export const invalid = <Divider variant="dashed" />;
