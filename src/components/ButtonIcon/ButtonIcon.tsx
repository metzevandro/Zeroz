import React, { forwardRef, useEffect, useImperativeHandle } from "react";
import Icon from "../Icon/Icon";
import Skeleton from "../Skeleton/Skeleton";
import { useButtonDimensions } from "./hooks/useButtonDimensions";
import type { ButtonIconProps } from "./ButtonIcon.types";
import "./ButtonIcon.scss";

/**
 * ## ButtonIcon
 *
 * An icon-only button with semantic color variants and two visual styles.
 * Supports a skeleton loading state that matches the button's exact dimensions.
 *
 * ### Appearance × Variant
 * `appearance` controls the visual weight; `variant` controls the color intent.
 * The `on-color` variant is designed for use on colored or dark backgrounds
 * and only has meaningful effect with `appearance="plain"`.
 *
 * ### Skeleton behavior
 * When `skeleton` is `true`, the button is visually hidden but remains mounted
 * so its dimensions can always be measured. This guarantees the skeleton
 * placeholder matches the button's exact size with no layout shift.
 *
 * ### Recommended use cases
 * - Toolbar actions (edit, delete, copy, share)
 * - Inline row actions in tables or lists
 * - Close/dismiss controls in modals, drawers, toasts
 * - Floating action-style controls on colored surfaces
 *
 * ### Best practices
 * - Always provide an `aria-label` — icon-only buttons have no visible text
 * - Use `appearance="plain"` for low-emphasis or repeated actions (e.g. table rows)
 * - Use `appearance="default"` for primary or prominent single actions
 * - Reserve `variant="danger"` for destructive actions (delete, remove)
 * - Pair `variant="on-color"` with colored backgrounds only
 *
 * @example
 * // Primary action
 * <ButtonIcon appearance="default" variant="primary" size="md" icon="add" aria-label="Add item" />
 *
 * // Plain close button
 * <ButtonIcon appearance="plain" variant="primary" size="sm" icon="close" aria-label="Close" />
 *
 * // Skeleton loading state
 * <ButtonIcon appearance="default" variant="secondary" size="md" icon="edit" skeleton aria-label="Edit" />
 */

const ButtonIcon = forwardRef<HTMLButtonElement, ButtonIconProps>(
  (
    {
      type = "button",
      size,
      appearance,
      icon,
      variant,
      disabled,
      skeleton: skeletonLegacy,
      isSkeleton,
      className,
      style,
      ...rest
    },
    forwardedRef,
  ) => {
    const skeleton = isSkeleton ?? skeletonLegacy;
    const [buttonRef, dimensions] = useButtonDimensions();
    useImperativeHandle(forwardedRef, () => buttonRef.current!, [buttonRef]);

    // An icon-only button has no visible text: it MUST have an accessible name (WCAG 4.1.2).
    const hasAccessibleName = Boolean(
      rest["aria-label"] || rest["aria-labelledby"] || rest.title,
    );
    useEffect(() => {
      if (
        process.env.NODE_ENV !== "production" &&
        !skeleton &&
        !hasAccessibleName
      ) {
        console.warn(
          `[ButtonIcon] The "${icon}" button has no accessible name. Add \`aria-label\`.`,
        );
      }
    }, [skeleton, hasAccessibleName, icon]);

    return (
      <>
        {skeleton && dimensions && (
          <Skeleton
            height={`${dimensions.height}px`}
            width={`${dimensions.width}px`}
          />
        )}
        <button
          {...rest}
          type={type}
          ref={buttonRef}
          disabled={disabled}
          style={
            skeleton
              ? { ...style, visibility: "hidden", position: "absolute" }
              : style
          }
          className={["zz-button-icon", variant, size, appearance, className]
            .filter(Boolean)
            .join(" ")}
        >
          <Icon icon={icon} size={appearance === "default" ? "md" : size} />
        </button>
      </>
    );
  },
);

ButtonIcon.displayName = "ButtonIcon";

export default ButtonIcon;
