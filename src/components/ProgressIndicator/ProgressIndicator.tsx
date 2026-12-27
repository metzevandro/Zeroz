import "./ProgressIndicator.scss";
import React from "react";
import Icon from "../Icon/Icon";
import { ProgressIndicatorProps } from "./ProgressIndicator.types";
import {
  STATE_ICON,
  STATE_LABEL,
  getWidthStyle,
} from "./utils/progressIndicator.utils";

/**
 * `ProgressIndicator` renders a single step in a multi-step flow.
 *
 * Each step has a state-driven icon, a label, and an optional description.
 * Steps can be arranged horizontally (`"row"`) or vertically (`"column"`),
 * and can expand to fill available width via `widthFull` for even distribution.
 *
 * @example
 * ```tsx
 * // Horizontal stepper
 * <div style={{ display: "flex" }}>
 *   <ProgressIndicator step="Details"  state="completed" direction="row" widthFull onClick={goTo(0)} />
 *   <ProgressIndicator step="Payment"  state="current"   direction="row" widthFull onClick={goTo(1)} />
 *   <ProgressIndicator step="Confirm"  state="default"   direction="row" widthFull />
 * </div>
 * ```
 */
const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  step,
  description,
  state,
  direction,
  onClick,
  widthFull = false,
}) => {
  const icon = STATE_ICON[state];
  const interactive = Boolean(onClick);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      className={`zz-progress-indicator ${direction} ${state}`}
      onClick={onClick}
      style={getWidthStyle(widthFull)}
      role={interactive ? "button" : undefined}
      tabIndex={interactive ? (state === "disable" ? -1 : 0) : undefined}
      onKeyDown={interactive ? handleKeyDown : undefined}
      aria-current={state === "current" ? "step" : undefined}
      aria-disabled={state === "disable" ? true : undefined}
    >
      <div className={`header ${state}`}>
        <div>
          <Icon
            icon={icon}
            size="sm"
            title={STATE_LABEL[state]}
            fill={!["circle", "block", "error"].includes(icon)}
          />
        </div>
        <p className="step">{step}</p>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
};

export default ProgressIndicator;
