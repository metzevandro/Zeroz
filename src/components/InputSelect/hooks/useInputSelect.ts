import { useState, useEffect, useRef, useId, useCallback } from "react";

const TYPE_AHEAD_MS = 500;

interface UseInputSelectOptions {
  options: string[];
  value?: string;
  disabled?: boolean;
  onChange: (value: string) => void;
}

interface UseInputSelectReturn {
  uid: string;
  isOpen: boolean;
  activeIndex: number;
  selectedOption: string | undefined;
  dropdownRef: React.RefObject<HTMLDivElement>;
  triggerRef: React.RefObject<HTMLButtonElement>;
  panelRef: React.RefObject<HTMLUListElement>;
  open: () => void;
  close: () => void;
  selectOption: (option: string) => void;
  handleKeyDown: (e: React.KeyboardEvent) => void;
}

/**
 * Manages all state and interaction logic for `InputSelect`:
 * - Controlled value sync
 * - Open/close dropdown panel
 * - Click-outside detection
 * - Option selection
 * - Keyboard navigation (Enter/Space to open, Escape to close, arrows to navigate)
 */
export function useInputSelect({
  options,
  value,
  disabled,
  onChange,
}: UseInputSelectOptions): UseInputSelectReturn {
  const generatedId = useId();
  const uid = `input-select-${generatedId}`;

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wasOpen = useRef(false);
  const typed = useRef({ text: "", at: 0 });
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    value,
  );
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    setSelectedOption(value || undefined);
  }, [value]);

  const open = useCallback(() => {
    if (disabled) return;
    setActiveIndex(
      Math.max(0, selectedOption ? options.indexOf(selectedOption) : 0),
    );
    setIsOpen(true);
  }, [disabled, options, selectedOption]);

  const close = useCallback(() => setIsOpen(false), []);

  const selectOption = useCallback(
    (option: string) => {
      setSelectedOption(option);
      onChange(option);
      close();
      triggerRef.current?.focus();
    },
    [onChange, close],
  );

  useEffect(() => {
    if (!isOpen) return;

    const handler = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      const insideRoot = dropdownRef.current?.contains(target);
      const insidePanel = panelRef.current?.contains(target);

      if (!insideRoot && !insidePanel) close();
    };

    document.addEventListener("mousedown", handler);
    document.addEventListener("touchstart", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [isOpen, close]);

  useEffect(() => {
    const justOpened = isOpen && !wasOpen.current;
    wasOpen.current = isOpen;
    if (!isOpen || activeIndex < 0) return;
    const panel = panelRef.current;
    const option = panel?.children[activeIndex] as HTMLElement | undefined;
    if (!panel || !option) return;
    if (justOpened) {
      const first = panel.children[0] as HTMLElement;
      panel.scrollTop = option.offsetTop - first.offsetTop;
      return;
    }
    const bottom = option.offsetTop + option.offsetHeight;
    if (option.offsetTop < panel.scrollTop) panel.scrollTop = option.offsetTop;
    else if (bottom > panel.scrollTop + panel.clientHeight) {
      panel.scrollTop = bottom - panel.clientHeight;
    }
  }, [isOpen, activeIndex]);

  const typeAhead = (char: string) => {
    const now = Date.now();
    const isContinuing = now - typed.current.at < TYPE_AHEAD_MS;
    const text = (isContinuing ? typed.current.text : "") + char.toLowerCase();
    typed.current = { text, at: now };
    const match = options.findIndex((option) =>
      option.toLowerCase().startsWith(text),
    );
    if (match >= 0) setActiveIndex(match);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const { key } = e;
    const isTyping =
      key.length === 1 && key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey;

    if (!isOpen) {
      if (["Enter", " ", "ArrowDown", "ArrowUp", "Home", "End"].includes(key)) {
        e.preventDefault();
        open();
        if (key === "Home") setActiveIndex(0);
        if (key === "End") setActiveIndex(options.length - 1);
      } else if (isTyping) {
        open();
        typeAhead(key);
      }
      return;
    }

    const last = options.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: Math.min(activeIndex + 1, last),
      ArrowUp: Math.max(activeIndex - 1, 0),
      Home: 0,
      End: last,
    };

    if (key in moves) {
      e.preventDefault();
      setActiveIndex(moves[key]);
    } else if (key === "Enter" || key === " ") {
      e.preventDefault();
      const option = options[activeIndex];
      if (option !== undefined) selectOption(option);
      else close();
    } else if (key === "Escape") {
      e.stopPropagation();
      close();
    } else if (key === "Tab") {
      close();
    } else if (isTyping) {
      typeAhead(key);
    }
  };

  return {
    uid,
    isOpen,
    activeIndex,
    selectedOption,
    dropdownRef,
    triggerRef,
    panelRef,
    open,
    close,
    selectOption,
    handleKeyDown,
  };
}
