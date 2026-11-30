import { jsxs, jsx } from 'react/jsx-runtime';
import { B as ButtonIcon } from './ButtonIcon-S6nWjVSs.js';
import React, { useState, useRef, useCallback, useEffect } from 'react';
import { A as Avatar } from './Avatar-CQtUHHuO.js';
import { I as Icon } from './Icon-gMsUJ-p1.js';
import { S as Skeleton } from './Skeleton-C_0g1VO9.js';

/**
 * `Header` is the top-level application bar.
 *
 * It contains a hamburger menu button on the left, a breadcrumb slot in the center,
 * and a right-side slot for profile or other contextual actions (via `children`).
 *
 * Compose it with `<HeaderProfile>` for the standard user profile dropdown.
 *
 * @example
 * ```tsx
 * <Header
 *   onClick={toggleSidebar}
 *   breadcrumb={<Breadcrumb items={crumbs} />}
 * >
 *   <HeaderProfile name="Jane Doe" letter="J">
 *     <DropdownItem icon="logout" label="Sign out" onClick={signOut} />
 *   </HeaderProfile>
 * </Header>
 * ```
 */
const Header = ({ children, onClick, breadcrumb, skeleton: skeletonLegacy, isSkeleton, menuLabel = "Abrir menu", }) => {
    const skeleton = isSkeleton ?? skeletonLegacy;
    return (jsxs("header", { className: "header-root", children: [jsxs("div", { children: [jsx("div", { className: "header-action", children: jsx(ButtonIcon, { variant: "primary", appearance: "plain", size: "md", icon: "menu", type: "button", "aria-label": menuLabel, onClick: onClick, isSkeleton: skeleton }) }), jsx("div", { className: "header-breadcrumb", children: breadcrumb })] }), children] }));
};

/**
 * Manages the open/close state of the HeaderProfile dropdown:
 * - Toggle on trigger click
 * - Click-outside detection to auto-close
 *
 * Height animation is now delegated to the `Dropdown` component
 * via the `visible` prop injected by `HeaderProfile`.
 */
function useDropdownToggle() {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current &&
                !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        // Esc closes the menu and returns focus to the trigger (WCAG 2.1.1).
        const handleKeyDown = (event) => {
            if (event.key !== "Escape")
                return;
            setIsOpen((open) => {
                if (open) {
                    dropdownRef.current
                        ?.querySelector("button.profile")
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

/**
 * Profile section displayed on the right side of the `Header`.
 *
 * Shows the user's avatar and name. Clicking it toggles a dropdown panel
 * that can contain any content — typically `<DropdownItem>` entries.
 * The dropdown closes automatically when the user clicks outside.
 *
 * The `children` must be a `<Dropdown>` component — `visible` and `align="right"`
 * are injected automatically via `React.cloneElement`, so the consumer does not
 * need to manage the `visible` prop manually.
 *
 * @example
 * ```tsx
 * <HeaderProfile name="Jane Doe" letter="J" avatar_src={avatarUrl}>
 *   <Dropdown>
 *     <DropdownItem icon="person" label="Profile" />
 *     <DropdownItem icon="logout" label="Sign out" onClick={signOut} />
 *   </Dropdown>
 * </HeaderProfile>
 * ```
 */
const HeaderProfile = ({ name, children, avatar_src, letter, skeleton: skeletonLegacy, isSkeleton, }) => {
    const skeleton = isSkeleton ?? skeletonLegacy;
    const { isOpen, dropdownRef, toggle } = useDropdownToggle();
    const state = isOpen ? "open" : "close";
    const dropdown = React.isValidElement(children)
        ? React.cloneElement(children, { visible: isOpen, align: "right" })
        : children;
    return (jsxs("div", { ref: dropdownRef, className: "profile-root", children: [jsxs("button", { type: "button", className: "profile", tabIndex: 0, "aria-haspopup": "menu", "aria-expanded": isOpen, onClick: toggle, disabled: skeleton, children: [jsx("div", { className: "avatar", children: jsx(Avatar, { skeleton: skeleton, size: "md", src: avatar_src, letter: letter }) }), skeleton ? (jsx(Skeleton, { height: "24px", width: "70px" })) : (jsx("p", { className: "name", children: name })), jsx("div", { className: `icon ${state}`, "aria-hidden": "true", children: jsx(Icon, { size: "sm", icon: "keyboard_arrow_down" }) })] }), dropdown] }));
};

export { Header as H, HeaderProfile as a };
