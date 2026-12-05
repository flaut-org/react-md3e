import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { appBarClasses } from './app-bar.classes';
import {
  appBarRoot,
  appBarRow,
  appBarNavigation,
  appBarActions,
  appBarLabel,
  appBarSearch,
  appBarSmallTitle,
  appBarMediumTitle,
  appBarLargeTitle,
  appBarSmallSubtitle,
  appBarMediumSubtitle,
  appBarLargeSubtitle,
  appBarContent,
  appBarScrollFrame,
} from './app-bar.styles';
import { AppBarScroll } from './app-bar-scroll/app-bar-scroll.component';
import type { AppBarOwnerState, AppBarProps } from './app-bar.types';

const titles = { small: appBarSmallTitle, mediumFlexible: appBarMediumTitle, largeFlexible: appBarLargeTitle };
const subtitles = {
  small: appBarSmallSubtitle,
  mediumFlexible: appBarMediumSubtitle,
  largeFlexible: appBarLargeSubtitle,
};
const variantClasses = {
  small: appBarClasses.small,
  search: appBarClasses.searchVariant,
  mediumFlexible: appBarClasses.mediumFlexible,
  largeFlexible: appBarClasses.largeFlexible,
} as const;
const positionClasses = {
  fixed: appBarClasses.positionFixed,
  absolute: appBarClasses.positionAbsolute,
  sticky: appBarClasses.positionSticky,
  static: appBarClasses.positionStatic,
  relative: appBarClasses.positionRelative,
} as const;
const titleAlignClasses = { start: appBarClasses.titleAlignStart, center: appBarClasses.titleAlignCenter } as const;
const scrollClasses = {
  none: appBarClasses.scrollNone,
  pinned: appBarClasses.scrollPinned,
  enterAlways: appBarClasses.scrollEnterAlways,
  exitUntilCollapsed: appBarClasses.scrollExitUntilCollapsed,
} as const;

/** Server-compatible app-bar layout. Actions may contain independent client components. */
export function AppBar({
  title,
  subtitle,
  navigationIcon,
  actions,
  children,
  variant = 'small',
  position = 'fixed',
  titleAlign = 'start',
  scrolled,
  scrollBehavior,
  scrollTarget,
  slots,
  slotProps,
}: AppBarProps) {
  const isSearch = variant === 'search';
  const behavior = scrollBehavior ?? 'none';
  const isCompact = variant === 'small' || isSearch;
  const titleVariant = isSearch ? 'small' : variant;
  const hasSubtitle = !isSearch && children == null && subtitle != null && subtitle !== false;
  const ownerState: AppBarOwnerState = {
    title,
    subtitle,
    navigationIcon,
    actions,
    children,
    variant,
    position,
    titleAlign,
    scrolled,
    scrollBehavior: behavior,
    ...(scrollTarget !== undefined ? { scrollTarget } : {}),
    hasSubtitle,
  };
  const positionClass = positionClasses[position];
  const scrollClass = scrollClasses[behavior];
  const alignClass = titleAlignClasses[titleAlign];
  const rootClass = [
    appBarRoot,
    appBarClasses.root,
    variantClasses[variant],
    positionClass,
    scrollClass,
    alignClass,
    hasSubtitle ? appBarClasses.hasSubtitle : '',
  ]
    .filter(Boolean)
    .join(' ');
  const rootProps = mergeSlotProps<'header'>({ className: rootClass }, resolveSlotProps(slotProps?.root, ownerState));
  const label = isSearch ? null : (
    <div className={`${appBarLabel} ${appBarClasses.label}`} data-md3-app-bar-label="">
      {children ?? (
        <>
          {title != null &&
            createSlotElement(
              slots?.title ?? 'div',
              {
                ...mergeSlotProps<'div'>(
                  { className: `${titles[titleVariant]} ${appBarClasses.title}` },
                  resolveSlotProps(slotProps?.title, ownerState),
                ),
                'data-md3-app-bar-title': '',
              },
              title,
            )}
          {hasSubtitle &&
            createSlotElement(
              slots?.subtitle ?? 'div',
              {
                ...mergeSlotProps<'div'>(
                  { className: `${subtitles[titleVariant]} ${appBarClasses.subtitle}` },
                  resolveSlotProps(slotProps?.subtitle, ownerState),
                ),
                'data-md3-app-bar-subtitle': '',
              },
              subtitle,
            )}
        </>
      )}
    </div>
  );
  const titleContent = isCompact ? label : <div />;
  const header = createSlotElement(
    slots?.root ?? 'header',
    {
      ...rootProps,
      'data-md3-app-bar': '',
      'data-variant': variant,
      'data-position': position,
      'data-title-align': titleAlign,
      'data-scrolled': scrolled ?? false,
      'data-scroll-behavior': behavior,
      'data-has-subtitle': hasSubtitle,
    },
    <div className={`${appBarContent} ${appBarClasses.content}`} data-md3-app-bar-content="">
      <div className={`${appBarRow} ${appBarClasses.row}`} data-md3-app-bar-row="">
        {createSlotElement(
          slots?.navigationIcon ?? 'div',
          {
            ...mergeSlotProps<'div'>(
              { className: `${appBarNavigation} ${appBarClasses.navigationIcon}` },
              resolveSlotProps(slotProps?.navigationIcon, ownerState),
            ),
            'data-md3-app-bar-navigation': '',
          },
          navigationIcon,
        )}
        {isSearch ? (
          <div
            className={`${appBarSearch} ${appBarClasses.search} ${alignClass}`}
            data-md3-app-bar-search=""
            data-title-align={titleAlign}
          >
            {children}
          </div>
        ) : (
          titleContent
        )}
        {createSlotElement(
          slots?.actions ?? 'div',
          {
            ...mergeSlotProps<'div'>(
              { className: `${appBarActions} ${appBarClasses.actions}` },
              resolveSlotProps(slotProps?.actions, ownerState),
            ),
            'data-md3-app-bar-actions': '',
          },
          actions,
        )}
      </div>
      {!isCompact && label}
    </div>,
    behavior !== 'none' ? <AppBarScroll behavior={behavior} target={scrollTarget} scrolled={scrolled} /> : null,
  );

  return (
    <div
      className={`${appBarScrollFrame} ${appBarClasses.scrollFrame} ${positionClass} ${scrollClass}`}
      data-md3-app-bar-scroll-frame=""
      data-position={position}
      data-scroll-behavior={behavior}
    >
      {header}
    </div>
  );
}

registerSlotComponent(AppBar, 'root');
