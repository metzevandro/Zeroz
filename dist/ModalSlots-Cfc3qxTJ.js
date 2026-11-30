'use strict';

var jsxRuntime = require('react/jsx-runtime');
var React = require('react');
var ReactDOM = require('react-dom');
var useFocusTrap = require('./useFocusTrap-D7ovGIi6.js');
var ButtonIcon = require('./ButtonIcon-CyPj3C8m.js');

/**
 * Renders the modal header with title, description, and optional close button.
 */
function ModalHeader({ title, description, dismissible, onClose, titleId, descriptionId, closeLabel, }) {
    return (jsxRuntime.jsxs("div", { className: "modal-header", children: [jsxRuntime.jsxs("div", { className: "modal-title", children: [jsxRuntime.jsx("div", { id: titleId, children: title }), dismissible && (jsxRuntime.jsx(ButtonIcon.ButtonIcon, { variant: "primary", size: "md", icon: "close", appearance: "plain", onClick: onClose, type: "button", "aria-label": closeLabel }))] }), jsxRuntime.jsx("div", { id: descriptionId, className: "modal-description", children: description })] }));
}

/**
 * Returns the CSS class string for a modal element based on its open state.
 */
function getModalClass(base, isOpen) {
    return isOpen ? `${base} visible` : base;
}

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
const Modal = ({ title, description, content, footer, hideModal, isOpen, dismissible = false, closeLabel = "Fechar", }) => {
    const uid = React.useId();
    const titleId = `${uid}-title`;
    const descriptionId = `${uid}-description`;
    const dialogRef = useFocusTrap.useFocusTrap({
        active: isOpen,
        onEscape: dismissible ? hideModal : undefined,
    });
    const node = (jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [jsxRuntime.jsxs("div", { ref: dialogRef, className: getModalClass("modal-root", isOpen), role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, "aria-describedby": descriptionId, tabIndex: -1, children: [jsxRuntime.jsx(ModalHeader, { title: title, description: description, dismissible: dismissible, onClose: hideModal, titleId: titleId, descriptionId: descriptionId, closeLabel: closeLabel }), content, footer] }), jsxRuntime.jsx("div", { className: getModalClass("modal-ghost", isOpen), "aria-hidden": "true", onClick: dismissible ? hideModal : undefined })] }));
    return ReactDOM.createPortal(node, document.body);
};

/**
 * Wraps modal body content with consistent padding and layout.
 * Use as the direct child of `<Modal content={...}>` for structured content.
 *
 * @example
 * ```tsx
 * <Modal
 *   content={
 *     <ContentModal>
 *       <p>Are you sure you want to delete this item?</p>
 *     </ContentModal>
 *   }
 * />
 * ```
 */
const ContentModal = ({ children }) => (jsxRuntime.jsx("div", { className: "modal-content", children: children }));
/**
 * Wraps modal footer content with consistent layout.
 * Typically contains action buttons (confirm / cancel).
 *
 * @example
 * ```tsx
 * <Modal
 *   footer={
 *     <FooterModal>
 *       <Button variant="secondary" onClick={hideModal}>Cancel</Button>
 *       <Button variant="primary" onClick={handleConfirm}>Confirm</Button>
 *     </FooterModal>
 *   }
 * />
 * ```
 */
const FooterModal = ({ children }) => (jsxRuntime.jsx("div", { className: "modal-footer", children: children }));

exports.ContentModal = ContentModal;
exports.FooterModal = FooterModal;
exports.Modal = Modal;
