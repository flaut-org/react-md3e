import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { collectBreadcrumbChildren } from './breadcrumbs-children';
import { breadcrumbsClasses } from './breadcrumbs.classes';
import { breadcrumbsRoot } from './breadcrumbs.styles';
import type { BreadcrumbsItemOwnerState, BreadcrumbsOwnerState, BreadcrumbsProps } from './breadcrumbs.types';

/** Native hierarchical navigation with Material presentation and no client boundary. */
export function Breadcrumbs({ children, separator, wrap = true, slots, slotProps }: BreadcrumbsProps) {
  const items = collectBreadcrumbChildren(children);

  if (items.length === 0) {
    return null;
  }

  const ownerState: BreadcrumbsOwnerState = { wrap };
  const rootProps = resolveSlotProps(slotProps?.root, ownerState);
  const root = mergeSlotProps<'nav'>(
    {
      className: [breadcrumbsRoot, breadcrumbsClasses.root, !wrap && breadcrumbsClasses.noWrap]
        .filter(Boolean)
        .join(' '),
    },
    rootProps,
  );
  const list = mergeSlotProps<'ol'>(
    { className: breadcrumbsClasses.list },
    resolveSlotProps(slotProps?.list, ownerState),
  );
  const content = items.map((item, index) => {
    const state: BreadcrumbsItemOwnerState = { ...ownerState, index, last: index === items.length - 1 };
    const itemProps = mergeSlotProps<'li'>(
      {
        className: [breadcrumbsClasses.item, state.last && breadcrumbsClasses.lastItem].filter(Boolean).join(' '),
      },
      resolveSlotProps(slotProps?.item, state),
    );
    const decoration =
      index > 0 && separator !== null
        ? createSlotElement(
            slots?.separator ?? 'span',
            {
              ...mergeSlotProps<'span'>(
                {
                  className: [
                    breadcrumbsClasses.separator,
                    separator === undefined && breadcrumbsClasses.defaultSeparator,
                  ]
                    .filter(Boolean)
                    .join(' '),
                },
                resolveSlotProps(slotProps?.separator, state),
              ),
              'aria-hidden': true,
              'inert': true,
            },
            separator,
          )
        : null;

    return createSlotElement(slots?.item ?? 'li', { ...itemProps, key: item.key }, decoration, item.content);
  });

  return createSlotElement(
    slots?.root ?? 'nav',
    {
      ...root,
      'aria-label': root['aria-label'] ?? (root['aria-labelledby'] ? undefined : 'Breadcrumb'),
      'role': 'navigation',
      'data-md3-breadcrumbs': '',
      'data-wrap': wrap,
    },
    createSlotElement(slots?.list ?? 'ol', { ...list, role: 'list' }, content),
  );
}

registerSlotComponent(Breadcrumbs, 'root');
