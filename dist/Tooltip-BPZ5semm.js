'use strict';

var jsxRuntime = require('react/jsx-runtime');
var React = require('react');

/**
 * Manages tooltip visibility. It opens on pointer hover **and** keyboard focus
 * and can be dismissed with `Esc` without moving focus (WCAG 1.4.13).
 */
function useTooltip() {
    const [isVisible, setIsVisible] = React.useState(false);
    const show = React.useCallback(() => setIsVisible(true), []);
    const hide = React.useCallback(() => setIsVisible(false), []);
    const handleKeyDown = React.useCallback((event) => {
        if (event.key === "Escape")
            setIsVisible(false);
    }, []);
    return {
        isVisible,
        handleMouseEnter: show,
        handleMouseLeave: hide,
        handleFocus: show,
        handleBlur: hide,
        handleKeyDown,
    };
}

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
const Tooltip = ({ text, children, direction }) => {
    const tooltipId = React.useId();
    const { isVisible, handleMouseEnter, handleMouseLeave, handleFocus, handleBlur, handleKeyDown, } = useTooltip();
    // Link the trigger to the bubble so screen readers announce the text as its description.
    const trigger = React.isValidElement(children)
        ? React.cloneElement(children, {
            "aria-describedby": [children.props["aria-describedby"], tooltipId]
                .filter(Boolean)
                .join(" "),
        })
        : children;
    return (jsxRuntime.jsxs("div", { className: `tooltip-root ${direction}`, onMouseEnter: handleMouseEnter, onMouseLeave: handleMouseLeave, onFocus: handleFocus, onBlur: handleBlur, onKeyDown: handleKeyDown, children: [trigger, jsxRuntime.jsx("div", { id: tooltipId, role: "tooltip", className: `tooltip-container ${isVisible ? "visible" : ""}`, children: jsxRuntime.jsx("p", { children: text }) })] }));
};

exports.Tooltip = Tooltip;
