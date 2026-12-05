import { Children, cloneElement, createElement, isValidElement } from 'react';
import type { ComponentPropsWithRef, ElementType, Key, ReactElement, ReactNode } from 'react';
import { mergeSlotProps } from './merge-slot-props';
import { mergeSlotRefs } from './merge-slot-refs';
import { resolveSlotProps } from './resolve-slot-props';
import type { SlotPropsValue } from './slots.types';

interface SlotRegistration {
  readonly nativeSlot: string;
  readonly selectedFromPressed?: boolean;
}

const slotRoots = new WeakMap<object, SlotRegistration>();
const slotAdapters = new WeakMap<object, ElementType>();

/** Internal composition metadata; it does not add native props to a component's public API. */
export function registerSlotComponent(
  component: ElementType,
  nativeSlot = 'root',
  options: { readonly selectedFromPressed?: boolean } = {},
) {
  if (typeof component !== 'string') {
    slotRoots.set(component, { nativeSlot, ...options });
  }
}

type NativeProps = ComponentPropsWithRef<'div'> & { readonly disabled?: boolean };
interface ElementProps {
  readonly id?: string;
  readonly children?: unknown;
  readonly disabled?: boolean;
  readonly selected?: boolean;
  readonly slotProps?: Readonly<Record<string, SlotPropsValue<NativeProps, unknown> | undefined>>;
}

/** Flight may defer JSX passed through a server composition. Let React resolve its opaque child. */
export function resolveSlotElement<Props>(element: ReactElement<Props>): ReactElement<Props> {
  if (isValidElement<Props>(element)) {
    return element;
  }

  const resolved: ReactNode[] = [];

  // Unlike toArray, traversal preserves the original element identity and its key.
  Children.forEach(element, (child) => {
    resolved.push(child);
  });

  const child = resolved[0];

  if (resolved.length !== 1 || !isValidElement<Props>(child)) {
    throw new TypeError('A native slot requires one React element.');
  }

  return child;
}

/** Read a static native identity before a primitive registers its trigger. Never evaluate owner callbacks. */
export function getSlotElementId(element: ReactElement | undefined): string | undefined {
  if (!element) {
    return undefined;
  }

  const nativeSlot = typeof element.type === 'string' ? undefined : slotRoots.get(element.type)?.nativeSlot;
  const props = element.props as ElementProps;

  if (!nativeSlot) {
    return props.id;
  }

  const nativeProps = props.slotProps?.[nativeSlot];

  return typeof nativeProps === 'function' ? undefined : nativeProps?.id;
}

function mergeNativeProps(first: NativeProps | undefined, second: NativeProps): NativeProps {
  const merged = mergeSlotProps<'div'>(second, first);
  const ref = mergeSlotRefs(first?.ref, second.ref);

  // A composed trigger retains the primitive's registered identities and live ARIA relationships.
  const protectedProps = [
    'id',
    'role',
    'tabIndex',
    'aria-current',
    'aria-controls',
    'aria-expanded',
    'aria-haspopup',
    'aria-describedby',
    'aria-labelledby',
    'aria-checked',
    'aria-selected',
    'aria-pressed',
    'aria-disabled',
    'disabled',
  ] as const;

  for (const name of protectedProps) {
    if (second[name] !== undefined) {
      Object.assign(merged, { [name]: second[name] });
    }
  }

  const descriptionIds = new Set(
    [first?.['aria-describedby'], second['aria-describedby']].flatMap(
      (value) => value?.trim().split(/\s+/).filter(Boolean) ?? [],
    ),
  );

  if (descriptionIds.size > 0) {
    Object.assign(merged, { 'aria-describedby': [...descriptionIds].join(' ') });
  }

  return { ...merged, ...(ref ? { ref } : {}) };
}

/** Route primitive render props to the native slot of own-prop-only library components. */
export function renderSlotElement<Props extends object>(element: ReactElement, nativeProps: Props): ReactElement {
  const registration = typeof element.type === 'string' ? undefined : slotRoots.get(element.type);
  const nativeSlot = registration?.nativeSlot;
  const original = element.props as ElementProps;
  const injected = nativeProps as NativeProps;

  if (!nativeSlot) {
    return cloneElement(element as ReactElement<NativeProps>, mergeNativeProps(element.props as NativeProps, injected));
  }

  const { children, ...injectedRoot } = injected;
  const slot = original.slotProps?.[nativeSlot];
  const mergedSlot =
    typeof slot === 'function'
      ? (state: unknown) => mergeNativeProps(resolveSlotProps(slot, state), injectedRoot)
      : mergeNativeProps(slot, injectedRoot);

  return cloneElement(element as ReactElement<ElementProps>, {
    ...(children !== undefined ? { children } : {}),
    ...(injected.disabled !== undefined ? { disabled: injected.disabled || original.disabled === true } : {}),
    ...(registration?.selectedFromPressed && injected['aria-pressed'] !== undefined
      ? { selected: injected['aria-pressed'] === true || injected['aria-pressed'] === 'true' }
      : {}),
    slotProps: { ...original.slotProps, [nativeSlot]: mergedSlot },
  });
}

/** Adapt an optional custom slot element to Base UI's render callback, including library roots. */
export function slotRender(element: ReactElement | undefined): ((props: object) => ReactElement) | undefined {
  if (!element) {
    return undefined;
  }

  return (props) => renderSlotElement(element, props);
}

/** Create a native or custom slot, routing DOM props through a registered library component. */
export function createSlotElement(elementType: ElementType, props: object, ...children: ReactNode[]): ReactElement {
  if (typeof elementType === 'string' || !slotRoots.has(elementType)) {
    return createElement(elementType, props, ...children);
  }

  const original = props as { readonly children?: ReactNode };
  // React props may expose a reserved-key warning getter rather than a config value.
  const keyProperty = Object.getOwnPropertyDescriptor(props, 'key') as { readonly value?: Key } | undefined;
  const key = keyProperty?.value;
  let content = children;

  if (content.length === 0 && original.children !== undefined) {
    content = [original.children];
  }

  const element = createElement(elementType, key === undefined ? undefined : { key }, ...content);
  const nativeProps = { ...props } as Record<string, unknown>;

  delete nativeProps.key;
  delete nativeProps.children;

  return renderSlotElement(element, nativeProps);
}

/** A stable JSX-compatible adapter for a native slot replaced with a registered library component. */
export function slotComponent(component: ElementType): ElementType {
  if (typeof component === 'string' || !slotRoots.has(component)) {
    return component;
  }

  const cached = slotAdapters.get(component);

  if (cached) {
    return cached;
  }

  const Slot = (props: NativeProps) => createSlotElement(component, props);

  slotAdapters.set(component, Slot);

  return Slot;
}
