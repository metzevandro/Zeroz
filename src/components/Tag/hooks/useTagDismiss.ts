import { useState, useCallback, useEffect, useRef } from "react";

interface UseTagDismissOptions {
  animationDuration?: number;
  onClose?: () => void;
}

interface UseTagDismissReturn {
  isClosing: boolean;
  handleClose: () => void;
}

/**
 * Manages the tag dismiss lifecycle:
 * 1. `handleClose` is called → `isClosing` becomes `true` (CSS animation starts)
 * 2. After `animationDuration` ms → `onClose` is fired and the parent removes the tag
 * 3. If the parent keeps it, the tag shows up again
 */
export function useTagDismiss({
  animationDuration = 200,
  onClose,
}: UseTagDismissOptions): UseTagDismissReturn {
  const [isClosing, setIsClosing] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      onClose?.();
      setIsClosing(false);
    }, animationDuration);
  }, [animationDuration, onClose]);

  return { isClosing, handleClose };
}
