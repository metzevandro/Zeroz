import "./Tooltip.scss";
import React from "react";
import { TooltipProps } from "./Tooltip.types";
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
declare const Tooltip: React.FC<TooltipProps>;
export default Tooltip;
