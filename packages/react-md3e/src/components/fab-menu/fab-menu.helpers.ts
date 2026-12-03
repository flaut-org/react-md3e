import { Children, Fragment, cloneElement, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { renderSlotElement } from '../../internal/slots/render-slot-element';
import type { SlotProps, SlotPropsValue } from '../../internal/slots/slots.types';

/** RSC may already have resolved passive FabMenuItem wrappers to Menu's client controls. */
export function fabMenuItems(children: ReactNode): ReactElement[] {
  const items: ReactElement[] = [];

  Children.toArray(children).forEach((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) {
      throw new TypeError('FabMenu children must be FabMenuItem elements.');
    }

    if (child.type === Fragment) {
      items.push(
        ...fabMenuItems(child.props.children).map((item) => cloneElement(item, { key: `${child.key}/${item.key}` })),
      );
    } else {
      items.push(child);
    }
  });

  return items;
}

interface IndexedFabMenuItemProps {
  readonly slotProps?: Readonly<Record<string, unknown>> & {
    readonly root?: SlotPropsValue<SlotProps<'div'>, unknown>;
  };
}

export function indexFabMenuItems(items: readonly ReactElement[]) {
  return items.map((item, index) => {
    const indexed = renderSlotElement(item, { 'data-fab-index': index }) as ReactElement<IndexedFabMenuItemProps>;
    const root = indexed.props.slotProps?.root;

    if (root) {
      return cloneElement(indexed, {
        key: item.key ?? index,
        slotProps: {
          ...indexed.props.slotProps,
          root:
            typeof root === 'function'
              ? (state: unknown) => ({ ...root(state), 'data-fab-index': index })
              : { ...root, 'data-fab-index': index },
        },
      });
    }

    return cloneElement(indexed, { key: item.key ?? index });
  });
}
