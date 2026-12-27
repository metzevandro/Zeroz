import React from "react";
import "./Layout.scss";
import type { LayoutColumns, LayoutProps } from "./Layout.types";

export type { LayoutColumns, LayoutProps };

// ─── Constants ────────────────────────────────────────────────────────────────

/**
 * Maps each layout variant to the ordered list of col-X classes
 * that will be applied to each child slot, based on a 12-column grid.
 */
const COLUMN_SLOT_CLASSES: Record<LayoutColumns, string[]> = {
  "1": ["zz-col-12"],
  "2 - Symmetric": ["zz-col-6", "zz-col-6"],
  "2 - Asymmetric": ["zz-col-8", "zz-col-4"],
  "3 - Symmetric": ["zz-col-4", "zz-col-4", "zz-col-4"],
};

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * `Layout` is a row container in a 12-column flexbox grid system.
 *
 * It wraps each child in a `div` with the appropriate `col-X` class,
 * controlling width proportionally. On screens ≤ 768px all columns
 * collapse to full width automatically.
 *
 * Stack multiple `<Layout>` components vertically to create row breaks.
 *
 * @example
 * // Two equal columns
 * <Layout columns="2 - Symmetric">
 *   <Card />
 *   <Card />
 * </Layout>
 *
 * // Multiple rows
 * <Layout columns="3 - Symmetric">
 *   <Widget />
 *   <Widget />
 *   <Widget />
 * </Layout>
 */
const Layout: React.FC<LayoutProps> = ({
  children,
  columns,
  className,
  ...rest
}) => {
  const slotClasses = COLUMN_SLOT_CLASSES[columns];

  const wrappedChildren = React.Children.map(children, (child, index) => {
    const colClass = slotClasses[index] ?? slotClasses[slotClasses.length - 1];

    return <div className={colClass}>{child}</div>;
  });

  return (
    <div
      {...rest}
      className={["zz-layout", className].filter(Boolean).join(" ")}
    >
      {wrappedChildren}
    </div>
  );
};

Layout.displayName = "Layout";

export default Layout;
