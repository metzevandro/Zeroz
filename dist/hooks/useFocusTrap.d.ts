interface UseFocusTrapOptions {
    /** Whether the overlay is currently open. The trap is only active while `true`. */
    active: boolean;
    /** Called when the user presses `Esc`. Omit to ignore the key. */
    onEscape?: () => void;
    /** Locks background scrolling while active. @default true */
    lockScroll?: boolean;
}
/**
 * Accessibility behaviour shared by modal overlays (`Modal`, `Aside`):
 *
 * - moves focus into the container when it opens;
 * - keeps `Tab` / `Shift+Tab` cycling inside it (WCAG 2.1.2 / 2.4.3);
 * - closes on `Esc` (WCAG 2.1.1);
 * - returns focus to the element that opened it;
 * - locks background scroll (reference-counted, so stacked overlays are safe).
 *
 * @example
 * ```tsx
 * const ref = useFocusTrap<HTMLDivElement>({ active: isOpen, onEscape: close });
 * return <div ref={ref} role="dialog" aria-modal="true" tabIndex={-1} />;
 * ```
 */
export declare function useFocusTrap<T extends HTMLElement>({ active, onEscape, lockScroll, }: UseFocusTrapOptions): import("react").RefObject<T>;
export {};
