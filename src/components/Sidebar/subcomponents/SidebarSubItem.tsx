import React from "react";
import Icon from "../../Icon/Icon";
import { SidebarSubItemProps } from "../Sidebar.types";

/**
 * A nested navigation item rendered inside an expanded `SidebarItem`.
 * Use `active` to highlight the currently selected route.
 */
export const SidebarSubItem: React.FC<SidebarSubItemProps> = ({
  title,
  active,
  onClick,
}) => (
  <div
    className={`Sidebar-sub-item ${active ? "active animated" : ""}`}
    role="button"
    tabIndex={0}
    aria-current={active ? "page" : undefined}
    onClick={onClick}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick?.();
      }
    }}
  >
    <div aria-hidden="true">
      <Icon size="sm" icon="subdirectory_arrow_right" fill />
    </div>
    <div>{title}</div>
  </div>
);
