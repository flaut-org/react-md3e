import { NavigationSelection } from './navigation-selection/navigation-selection.component';
import { NavigationPanel } from './navigation-panel/navigation-panel.component';
import { navigationRoot, navigationHeader, navigationItems, navigationFooter } from './navigation.styles';
import type { NavigationInternalProps } from './navigation.types';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement } from '../../internal/slots/render-slot-element';
import { navigationAnatomyClasses } from './navigation-anatomy.classes';

/** Native server layout; only the nested selection owner and individual controls hydrate. */
export function Navigation({
  kind,
  value,
  defaultValue,
  onChange,
  header,
  footer,
  children,
  modal = false,
  open,
  defaultOpen,
  trigger,
  onOpenChange,
  onOpenChangeComplete,
  onClose,
  keepMounted,
  disableEscapeKeyDown,
  disableSwipe,
  container,
  initialFocus,
  finalFocus,
  classNames,
  slots,
  slotProps,
}: NavigationInternalProps) {
  const rootProps = mergeSlotProps<'nav'>(
    { className: `${navigationRoot} ${navigationAnatomyClasses.root} ${classNames?.root ?? ''}` },
    slotProps.root,
  );

  if (!rootProps['aria-label']?.trim() && !rootProps['aria-labelledby']?.trim()) {
    throw new TypeError('Navigation requires a non-empty aria-label or aria-labelledby.');
  }

  const content = createSlotElement(
    slots?.root ?? 'nav',
    {
      ...rootProps,
      'role': 'navigation',
      'data-md3-navigation': kind,
    },
    header != null
      ? createSlotElement(
          slots?.header ?? 'div',
          {
            ...mergeSlotProps<'div'>(
              { className: `${navigationHeader} ${classNames?.header ?? ''}` },
              slotProps?.header,
            ),
            'data-md3-navigation-header': '',
          },
          header,
        )
      : null,
    createSlotElement(
      slots?.items ?? 'div',
      {
        ...mergeSlotProps<'div'>({ className: `${navigationItems} ${classNames?.items ?? ''}` }, slotProps?.items),
        'data-md3-navigation-items': '',
      },
      children,
    ),
    footer != null
      ? createSlotElement(
          slots?.footer ?? 'div',
          {
            ...mergeSlotProps<'div'>(
              { className: `${navigationFooter} ${classNames?.footer ?? ''}` },
              slotProps?.footer,
            ),
            'data-md3-navigation-footer': '',
          },
          footer,
        )
      : null,
  );

  return (
    <NavigationSelection value={value} defaultValue={defaultValue} onChange={onChange}>
      {modal ? (
        <NavigationPanel
          kind={kind}
          aria-label={rootProps['aria-label']}
          aria-labelledby={rootProps['aria-labelledby']}
          dir={rootProps.dir}
          open={open}
          defaultOpen={defaultOpen}
          trigger={trigger}
          onOpenChange={onOpenChange}
          onOpenChangeComplete={onOpenChangeComplete}
          onClose={onClose}
          keepMounted={keepMounted}
          disableEscapeKeyDown={disableEscapeKeyDown}
          disableSwipe={disableSwipe}
          container={container}
          initialFocus={initialFocus}
          finalFocus={finalFocus}
          classNames={classNames}
          slots={slots}
          slotProps={slotProps}
        >
          {content}
        </NavigationPanel>
      ) : (
        content
      )}
    </NavigationSelection>
  );
}
