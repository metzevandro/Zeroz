import type { ReactNode } from "react";

/** Applies an optional tooltip formatter and flattens `[value, name]` results. */
export function formatValue(
  formatter: ((...args: any[]) => ReactNode | ReactNode[]) | undefined,
  value: number | string,
  name: string,
  item?: unknown,
  index = 0,
  payload: unknown[] = [],
): ReactNode {
  if (!formatter) return value;
  const formatted = formatter(value, name, item, index, payload);
  return Array.isArray(formatted) ? formatted.join(" ") : formatted;
}
