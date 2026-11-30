'use strict';

var jsxRuntime = require('react/jsx-runtime');
var React = require('react');
var Skeleton = require('./Skeleton-B2099eCz.js');

const Link = ({ content, disabled, children, skeleton: skeletonLegacy, isSkeleton, style, onClick, rel, target, ...rest }) => {
    const skeleton = isSkeleton ?? skeletonLegacy;
    const linkRef = React.useRef(null);
    const [dimensions, setDimensions] = React.useState({ width: 0, height: 0 });
    React.useLayoutEffect(() => {
        if (linkRef.current) {
            const { offsetWidth, offsetHeight } = linkRef.current;
            setDimensions({
                width: offsetWidth,
                height: offsetHeight,
            });
        }
    }, [children, disabled, skeleton]);
    // Links opened in a new context must not expose `window.opener`.
    const safeRel = target === "_blank"
        ? Array.from(new Set(`${rel ?? ""} noopener noreferrer`.trim().split(/\s+/))).join(" ")
        : rel;
    const handleClick = (event) => {
        if (disabled) {
            event.preventDefault();
            return;
        }
        onClick?.(event);
    };
    return (jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [jsxRuntime.jsx("a", { ref: linkRef, className: `link ${disabled ? "disabled" : ""}`, style: {
                    position: skeleton ? "fixed" : "static",
                    visibility: skeleton ? "hidden" : "visible",
                    left: skeleton ? "-9999px" : "auto",
                    ...(style || {}),
                }, ...rest, target: target, rel: safeRel, onClick: handleClick, "aria-disabled": disabled || undefined, tabIndex: disabled ? -1 : rest.tabIndex, "aria-hidden": skeleton || undefined, children: children }), skeleton && (jsxRuntime.jsx(Skeleton.Skeleton, { width: `${dimensions.width}px`, height: `${dimensions.height}px` }))] }));
};

exports.Link = Link;
