import React from "react";
import { CardDropdownState } from "../CardDropdown.types";
interface CardDropdownHeaderProps {
    title: string;
    description?: string;
    state: CardDropdownState;
    onClick: () => void;
    /** id of the controlled region (aria-controls). */
    controlsId?: string;
}
export declare function CardDropdownHeader({ title, description, state, onClick, controlsId, }: CardDropdownHeaderProps): import("react/jsx-runtime").JSX.Element;
interface CardDropdownBodyProps {
    content?: React.ReactNode;
    footer?: React.ReactNode;
    state: CardDropdownState;
    height: number;
    contentRef: React.RefObject<HTMLDivElement>;
    id?: string;
}
export declare function CardDropdownBody({ content, footer, state, height, contentRef, id, }: CardDropdownBodyProps): import("react/jsx-runtime").JSX.Element;
export {};
