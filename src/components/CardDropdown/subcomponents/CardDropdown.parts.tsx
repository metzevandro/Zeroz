import React from "react";
import Icon from "../../Icon/Icon";
import { CardDropdownState } from "../CardDropdown.types";

// ─── Header ──────────────────────────────────────────────────────────────────

interface CardDropdownHeaderProps {
  title: string;
  description?: string;
  state: CardDropdownState;
  onClick: () => void;
  /** id of the controlled region (aria-controls). */
  controlsId?: string;
}

export function CardDropdownHeader({
  title,
  description,
  state,
  onClick,
  controlsId,
}: CardDropdownHeaderProps) {
  return (
    <div
      className="card-dropdown-header"
      role="button"
      tabIndex={0}
      aria-expanded={state === "open"}
      aria-controls={controlsId}
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick();
        }
      }}
    >
      <div className="card-dropdown-title">
        <div>{title}</div>
        <div className={`card-dropdown-button ${state}`} aria-hidden="true">
          <Icon size="md" icon="keyboard_arrow_down" />
        </div>
      </div>
      <div>{description && <p>{description}</p>}</div>
    </div>
  );
}

// ─── Body ─────────────────────────────────────────────────────────────────────

interface CardDropdownBodyProps {
  content?: React.ReactNode;
  footer?: React.ReactNode;
  state: CardDropdownState;
  height: number;
  contentRef: React.RefObject<HTMLDivElement>;
  id?: string;
}

export function CardDropdownBody({
  content,
  footer,
  state,
  height,
  contentRef,
  id,
}: CardDropdownBodyProps) {
  const isOpen = state === "open";

  return (
    <div
      id={id}
      className={`card-dropdown-children ${state}`}
      style={{ height: isOpen ? `${height}px` : "0" }}
      ref={contentRef}
    >
      {content && (
        <div className={`card-dropdown-content ${state}`}>{content}</div>
      )}
      {footer && (
        <div className={`card-dropdown-footer ${state}`}>{footer}</div>
      )}
    </div>
  );
}
