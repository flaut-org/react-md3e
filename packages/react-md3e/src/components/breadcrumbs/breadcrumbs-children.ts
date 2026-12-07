import { Children, Fragment, isValidElement } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { resolveSlotElement } from '../../internal/slots/render-slot-element';

interface BreadcrumbChild {
  readonly key: string;
  readonly content: ReactNode;
}

/** Public React traversal resolves deferred JSX; fragment paths preserve sibling key namespaces. */
export function collectBreadcrumbChildren(children: ReactNode, prefix = ''): BreadcrumbChild[] {
  return Children.toArray(children).flatMap((child, index) => {
    const element = isValidElement(child) ? resolveSlotElement(child) : undefined;
    const key = `${prefix}/${element?.key ?? index}`;

    if (element?.type === Fragment) {
      return collectBreadcrumbChildren(
        (element as ReactElement<{ readonly children?: ReactNode }>).props.children,
        key,
      );
    }

    if (typeof child === 'string' && child.trim().length === 0) {
      return [];
    }

    return [{ key, content: child }];
  });
}
