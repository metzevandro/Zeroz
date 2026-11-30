import { useState, useCallback } from "react";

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
export function useTooltip(): UseTooltipReturn {
  const [isVisible, setIsVisible] = useState(false);

  const show = useCallback(() => setIsVisible(true), []);
  const hide = useCallback(() => setIsVisible(false), []);

  const handleKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key === "Escape") setIsVisible(false);
  }, []);

  return {
    isVisible,
    handleMouseEnter: show,
    handleMouseLeave: hide,
    handleFocus: show,
    handleBlur: hide,
    handleKeyDown,
  };
}
