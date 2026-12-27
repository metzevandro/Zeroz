import "./Tooltip.scss";
import React, { useId } from "react";
import { TooltipProps } from "./Tooltip.types";
import { useTooltip } from "./hooks/useTooltip";

/**
 * `Tooltip` displays a contextual text bubble when the user hovers over or
 * focuses its child element (and can be dismissed with `Esc`). The bubble appears in the specified `direction` and
 * includes a CSS-drawn arrow pointing back toward the trigger.
 *
 * Accessibility: the bubble is exposed as `role="tooltip"` and linked to the trigger
 * with `aria-describedby` (added to the child when it is a React element). Use it only
 * for **supplementary** text; never put essential information or actions inside it.
 *
 * @example
 * ```tsx
 * <Tooltip text="Copy to clipboard" direction="top">
 *   <ButtonIcon icon="content_copy" aria-label="Copy to clipboard" />
 * </Tooltip>
 *
 * <Tooltip text="More options" direction="right">
 *   <ButtonIcon icon="more_vert" aria-label="More options" />
 * </Tooltip>
 * ```
 */
const Tooltip: React.FC<TooltipProps> = ({ text, children, direction }) => {
  const tooltipId = useId();
  const {
    isVisible,
    handleMouseEnter,
    handleMouseLeave,
    handleFocus,
    handleBlur,
    handleKeyDown,
  } = useTooltip();

  // Link the trigger to the bubble so screen readers announce the text as its description.
  const trigger = React.isValidElement<{ "aria-describedby"?: string }>(
    children,
  )
    ? React.cloneElement(children, {
        "aria-describedby": [children.props["aria-describedby"], tooltipId]
          .filter(Boolean)
          .join(" "),
      })
    : children;

  return (
    <div
      className={`zz-tooltip-root ${direction}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      {trigger}
      <div
        id={tooltipId}
        role="tooltip"
        className={`zz-tooltip-container ${isVisible ? "visible" : ""}`}
      >
        <p>{text}</p>
      </div>
    </div>
  );
};

export default Tooltip;
