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
export declare function ModalHeader({ title, description, dismissible, onClose, titleId, descriptionId, closeLabel, }: ModalHeaderProps): import("react/jsx-runtime").JSX.Element;
export {};
