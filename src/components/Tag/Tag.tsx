import "./Tag.scss";
import React from "react";
import ButtonIcon from "../ButtonIcon/ButtonIcon";
import { TagProps } from "./Tag.types";
import { useTagDismiss } from "./hooks/useTagDismiss";

const ANIMATION_DURATION = 200;

/**
 * `Tag` is a compact label with an optional dismiss button.
 *
 * When `onClose` is provided, a close button is rendered. Clicking it
 * plays an exit animation and then fires `onClose`. Removing the tag is up to the
 * parent: if it stays in the list, it shows up again.
 *
 * @example
 * ```tsx
 * // Static tag (no close button)
 * <Tag content="Design" variant="primary" />
 *
 * // Dismissible tag
 * <Tag content="React" variant="secondary" onClose={() => removeTag("React")} />
 * ```
 */
function Tag({ content, variant, onClose, closeLabel }: TagProps) {
  const { isClosing, handleClose } = useTagDismiss({
    animationDuration: ANIMATION_DURATION,
    onClose,
  });

  return (
    <div
      className={["zz-tag-root", variant, isClosing && "tag-closing"]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="tag-content">{content}</span>
      {onClose && (
        <span className="tag-close">
          <ButtonIcon
            appearance="plain"
            size="sm"
            icon="close"
            type="button"
            aria-label={closeLabel ?? `Remover ${content}`}
            variant={variant === "secondary" ? "primary" : "on-color"}
            onClick={handleClose}
          />
        </span>
      )}
    </div>
  );
}

export default Tag;
