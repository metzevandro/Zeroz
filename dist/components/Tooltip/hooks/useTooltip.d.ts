interface UseTooltipReturn {
    isVisible: boolean;
    handleMouseEnter: () => void;
    handleMouseLeave: () => void;
    handleFocus: () => void;
    handleBlur: () => void;
    handleKeyDown: (event: React.KeyboardEvent) => void;
}
/**
 * Manages tooltip visibility. It opens on pointer hover **and** keyboard focus
 * and can be dismissed with `Esc` without moving focus (WCAG 1.4.13).
 */
export declare function useTooltip(): UseTooltipReturn;
export {};
