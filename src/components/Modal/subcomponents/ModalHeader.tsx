import React from "react";
import ButtonIcon from "../../ButtonIcon/ButtonIcon";

interface ModalHeaderProps {
  title: string;
  description: string;
  dismissible: boolean;
  onClose: () => void;
  titleId: string;
  descriptionId: string;
  closeLabel: string;
}

/**
 * Renders the modal header with title, description, and optional close button.
 */
export function ModalHeader({
  title,
  description,
  dismissible,
  onClose,
  titleId,
  descriptionId,
  closeLabel,
}: ModalHeaderProps) {
  return (
    <div className="modal-header">
      <div className="modal-title">
        <div id={titleId}>{title}</div>
        {dismissible && (
          <ButtonIcon
            variant="primary"
            size="md"
            icon="close"
            appearance="plain"
            onClick={onClose}
            type="button"
            aria-label={closeLabel}
          />
        )}
      </div>
      <div id={descriptionId} className="modal-description">
        {description}
      </div>
    </div>
  );
}
