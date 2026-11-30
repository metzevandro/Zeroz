import "./Modal.scss";
import React, { useId } from "react";
import ReactDOM from "react-dom";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { ModalProps } from "./Modal.types";
import { ModalHeader } from "./subcomponents/ModalHeader";
import { getModalClass } from "./utils/modal.utils";

/**
 * `Modal` is a dialog overlay with a header, optional body content,
 * and an optional footer.
 *
 * Rendered via `ReactDOM.createPortal` into `document.body` so that
 * `position: fixed` is relative to the viewport — not a parent element.
 * This ensures the modal works correctly inside Storybook's Docs iframe
 * and in any app context regardless of CSS stacking contexts.
 *
 * When `dismissible` is `true`, a close button appears in the header,
 * clicking the backdrop overlay or pressing `Esc` also fires `hideModal`.
 *
 * Accessibility: exposes `role="dialog"` + `aria-modal`, labelled by the title and
 * described by the description. While open, focus moves into the dialog, stays trapped
 * inside it, background scroll is locked and focus returns to the opener on close.
 *
 * Compose with `<ContentModal>` and `<FooterModal>` for consistent
 * internal layout.
 *
 * @example
 * ```tsx
 * <Modal
 *   isOpen={isOpen}
 *   hideModal={() => setIsOpen(false)}
 *   title="Confirm deletion"
 *   description="This action cannot be undone."
 *   dismissible
 *   content={
 *     <ContentModal>
 *       <p>Are you sure you want to delete this item?</p>
 *     </ContentModal>
 *   }
 *   footer={
 *     <FooterModal>
 *       <Button variant="secondary" onClick={() => setIsOpen(false)}>Cancel</Button>
 *       <Button variant="primary" onClick={handleDelete}>Delete</Button>
 *     </FooterModal>
 *   }
 * />
 * ```
 */
const Modal: React.FC<ModalProps> = ({
  title,
  description,
  content,
  footer,
  hideModal,
  isOpen,
  dismissible = false,
  closeLabel = "Fechar",
}) => {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descriptionId = `${uid}-description`;
  const dialogRef = useFocusTrap<HTMLDivElement>({
    active: isOpen,
    onEscape: dismissible ? hideModal : undefined,
  });

  const node = (
    <>
      <div
        ref={dialogRef}
        className={getModalClass("modal-root", isOpen)}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
      >
        <ModalHeader
          title={title}
          description={description}
          dismissible={dismissible}
          onClose={hideModal}
          titleId={titleId}
          descriptionId={descriptionId}
          closeLabel={closeLabel}
        />
        {content}
        {footer}
      </div>

      <div
        className={getModalClass("modal-ghost", isOpen)}
        aria-hidden="true"
        onClick={dismissible ? hideModal : undefined}
      />
    </>
  );

  return ReactDOM.createPortal(node, document.body);
};

export default Modal;
