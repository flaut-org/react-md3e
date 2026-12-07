export const breadcrumbsTokens = {
  color: '--md-comp-breadcrumbs-color',
  currentColor: '--md-comp-breadcrumbs-current-color',
  fontFamily: '--md-comp-breadcrumbs-font-family',
  fontSize: '--md-comp-breadcrumbs-font-size',
  lineHeight: '--md-comp-breadcrumbs-line-height',
  fontWeight: '--md-comp-breadcrumbs-font-weight',
  letterSpacing: '--md-comp-breadcrumbs-letter-spacing',
  gap: '--md-comp-breadcrumbs-gap',
  rowGap: '--md-comp-breadcrumbs-row-gap',
  separatorColor: '--md-comp-breadcrumbs-separator-color',
  separatorSize: '--md-comp-breadcrumbs-separator-size',
} as const;

export type BreadcrumbsTokenKey = keyof typeof breadcrumbsTokens;
