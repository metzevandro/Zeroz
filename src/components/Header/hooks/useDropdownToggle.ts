import { useState, useRef, useEffect, useCallback } from "react";

interface UseDropdownToggleReturn {
  isOpen: boolean;
  dropdownRef: React.RefObject<HTMLDivElement>;
  toggle: () => void;
}

/**
 * Manages the open/close state of the HeaderProfile dropdown:
 * - Toggle on trigger click
 * - Click-outside detection to auto-close
 *
 * Height animation is now delegated to the `Dropdown` component
 * via the `visible` prop injected by `HeaderProfile`.
 */
export function useDropdownToggle(): UseDropdownToggleReturn {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    // Esc closes the menu and returns focus to the trigger (WCAG 2.1.1).
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen((open) => {
        if (open) {
          dropdownRef.current
            ?.querySelector<HTMLElement>("button.profile")
            ?.focus();
        }
        return false;
      });
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return { isOpen, dropdownRef, toggle };
}
