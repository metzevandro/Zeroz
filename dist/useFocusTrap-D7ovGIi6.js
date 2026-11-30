'use strict';

var React = require('react');

const FOCUSABLE = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled]):not([type='hidden'])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
].join(",");
let scrollLocks = 0;
let previousOverflow = "";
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
function useFocusTrap({ active, onEscape, lockScroll = true, }) {
    const containerRef = React.useRef(null);
    const onEscapeRef = React.useRef(onEscape);
    onEscapeRef.current = onEscape;
    React.useEffect(() => {
        if (!active)
            return;
        const container = containerRef.current;
        const opener = document.activeElement;
        const getFocusable = () => container
            ? Array.from(container.querySelectorAll(FOCUSABLE))
            : [];
        // Wait one frame so the overlay is visible (visibility transitions) before focusing.
        const frame = requestAnimationFrame(() => {
            // Respect an element the consumer already focused (e.g. `autoFocus` on the safe action).
            if (container?.contains(document.activeElement))
                return;
            const [first] = getFocusable();
            (first ?? container)?.focus({ preventScroll: true });
        });
        const handleKeyDown = (event) => {
            if (event.key === "Escape" && onEscapeRef.current) {
                event.stopPropagation();
                onEscapeRef.current();
                return;
            }
            if (event.key !== "Tab" || !container)
                return;
            const items = getFocusable();
            if (items.length === 0) {
                event.preventDefault();
                container.focus();
                return;
            }
            const first = items[0];
            const last = items[items.length - 1];
            const current = document.activeElement;
            if (event.shiftKey && (current === first || !container.contains(current))) {
                event.preventDefault();
                last.focus();
            }
            else if (!event.shiftKey && (current === last || !container.contains(current))) {
                event.preventDefault();
                first.focus();
            }
        };
        document.addEventListener("keydown", handleKeyDown);
        if (lockScroll) {
            if (scrollLocks === 0) {
                previousOverflow = document.body.style.overflow;
                document.body.style.overflow = "hidden";
            }
            scrollLocks += 1;
        }
        return () => {
            cancelAnimationFrame(frame);
            document.removeEventListener("keydown", handleKeyDown);
            if (lockScroll) {
                scrollLocks = Math.max(0, scrollLocks - 1);
                if (scrollLocks === 0)
                    document.body.style.overflow = previousOverflow;
            }
            if (opener && document.contains(opener))
                opener.focus({ preventScroll: true });
        };
    }, [active, lockScroll]);
    return containerRef;
}

exports.useFocusTrap = useFocusTrap;
