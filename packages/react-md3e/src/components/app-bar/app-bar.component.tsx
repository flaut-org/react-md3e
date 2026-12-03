import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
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
  const rootProps = mergeSlotProps<'header'>({ className: appBarRoot }, resolveSlotProps(slotProps?.root, ownerState));
  const label = isSearch ? null : (
    <div className={appBarLabel} data-md3-app-bar-label="">
      {children ?? (
        <>
          {title != null &&
            createSlotElement(
              slots?.title ?? 'div',
              {
                ...mergeSlotProps<'div'>(
                  { className: titles[titleVariant] },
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
                  { className: subtitles[titleVariant] },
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
    <div className={appBarContent} data-md3-app-bar-content="">
      <div className={appBarRow} data-md3-app-bar-row="">
        {createSlotElement(
          slots?.navigationIcon ?? 'div',
          {
            ...mergeSlotProps<'div'>(
              { className: appBarNavigation },
              resolveSlotProps(slotProps?.navigationIcon, ownerState),
            ),
            'data-md3-app-bar-navigation': '',
          },
          navigationIcon,
        )}
        {isSearch ? (
          <div className={appBarSearch} data-md3-app-bar-search="" data-title-align={titleAlign}>
            {children}
          </div>
        ) : (
          titleContent
        )}
        {createSlotElement(
          slots?.actions ?? 'div',
          {
            ...mergeSlotProps<'div'>({ className: appBarActions }, resolveSlotProps(slotProps?.actions, ownerState)),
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
      className={appBarScrollFrame}
      data-md3-app-bar-scroll-frame=""
      data-position={position}
      data-scroll-behavior={behavior}
    >
      {header}
    </div>
  );
}

registerSlotComponent(AppBar, 'root');
