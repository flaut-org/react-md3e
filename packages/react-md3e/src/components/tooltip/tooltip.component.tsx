'use client';

import { createElement, useId } from 'react';
import type { ComponentPropsWithRef, ReactElement } from 'react';
import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip';
import { Popover as BasePopover } from '@base-ui/react/popover';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { usePortalContainer } from '../../internal/hooks/use-portal-container.hook';
import { useMergedRefs } from '../../internal/hooks/use-merged-refs.hook';
import { useTooltipController } from '../../internal/hooks/use-tooltip-controller.hook';
import { mergeSlotProps } from '../../internal/slots/merge-slot-props';
import {
  createSlotElement,
  getSlotElementId,
  renderSlotElement,
  slotRender,
} from '../../internal/slots/render-slot-element';
import { resolveSlotProps } from '../../internal/slots/resolve-slot-props';
import { hasTooltipContent } from './tooltip.helpers';
import { tooltipClasses } from './tooltip.classes';
import {
  tooltipPortal,
  tooltipPositioner,
  tooltipPopup,
  tooltipScrollport,
  tooltipHeadline,
  tooltipBody,
  tooltipActions,
  tooltipArrow,
} from './tooltip.styles';
import type { TooltipOwnerState, TooltipProps } from './tooltip.types';

export function Tooltip(inProps: TooltipProps) {
  const { slots, slotProps, ...ownProps } = inProps;
  const {
    title,
    children,
    open,
    defaultOpen,
    onOpenChange,
    variant = 'plain',
    headline,
    actions,
    persistent = false,
    placement = variant === 'rich' ? 'bottom-start' : 'top',
    enterDelay = 500,
    leaveDelay = 100,
    enterTouchDelay = 700,
    leaveTouchDelay = 1500,
    disableTouchListener = false,
    disableInteractive,
    disableHoverablePopup = false,
    arrow = false,
    offset = 4,
    disabled = false,
    container,
  } = ownProps;
  const generatedId = useId();
  const child = children as ReactElement<Pick<ComponentPropsWithRef<'button'>, 'id' | 'aria-describedby'>>;
  const rich = variant === 'rich';
  const hasHeadline = hasTooltipContent(headline);
  const hasActions = hasTooltipContent(actions);
  const isDisabled = disabled || !hasTooltipContent(title);
  const isNoninteractive = !rich && (disableInteractive ?? disableHoverablePopup);
  const {
    isOpen,
    requestChange,
    popupRef: internalPopupRef,
    setTriggerRef,
    clearTimers,
    triggerProps: controllerTriggerProps,
    onTriggerFocus,
    hasFocus,
  } = useTooltipController({
    open,
    defaultOpen,
    onOpenChange,
    disabled: isDisabled,
    enterTouchDelay,
    leaveTouchDelay,
    disableTouchListener,
    rich,
    persistent,
  });
  const ownerState: TooltipOwnerState = {
    ...ownProps,
    variant,
    open: isOpen,
    disabled: isDisabled,
    persistent,
    placement,
    enterDelay,
    leaveDelay,
    enterTouchDelay,
    leaveTouchDelay,
    disableTouchListener,
    disableInteractive: isNoninteractive,
    disableHoverablePopup: isNoninteractive,
    arrow,
    offset,
  };
  const rootSlotProps = resolveSlotProps(slotProps?.root, ownerState);
  const popperSlotProps = resolveSlotProps(slotProps?.popper, ownerState);
  const tooltipSlotProps = resolveSlotProps(slotProps?.tooltip, ownerState);
  const triggerSlotProps = resolveSlotProps(slotProps?.trigger, ownerState);
  const arrowSlotProps = resolveSlotProps(slotProps?.arrow, ownerState);
  const headlineSlotProps = resolveSlotProps(slotProps?.headline, ownerState);
  const bodySlotProps = resolveSlotProps(slotProps?.body, ownerState);
  const actionsSlotProps = resolveSlotProps(slotProps?.actions, ownerState);
  const popupId = tooltipSlotProps?.id ?? generatedId;
  const triggerId = triggerSlotProps?.id ?? getSlotElementId(child) ?? `${generatedId}-trigger`;
  const headlineId = headlineSlotProps?.id ?? `${popupId}-headline`;
  const popupRef = useMergedRefs(tooltipSlotProps?.ref, internalPopupRef);
  const triggerRef = useMergedRefs(triggerSlotProps?.ref, setTriggerRef);
  const { anchorRef, host, direction } = usePortalContainer(container, isOpen);
  const [side, edge] = placement.split('-');
  const align = edge ?? 'center';
  const resolvedDirection =
    tooltipSlotProps?.dir ?? popperSlotProps?.dir ?? rootSlotProps?.dir ?? triggerSlotProps?.dir ?? direction;
  const variantClass = tooltipClasses[variant];
  const stateClasses = [
    variantClass,
    isOpen && tooltipClasses.open,
    isDisabled && tooltipClasses.disabled,
    rich && persistent && tooltipClasses.persistent,
    isNoninteractive && tooltipClasses.noninteractive,
    arrow && tooltipClasses.withArrow,
  ]
    .filter(Boolean)
    .join(' ');
  const rootProps = mergeSlotProps<'div'>(
    { className: `${tooltipPortal} ${tooltipClasses.root} ${stateClasses}`, dir: resolvedDirection },
    rootSlotProps,
  );
  const popperProps = mergeSlotProps<'div'>(
    { className: `${tooltipPositioner} ${tooltipClasses.popper} ${variantClass}` },
    popperSlotProps,
  );
  const popupProps = mergeSlotProps<'div'>(
    {
      className: `${tooltipPopup} ${tooltipClasses.tooltip} ${stateClasses}`,
      dir: resolvedDirection,
      ...(rich ? { onPointerDown: () => clearTimers() } : {}),
    },
    tooltipSlotProps,
  );
  const triggerProps = mergeSlotProps<'button'>(
    {
      ...controllerTriggerProps,
      className: `${tooltipClasses.trigger} ${stateClasses}`,
      ...(rich ? { onFocus: onTriggerFocus } : {}),
    },
    triggerSlotProps,
  );
  const arrowProps = mergeSlotProps<'div'>(
    { className: `${tooltipArrow} ${tooltipClasses.arrow} ${variantClass}` },
    arrowSlotProps,
  );
  const headlineProps = mergeSlotProps<'div'>(
    { className: `${tooltipHeadline} ${tooltipClasses.headline}` },
    headlineSlotProps,
  );
  const bodyProps = mergeSlotProps<'div'>({ className: `${tooltipBody} ${tooltipClasses.body}` }, bodySlotProps);
  const actionsProps = mergeSlotProps<'div'>(
    { className: `${tooltipActions} ${tooltipClasses.actions}` },
    actionsSlotProps,
  );
  const positionerProps = {
    ...popperProps,
    'side': side as 'top' | 'bottom' | 'left' | 'right',
    'align': align as 'start' | 'end' | 'center',
    'sideOffset': offset + (arrow ? 8 : 0),
    'collisionPadding': 8,
    'positionMethod': 'fixed' as const,
    'data-variant': variant,
    'render': slotRender(slots?.popper ? createElement(slots.popper) : undefined),
  };
  const content = (
    <>
      {rich &&
        hasHeadline &&
        createSlotElement(
          slots?.headline ?? 'div',
          { ...headlineProps, 'id': headlineId, 'data-md3-tooltip-headline': '' },
          headline,
        )}
      {createSlotElement(slots?.body ?? 'div', { ...bodyProps, 'data-md3-tooltip-body': '' }, title)}
      {rich &&
        hasActions &&
        createSlotElement(slots?.actions ?? 'div', { ...actionsProps, 'data-md3-tooltip-actions': '' }, actions)}
    </>
  );
  const handleChange = (
    next: boolean,
    details: BaseTooltip.Root.ChangeEventDetails | BasePopover.Root.ChangeEventDetails,
  ) => {
    if (
      rich &&
      ((!persistent && details.reason === 'trigger-press') ||
        (!next && details.reason === 'trigger-hover' && hasFocus()))
    ) {
      details.cancel();
    } else if (!requestChange(next, details.event)) {
      details.cancel();
    } else if (rich && next && details.reason === 'trigger-hover') {
      // Cancel the primitive hover transition after accepting controlled state so its nonmodal
      // focus manager remains active for a subsequent keyboard transition into rich actions.
      details.cancel();
    }
  };

  if (rich && !hasHeadline && !popupProps['aria-label']?.trim() && !popupProps['aria-labelledby']?.trim()) {
    throw new TypeError(
      'Rich Tooltip requires a non-empty headline or aria-label/aria-labelledby in slotProps.tooltip.',
    );
  }

  if (rich) {
    return (
      <DirectionProvider direction={resolvedDirection === 'rtl' ? 'rtl' : 'ltr'}>
        <BasePopover.Root open={isOpen} triggerId={triggerId} onOpenChange={handleChange} modal={false}>
          <span hidden ref={anchorRef} />
          <BasePopover.Trigger
            {...triggerProps}
            ref={triggerRef}
            id={triggerId}
            render={(primitiveProps) => renderSlotElement(child, primitiveProps)}
            nativeButton={typeof child.type !== 'string' || child.type === 'button'}
            openOnHover={!persistent && !isDisabled}
            delay={enterDelay}
            closeDelay={leaveDelay}
          />
          <BasePopover.Portal
            {...rootProps}
            container={host}
            render={slotRender(slots?.root ? createElement(slots.root) : undefined)}
          >
            <BasePopover.Positioner {...positionerProps}>
              <BasePopover.Popup
                {...popupProps}
                ref={popupRef}
                id={popupId}
                role="dialog"
                aria-modal={undefined}
                aria-labelledby={popupProps['aria-labelledby'] ?? (hasHeadline ? headlineId : undefined)}
                initialFocus={false}
                data-md3-tooltip=""
                data-variant={variant}
                render={slotRender(slots?.tooltip ? createElement(slots.tooltip) : undefined)}
              >
                {arrow && (
                  <BasePopover.Arrow
                    {...arrowProps}
                    aria-hidden="true"
                    data-variant={variant}
                    render={slotRender(slots?.arrow ? createElement(slots.arrow) : undefined)}
                  />
                )}
                <div className={`${tooltipScrollport} ${tooltipClasses.scrollport}`}>{content}</div>
              </BasePopover.Popup>
            </BasePopover.Positioner>
          </BasePopover.Portal>
        </BasePopover.Root>
      </DirectionProvider>
    );
  }

  return (
    <DirectionProvider direction={resolvedDirection === 'rtl' ? 'rtl' : 'ltr'}>
      <BaseTooltip.Root
        open={isOpen}
        triggerId={triggerId}
        disabled={isDisabled}
        disableHoverablePopup={isNoninteractive}
        onOpenChange={handleChange}
      >
        <span hidden ref={anchorRef} />
        <BaseTooltip.Trigger
          {...triggerProps}
          ref={triggerRef}
          id={triggerId}
          aria-describedby={
            [triggerProps['aria-describedby'], !isDisabled && popupId].filter(Boolean).join(' ') || undefined
          }
          render={(primitiveProps) => renderSlotElement(child, primitiveProps)}
          delay={enterDelay}
          closeDelay={leaveDelay}
        />
        <BaseTooltip.Portal
          {...rootProps}
          container={host}
          render={slotRender(slots?.root ? createElement(slots.root) : undefined)}
        >
          <BaseTooltip.Positioner {...positionerProps}>
            <BaseTooltip.Popup
              {...popupProps}
              ref={popupRef}
              id={popupId}
              role="tooltip"
              aria-modal={undefined}
              data-md3-tooltip=""
              data-variant={variant}
              data-disable-interactive={isNoninteractive}
              render={slotRender(slots?.tooltip ? createElement(slots.tooltip) : undefined)}
            >
              {arrow && (
                <BaseTooltip.Arrow
                  {...arrowProps}
                  aria-hidden="true"
                  data-variant={variant}
                  render={slotRender(slots?.arrow ? createElement(slots.arrow) : undefined)}
                />
              )}
              {content}
            </BaseTooltip.Popup>
          </BaseTooltip.Positioner>
        </BaseTooltip.Portal>
      </BaseTooltip.Root>
    </DirectionProvider>
  );
}
