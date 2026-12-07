export const breadcrumbsClasses = {
  root: 'md3e-Breadcrumbs-root',
  list: 'md3e-Breadcrumbs-list',
  item: 'md3e-Breadcrumbs-item',
  lastItem: 'md3e-Breadcrumbs-lastItem',
  separator: 'md3e-Breadcrumbs-separator',
  defaultSeparator: 'md3e-Breadcrumbs-defaultSeparator',
  noWrap: 'md3e-Breadcrumbs-noWrap',
} as const;

export type BreadcrumbsClassKey = keyof typeof breadcrumbsClasses;
