'use strict';

var jsxRuntime = require('react/jsx-runtime');
var Icon = require('./Icon-BuZbM9KD.js');
var Skeleton = require('./Skeleton-B2099eCz.js');
var React = require('react');

/** Maps an arrow direction to its Material Symbol icon name. */
const ARROW_ICON = {
    left: "arrow_back",
    right: "arrow_forward",
};

/**
 * Renders a single directional arrow button for the `Pagination` component.
 */
function PaginationArrowButton({ direction, disabled, onClick, skeleton, label, }) {
    const icon = ARROW_ICON[direction];
    if (skeleton) {
        return jsxRuntime.jsx(Skeleton.Skeleton, { width: "33px", height: "33px" });
    }
    return (jsxRuntime.jsx("button", { type: "button", className: icon, disabled: disabled, onClick: onClick, "aria-label": label ?? (direction === "left" ? "Página anterior" : "Próxima página"), children: jsxRuntime.jsx(Icon.Icon, { icon: icon, size: "sm" }) }));
}

/**
 * Renders the pagination label or a skeleton placeholder during loading.
 */
function PaginationLabel({ label, skeleton }) {
    const [size, setSize] = React.useState({ width: 0, height: 0 });
    const boxRef = React.useRef(null);
    React.useLayoutEffect(() => {
        if (boxRef.current) {
            const rect = boxRef.current.getBoundingClientRect();
            setSize({
                width: rect.width,
                height: rect.height,
            });
        }
    }, [label]);
    return (jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [jsxRuntime.jsx("p", { ref: boxRef, style: {
                    position: "absolute",
                    visibility: "hidden",
                    pointerEvents: "none",
                }, children: label }), skeleton ? (jsxRuntime.jsx(Skeleton.Skeleton, { width: `${size.width}px`, height: `${size.height}px` })) : (jsxRuntime.jsx("p", { children: label }))] }));
}

/**
 * `Pagination` is a navigation control for moving between pages.
 *
 * Three layout variants are available:
 * - `"noLabel"`     — arrows only
 * - `"leftLabel"`   — label on the left, arrows grouped on the right
 * - `"centerLabel"` — left arrow, label in the center, right arrow
 *
 * When `skeleton` is `true`, both arrows are disabled and the label
 * is replaced with a loading placeholder.
 *
 * @example
 * ```tsx
 * <Pagination
 *   variant="centerLabel"
 *   label="Page 3 of 10"
 *   disabledLeft={page === 1}
 *   disabledRight={page === totalPages}
 *   onClickLeft={() => setPage(p => p - 1)}
 *   onClickRight={() => setPage(p => p + 1)}
 * />
 * ```
 */
const Pagination = ({ variant, label, disabledLeft = false, disabledRight = false, onClickLeft, onClickRight, skeleton: skeletonLegacy = false, isSkeleton, ariaLabel = "Paginação", previousLabel, nextLabel, }) => {
    const skeleton = isSkeleton ?? skeletonLegacy;
    const leftButton = (jsxRuntime.jsx(PaginationArrowButton, { direction: "left", disabled: disabledLeft, onClick: onClickLeft, label: previousLabel, skeleton: skeleton }));
    const rightButton = (jsxRuntime.jsx(PaginationArrowButton, { direction: "right", disabled: disabledRight, onClick: onClickRight, label: nextLabel, skeleton: skeleton }));
    const labelNode = jsxRuntime.jsx(PaginationLabel, { label: label, skeleton: skeleton });
    return (jsxRuntime.jsxs("nav", { className: "Pagination", "aria-label": ariaLabel, children: [variant === "noLabel" && (jsxRuntime.jsxs("div", { className: "noLabel", children: [leftButton, rightButton] })), variant === "leftLabel" && (jsxRuntime.jsxs("div", { className: "leftLabel", children: [labelNode, jsxRuntime.jsxs("div", { style: { display: "flex" }, children: [leftButton, rightButton] })] })), variant === "centerLabel" && (jsxRuntime.jsxs("div", { className: "centerLabel", children: [leftButton, labelNode, rightButton] }))] }));
};

exports.Pagination = Pagination;
