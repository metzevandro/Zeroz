import React from "react";
/**
 * Column arrangement of the `Layout` grid.
 */
export type LayoutColumns = "1" | "2 - Symmetric" | "2 - Asymmetric" | "3 - Symmetric";
export interface LayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    /**
     * Column arrangement. Each direct child fills one slot, in order.
     */
    columns: LayoutColumns;
    /**
     * Content of the layout; one child per column slot.
     */
    children: React.ReactNode;
}
