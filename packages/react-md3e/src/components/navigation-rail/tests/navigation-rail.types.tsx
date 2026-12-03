import { NavigationRail, NavigationItem } from '@flaut-travel/react-md3e/navigation-rail';

const slotProps = { root: { 'aria-label': 'Primary' } };

export const standardRailType = (
  <NavigationRail slotProps={slotProps} expanded indicator="fullWidth" header="Header">
    <NavigationItem value="home">Home</NavigationItem>
  </NavigationRail>
);
export const modalRailType = (
  <NavigationRail
    variant="modal"
    slotProps={slotProps}
    defaultOpen
    keepMounted
    onClose={(_event, reason) => reason !== 'swipe'}
  />
);
// @ts-expect-error Modal rails use open/defaultOpen; their content is always expanded.
export const invalidModalExpansion = <NavigationRail variant="modal" slotProps={slotProps} expanded />;
// @ts-expect-error A baseline rail has no modal configuration.
export const invalidBaselineModal = <NavigationRail variant="modal" slotProps={slotProps} appearance="baseline" />;
