import "./Notification.scss";
import React, { useEffect, useRef, useState } from "react";
import ButtonIcon from "../ButtonIcon/ButtonIcon";
import Icon from "../Icon/Icon";
import Button from "../Button/Button";
import { NotificationProps } from "./Notification.types";
import { getNotificationClass } from "./utils/notification.utils";

const AUTO_DISMISS_MS = 5000;

/**
 * `Notification` displays a contextual message with an optional action button
 * and a dismissible close button.
 *
 * It supports two display modes (`"float"` for toast-style overlays and
 * `"inline"` for in-flow banners) and six semantic variants.
 *
 * The component renders nothing when `isOpen` is `false`.
 *
 * @example
 * ```tsx
 * // Inline success notification
 * <Notification
 *   isOpen={saved}
 *   type="inline"
 *   variant="success"
 *   icon="check_circle"
 *   title="Changes saved"
 *   description="Your profile has been updated."
 *   dismissible
 *   onClose={() => setSaved(false)}
 * />
 *
 * // Float warning with action
 * <Notification
 *   isOpen={showWarning}
 *   type="float"
 *   variant="warning"
 *   icon="warning"
 *   title="Session expiring"
 *   withAction
 *   buttonLabel="Stay signed in"
 *   onClickButton={renewSession}
 *   dismissible
 *   onClose={dismissWarning}
 * />
 * ```
 */
const Notification: React.FC<NotificationProps> = ({
  icon,
  title,
  description,
  variant,
  type,
  isOpen = false,
  isExiting = false,
  dismissible = false,
  withAction = false,
  disableButton = false,
  buttonLabel,
  onClickButton,
  onClose,
  closeLabel = "Fechar notificação",
}) => {
  const [autoDismissed, setAutoDismissed] = useState(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const autoDismisses =
    type === "float" && isOpen && !isExiting && !dismissible;

  useEffect(() => {
    if (!autoDismisses) return;
    setAutoDismissed(false);
    const timer = setTimeout(() => {
      setAutoDismissed(true);
      onCloseRef.current?.();
    }, AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
  }, [autoDismisses]);

  if (type === "inline" && !isOpen) return null;

  if (type === "float" && (autoDismissed || (!isOpen && !isExiting))) {
    return (
      <div aria-hidden className="zz-notification float notification-hidden" />
    );
  }

  const hasContent = withAction || Boolean(description);

  return (
    <div
      className={getNotificationClass(variant, type, dismissible, isExiting)}
      // `warning` and `danger` are urgent (assertive); other variants are announced politely (WCAG 4.1.3).
      role={variant === "warning" || variant === "danger" ? "alert" : "status"}
    >
      <div className={`notification-title ${variant}`}>
        <Icon icon={icon} size="md" />
        <div className="title">{title}</div>
        {dismissible && (
          <ButtonIcon
            variant="on-color"
            size="sm"
            icon="close"
            appearance="plain"
            onClick={onClose}
            type="button"
            aria-label={closeLabel}
          />
        )}
      </div>

      {hasContent && (
        <div className="notification-content">
          {description && <div className="description">{description}</div>}
          {withAction && (
            <div className="notification-with-action">
              <Button
                size="md"
                type="button"
                variant={variant === "info" ? "secondary" : variant}
                disabled={disableButton}
                onClick={onClickButton}
              >
                {buttonLabel}
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Notification;
