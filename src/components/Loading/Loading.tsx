import "./Loading.scss";
import React from "react";
import Icon from "../Icon/Icon";
import { LoadingProps } from "./Loading.types";
import { DEFAULT_LABEL, LOADING_CONFIG } from "./utils/loading.utils";

/**
 * `Loading` renders a status indicator with an optional message.
 *
 * Four variants are available:
 * - `"default"` — animated spinner (sm) with optional message
 * - `"large"`   — animated spinner (lg), no message
 * - `"success"` — checkmark icon with optional message
 * - `"warning"` — warning icon with optional message
 *
 * @example
 * ```tsx
 * <Loading variant="default" message="Saving changes..." />
 * <Loading variant="large" />
 * <Loading variant="success" message="Saved successfully!" />
 * <Loading variant="warning" message="Something went wrong." />
 * ```
 */
const Loading: React.FC<LoadingProps> = ({
  variant,
  message,
  label,
  decorative = false,
}) => {
  const { spanClass, icon, size, hasMessage } = LOADING_CONFIG[variant];

  // Announces state changes politely (WCAG 4.1.3). When used inside another control
  // (e.g. the spinner of a loading Button) it is purely decorative.
  const a11yProps = decorative
    ? ({ "aria-hidden": true } as const)
    : ({
        role: "status",
        "aria-label": message ? undefined : (label ?? DEFAULT_LABEL[variant]),
      } as const);

  const indicator = (
    <span className={spanClass} {...(hasMessage ? {} : a11yProps)}>
      <Icon icon={icon} size={size} />
    </span>
  );

  if (!hasMessage) return indicator;

  return (
    <div className="zz-loading-with-message" {...a11yProps}>
      {indicator}
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
};

export default Loading;
