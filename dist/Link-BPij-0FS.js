import { jsxs, Fragment, jsx } from 'react/jsx-runtime';
import { useRef, useState, useLayoutEffect } from 'react';
import { S as Skeleton } from './Skeleton-C_0g1VO9.js';

const Link = ({ content, disabled, children, skeleton: skeletonLegacy, isSkeleton, style, onClick, rel, target, ...rest }) => {
    const skeleton = isSkeleton ?? skeletonLegacy;
    const linkRef = useRef(null);
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
    useLayoutEffect(() => {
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
    return (jsxs(Fragment, { children: [jsx("a", { ref: linkRef, className: `link ${disabled ? "disabled" : ""}`, style: {
                    position: skeleton ? "fixed" : "static",
                    visibility: skeleton ? "hidden" : "visible",
                    left: skeleton ? "-9999px" : "auto",
                    ...(style || {}),
                }, ...rest, target: target, rel: safeRel, onClick: handleClick, "aria-disabled": disabled || undefined, tabIndex: disabled ? -1 : rest.tabIndex, "aria-hidden": skeleton || undefined, children: children }), skeleton && (jsx(Skeleton, { width: `${dimensions.width}px`, height: `${dimensions.height}px` }))] }));
};

export { Link as L };
