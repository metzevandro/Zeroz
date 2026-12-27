import React, { forwardRef, useLayoutEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useIsClient } from "../../../hooks/useIsClient";

const BOTTOM_SHEET = "(max-width: 490px)";

const GAP = 4;
const MAX_HEIGHT = 240;

interface SelectDropdownProps {
  id: string;
  labelId?: string;
  activeIndex: number;
  options: string[];
  selected: string | undefined;
  onSelect: (option: string) => void;
  isOpen: boolean;
  triggerRef: React.RefObject<HTMLElement>;
}

/**
 * The custom dropdown option list — rendered as an absolutely-positioned panel.
 * Each option is a `<button>` for full keyboard and pointer accessibility.
 */
export const SelectDropdown = forwardRef<HTMLUListElement, SelectDropdownProps>(
  function SelectDropdown(
    {
      id,
      labelId,
      activeIndex,
      options,
      selected,
      onSelect,
      isOpen,
      triggerRef,
    },
    ref,
  ) {
    const isClient = useIsClient();
    const [style, setStyle] = useState<React.CSSProperties>({});

    useLayoutEffect(() => {
      if (!isOpen || !triggerRef.current) return;

      const update = () => {
        const trigger = triggerRef.current;
        if (!trigger) return;
        if (window.matchMedia?.(BOTTOM_SHEET).matches) {
          setStyle({});
          return;
        }
        const rect = trigger.getBoundingClientRect();
        const panel = document.getElementById(id);
        const height = Math.min(panel?.scrollHeight ?? 0, MAX_HEIGHT);
        const opensUp =
          rect.bottom + GAP + height > window.innerHeight &&
          rect.top - GAP - height > 0;
        setStyle({
          ...(opensUp
            ? { top: "auto", bottom: window.innerHeight - rect.top + GAP }
            : { top: rect.bottom + GAP, bottom: "auto" }),
          left: rect.left,
          width: rect.width,
        });
      };

      update();
      window.addEventListener("resize", update);
      window.addEventListener("scroll", update, true);
      return () => {
        window.removeEventListener("resize", update);
        window.removeEventListener("scroll", update, true);
      };
    }, [isOpen, triggerRef, id]);

    if (!isClient) return null;

    return createPortal(
      <ul
        ref={ref}
        id={id}
        className={`zz-input-select-dropdown ${isOpen ? "open" : "close"}`}
        style={style}
        aria-hidden={!isOpen}
        role="listbox"
        aria-labelledby={labelId}
      >
        {options.map((option, index) => (
          <li key={option} role="presentation">
            <button
              id={`${id}-${index}`}
              role="option"
              aria-selected={option === selected}
              tabIndex={-1}
              className={[
                "zz-input-select-option",
                option === selected && "selected",
                isOpen && index === activeIndex && "active",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => onSelect(option)}
              type="button"
            >
              {option}
            </button>
          </li>
        ))}
      </ul>,
      document.body,
    );
  },
);
