export type NotificationVariant =
  | "primary"
  | "secondary"
  | "warning"
  | "success"
  | "danger"
  | "info";
export type NotificationType = "float" | "inline";

export interface NotificationProps {
  icon?: string;
  title: string;
  description?: string;
  variant: NotificationVariant;
  type: NotificationType;
  /** @default false */
  isOpen?: boolean;
  /**
   * When `true`, plays the exit animation (slide up + fade).
   * Managed internally by `NotificationContainer` — do not set manually.
   * @default false
   */
  isExiting?: boolean;
  /** @default false */
  dismissible?: boolean;
  /** @default false */
  withAction?: boolean;
  /** @default false */
  disableButton?: boolean;
  buttonLabel?: string;
  onClickButton?: () => void;
  /**
   * Called when the notification closes: by the close button or, for a `float` notification
   * that is not `dismissible`, when it hides itself after 5 seconds.
   */
  onClose?: () => void;
  /**
   * Accessible label of the close button (only rendered when `dismissible`).
   * @default "Fechar notificação"
   */
  closeLabel?: string;
}

export interface NotificationEntry extends Omit<
  NotificationProps,
  "type" | "isOpen" | "isExiting"
> {
  /** Unique stable key for this notification. */
  id: string;
}

export interface NotificationContainerProps {
  /**
   * List of float notifications to display.
   * Add entries to show notifications, remove entries to destroy them.
   */
  notifications: NotificationEntry[];
}
