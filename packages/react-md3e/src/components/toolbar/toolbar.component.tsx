import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import { createSlotElement, registerSlotComponent } from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { ToolbarBehavior } from './toolbar-behavior/toolbar-behavior.component';
import { toolbarClasses } from './toolbar.classes';
import { toolbarRoot, toolbarControls, toolbarSurface, toolbarRegion, toolbarFab } from './toolbar.styles';
import type { ToolbarOwnerState, ToolbarProps } from './toolbar.types';

const placementClasses = {
  top: toolbarClasses.placementTop,
  bottom: toolbarClasses.placementBottom,
  start: toolbarClasses.placementStart,
  end: toolbarClasses.placementEnd,
} satisfies Record<ToolbarOwnerState['placement'], string>;
const alignmentClasses = {
  'start': toolbarClasses.alignStart,
  'center': toolbarClasses.alignCenter,
  'end': toolbarClasses.alignEnd,
  'space-between': toolbarClasses.alignSpaceBetween,
  'responsive': toolbarClasses.alignResponsive,
} satisfies Record<ToolbarOwnerState['align'], string>;
const elevationClasses = {
  0: toolbarClasses.elevation0,
  1: toolbarClasses.elevation1,
  2: toolbarClasses.elevation2,
  3: toolbarClasses.elevation3,
} satisfies Record<ToolbarOwnerState['elevation'], string>;
const fabPositionClasses = {
  start: toolbarClasses.fabPositionStart,
  end: toolbarClasses.fabPositionEnd,
} satisfies Record<ToolbarOwnerState['fabPosition'], string>;

/** Server-owned layout and tokens; behavior is an independent, optional client boundary. */
export function Toolbar({
  variant = 'docked',
  color = 'standard',
  orientation = 'horizontal',
  position = 'static',
  placement = 'bottom',
  align = variant === 'docked' ? 'responsive' : 'center',
  fullWidth = true,
  shape = 'square',
  dense = false,
  elevation = 3,
  leading,
  children,
  trailing,
  primaryAction,
  fab,
  fabPosition = 'end',
  expanded,
  defaultExpanded = true,
  onExpandedChange,
  scrollBehavior = 'none',
  scrollTarget,
  scrollThreshold = 40,
  keyboardNavigation = true,
  loopFocus = true,
  slots,
  slotProps,
}: ToolbarProps) {
  const initialExpanded = expanded ?? defaultExpanded;
  const interactive = keyboardNavigation || scrollBehavior !== 'none' || expanded !== undefined || !!onExpandedChange;
  const hasFab = fab != null && typeof fab !== 'boolean';
  const hasPrimary = primaryAction != null && typeof primaryAction !== 'boolean';
  const canCollapse = hasFab || hasPrimary;
  const leadingContent = hasPrimary ? (
    <>
      {leading}
      {children}
    </>
  ) : (
    leading
  );
  const ownerState: ToolbarOwnerState = {
    variant,
    color,
    orientation,
    position,
    placement,
    align,
    fullWidth: variant === 'docked' && fullWidth,
    shape,
    dense,
    elevation: variant === 'floating' ? elevation : 0,
    fabPosition,
    expanded: initialExpanded,
    keyboardNavigation,
    loopFocus,
    scrollBehavior,
    scrollThreshold,
    hasFab,
    hasPrimary,
  };
  const rootProps = mergeSlotProps<'div'>(
    {
      className: [
        toolbarRoot,
        toolbarClasses.root,
        toolbarClasses[variant],
        toolbarClasses[color],
        toolbarClasses[orientation],
        toolbarClasses[position],
        placementClasses[placement],
        alignmentClasses[align],
        variant === 'docked' && fullWidth && toolbarClasses.fullWidth,
        variant === 'docked' && toolbarClasses[shape],
        variant === 'docked' && dense && toolbarClasses.dense,
        elevationClasses[ownerState.elevation],
        hasPrimary && toolbarClasses.withPrimary,
        hasFab && toolbarClasses.withFab,
        hasFab && fabPositionClasses[fabPosition],
      ]
        .filter(Boolean)
        .join(' '),
    },
    resolveSlotProps(slotProps?.root, ownerState),
  );
  const { 'aria-label': label, 'aria-labelledby': labelledBy } = rootProps;

  if (!label?.trim() && !labelledBy?.trim()) {
    throw new TypeError('Toolbar requires a non-empty aria-label or aria-labelledby in slotProps.root.');
  }

  if (variant === 'docked' && orientation !== 'horizontal') {
    throw new TypeError('Docked Toolbar supports horizontal orientation only.');
  }

  if (variant === 'floating' && (!initialExpanded || scrollBehavior === 'collapse') && !canCollapse) {
    throw new TypeError('Collapsible Toolbar requires primaryAction or fab.');
  }

  if (scrollBehavior === 'hide' && !initialExpanded) {
    throw new TypeError('Toolbar hiding and collapse are mutually exclusive.');
  }

  if (!Number.isFinite(scrollThreshold) || scrollThreshold <= 0) {
    throw new TypeError('Toolbar scrollThreshold must be a positive finite number.');
  }

  const surfaceProps = mergeSlotProps<'div'>(
    { className: `${toolbarSurface} ${toolbarClasses.surface}` },
    resolveSlotProps(slotProps?.surface, ownerState),
  );
  const controlsProps = mergeSlotProps<'div'>(
    { className: `${toolbarControls} ${toolbarClasses.controls}` },
    resolveSlotProps(slotProps?.controls, ownerState),
  );
  const content = (
    <>
      {createSlotElement(
        slots?.surface ?? 'div',
        {
          ...surfaceProps,
          'data-md3-toolbar-surface': '',
          'data-md3-toolbar-collapsible': hasFab ? '' : undefined,
          'data-has-primary': hasPrimary,
          'inert': hasFab && !initialExpanded,
        },
        (leadingContent != null || hasPrimary) &&
          createSlotElement(
            slots?.leading ?? 'div',
            {
              ...mergeSlotProps<'div'>(
                { className: `${toolbarRegion} ${toolbarClasses.leading}` },
                resolveSlotProps(slotProps?.leading, ownerState),
              ),
              'data-md3-toolbar-region': 'leading',
              'data-md3-toolbar-collapsible': '',
              'inert': !initialExpanded,
            },
            leadingContent,
          ),
        !hasPrimary &&
          children != null &&
          createSlotElement(
            slots?.middle ?? 'div',
            {
              ...mergeSlotProps<'div'>(
                { className: `${toolbarRegion} ${toolbarClasses.middle}` },
                resolveSlotProps(slotProps?.middle, ownerState),
              ),
              'data-md3-toolbar-region': 'middle',
              'data-md3-toolbar-collapsible': '',
              'inert': !initialExpanded,
            },
            children,
          ),
        hasPrimary &&
          createSlotElement(
            slots?.primaryAction ?? 'div',
            {
              ...mergeSlotProps<'div'>(
                { className: `${toolbarRegion} ${toolbarClasses.primaryAction}` },
                resolveSlotProps(slotProps?.primaryAction, ownerState),
              ),
              'data-md3-toolbar-region': 'primary',
              'data-md3-toolbar-persistent': '',
            },
            primaryAction,
          ),
        trailing != null &&
          createSlotElement(
            slots?.trailing ?? 'div',
            {
              ...mergeSlotProps<'div'>(
                { className: `${toolbarRegion} ${toolbarClasses.trailing}` },
                resolveSlotProps(slotProps?.trailing, ownerState),
              ),
              'data-md3-toolbar-region': 'trailing',
              'data-md3-toolbar-collapsible': '',
              'inert': !initialExpanded,
            },
            trailing,
          ),
      )}
      {hasFab &&
        createSlotElement(
          slots?.fab ?? 'div',
          {
            ...mergeSlotProps<'div'>(
              { className: `${toolbarFab} ${toolbarClasses.fab}` },
              resolveSlotProps(slotProps?.fab, ownerState),
            ),
            'data-md3-toolbar-fab': '',
            'data-md3-toolbar-persistent': '',
          },
          fab,
        )}
    </>
  );
  const attributes = {
    ...controlsProps,
    'data-md3-toolbar-controls': '',
    'data-expanded': initialExpanded,
    'aria-label': label,
    'aria-labelledby': labelledBy,
    'aria-orientation': undefined,
  } as const;

  return createSlotElement(
    slots?.root ?? 'div',
    {
      ...rootProps,
      'role': undefined,
      'aria-label': undefined,
      'aria-labelledby': undefined,
      'aria-orientation': undefined,
      'data-md3-toolbar': '',
      'data-variant': variant,
      'data-color': color,
      'data-orientation': orientation,
      'data-position': position,
      'data-placement': placement,
      'data-align': align,
      'data-full-width': variant === 'docked' && fullWidth,
      'data-shape': shape,
      'data-dense': dense,
      'data-elevation': variant === 'floating' ? elevation : 0,
      'data-fab-position': fabPosition,
      'data-has-fab': hasFab,
    },
    interactive ? (
      <ToolbarBehavior
        nativeProps={attributes}
        root={slots?.controls}
        orientation={orientation}
        keyboardNavigation={keyboardNavigation}
        loopFocus={loopFocus}
        expanded={expanded}
        defaultExpanded={defaultExpanded}
        onExpandedChange={onExpandedChange}
        scrollBehavior={scrollBehavior}
        scrollTarget={scrollTarget}
        scrollThreshold={scrollThreshold}
      >
        {content}
      </ToolbarBehavior>
    ) : (
      createSlotElement(slots?.controls ?? 'div', { ...attributes, role: 'group', tabIndex: undefined }, content)
    ),
  );
}

registerSlotComponent(Toolbar, 'root');
