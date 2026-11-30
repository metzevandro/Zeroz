export type PaginationVariant = "noLabel" | "leftLabel" | "centerLabel";
export type PaginationArrow = "left" | "right";
export interface PaginationProps {
    /**
     * Layout variant for the pagination control.
     *
     * - `"noLabel"`     — arrows only, no label
     * - `"leftLabel"`   — label on the left, arrows on the right
     * - `"centerLabel"` — left arrow, label in the center, right arrow
     */
    variant: PaginationVariant;
    /**
     * Text label rendered next to the arrows (e.g. `"Page 1 of 10"`).
     * Not rendered when `variant` is `"noLabel"`.
     */
    label: string;
    /**
     * Disables the left (previous) arrow button.
     * @default false
     */
    disabledLeft?: boolean;
    /**
     * Disables the right (next) arrow button.
     * @default false
     */
    disabledRight?: boolean;
    /**
     * Callback fired when the left (previous) arrow is clicked.
     */
    onClickLeft?: () => void;
    /**
     * Callback fired when the right (next) arrow is clicked.
     */
    onClickRight?: () => void;
    /**
     * When `true`, replaces the label and both arrow buttons
     * with a skeleton placeholder.
     * @default false
     */
    skeleton?: boolean;
    /** Preferred alias of `skeleton`. Takes precedence when both are set. @default false */
    isSkeleton?: boolean;
    /** Accessible name of the `<nav>` landmark. @default "Paginação" */
    ariaLabel?: string;
    /** Accessible name of the previous button. @default "Página anterior" */
    previousLabel?: string;
    /** Accessible name of the next button. @default "Próxima página" */
    nextLabel?: string;
}
export interface PaginationArrowButtonProps {
    /** Direction of the arrow. */
    direction: PaginationArrow;
    /** Disables the button when `true`. */
    disabled?: boolean;
    /** Callback fired on click. */
    onClick?: () => void;
    /** Accessible name of the button. */
    label?: string;
    /**
     * When `true`, replaces the button with a skeleton placeholder
     * @default false
     */
    skeleton?: boolean;
}
