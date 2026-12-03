import { Button } from '../button.component';
import type { ButtonSlotProps } from '../button.types';

export const valid = <Button variant="tonal" size="extraLarge" shape="square" selected />;
// @ts-expect-error MD2 aliases are not part of the public API.
export const obsolete = <Button variant="contained" />;
// @ts-expect-error MD3 text buttons have no toggle state.
export const textToggle = <Button variant="text" selected />;

export const icons = <Button startIcon={<svg />} endIcon={<svg />} disableRipple />;

export const link = (
  <Button
    href="/articles"
    slotProps={{ root: { target: '_blank', ref: (element: HTMLAnchorElement | null) => element?.focus() } }}
  >
    Articles
  </Button>
);
export const typedLink = <Button component="a" href="/articles" />;
export const busy = (
  <Button loading loadingIndicator={<span>Working</span>} fullWidth>
    Search
  </Button>
);
export const wrongRef: ButtonSlotProps = {
  root: {
    // @ts-expect-error Native button refs cannot reference anchors.
    ref: (element: HTMLAnchorElement | null) => element?.focus(),
  },
};
