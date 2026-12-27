import { useLayoutEffect, useRef, useState } from "react";
import { LinkProps } from "./Link.types";
import { Skeleton } from "../Skeleton";
import "./Link.scss";

const Link: React.FC<LinkProps> = ({
  content,
  disabled,
  children,
  skeleton: skeletonLegacy,
  isSkeleton,
  className,
  style,
  onClick,
  rel,
  target,
  ...rest
}) => {
  const skeleton = isSkeleton ?? skeletonLegacy;
  const linkRef = useRef<HTMLAnchorElement>(null);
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
  const safeRel =
    target === "_blank"
      ? Array.from(
          new Set(`${rel ?? ""} noopener noreferrer`.trim().split(/\s+/)),
        ).join(" ")
      : rel;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <>
      <a
        ref={linkRef}
        className={["zz-link", disabled && "disabled", className]
          .filter(Boolean)
          .join(" ")}
        style={{
          position: skeleton ? "fixed" : "static",
          visibility: skeleton ? "hidden" : "visible",
          left: skeleton ? "-9999px" : "auto",
          ...(style || {}),
        }}
        {...rest}
        target={target}
        rel={safeRel}
        onClick={handleClick}
        // Native <a> has no `disabled`: expose the state and remove it from tab order.
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : rest.tabIndex}
        aria-hidden={skeleton || undefined}
      >
        {children}
      </a>
      {skeleton && (
        <Skeleton
          width={`${dimensions.width}px`}
          height={`${dimensions.height}px`}
        />
      )}
    </>
  );
};

export default Link;
