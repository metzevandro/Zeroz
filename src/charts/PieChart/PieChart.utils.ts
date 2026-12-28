import { CHART_MARGIN } from "../shared/constants";
import type { PieDataItem } from "./PieChart.types";

const DEFAULT_COLORS = [1, 2, 3, 4, 5, 6, 7, 9, 10].map(
  (token) => `var(--s-color-chart-${token})`,
);

const OTHERS_COLOR = "var(--s-color-chart-8)";
const OTHERS_LABEL = "Outros";
const MAX_VISIBLE_ITEMS = 5;

const isNamedOthers = (item: PieDataItem) =>
  item.keyName.trim().toLowerCase() === OTHERS_LABEL.toLowerCase();

/** How much the radius must shrink for the pie to fit above a tall legend. */
export function fitScale(outerRadius: number, plotHeight: number): number {
  const available = (plotHeight + CHART_MARGIN.top) / 2;
  if (outerRadius <= 0) return 1;
  return Math.min(1, Math.max(0, available / outerRadius));
}

/** Sums the quantities of the given items. */
export function sumQuantities(items: PieDataItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Reads each row through `dataKey` and `nameKey` into the shape the chart draws,
 * filling in missing colors. Non-numeric quantities become 0.
 */
export function normalizeData(
  data: PieDataItem[],
  dataKey: string,
  nameKey: string,
): PieDataItem[] {
  return data.map((item, index) => {
    const row = item as unknown as Record<string, unknown>;
    const quantity = Number(row[dataKey]);

    return {
      ...item,
      quantity: Number.isFinite(quantity) ? quantity : 0,
      keyName: String(row[nameKey] ?? ""),
      fill: item.fill || DEFAULT_COLORS[index % DEFAULT_COLORS.length],
    };
  });
}

/**
 * With more than `MAX_VISIBLE_ITEMS` items, keeps the largest ones and groups
 * the rest into a single "Outros" slice. An item already named "Outros" always
 * joins the group, so the name never shows up twice.
 */
export function groupOthers(items: PieDataItem[]): PieDataItem[] {
  if (items.length <= MAX_VISIBLE_ITEMS) return items;

  const sorted = [...items].sort((a, b) => b.quantity - a.quantity);
  const visible = sorted
    .filter((item) => !isNamedOthers(item))
    .slice(0, MAX_VISIBLE_ITEMS - 1);
  const others = sorted.filter((item) => !visible.includes(item));

  return [
    ...visible,
    {
      quantity: sumQuantities(others),
      keyName: OTHERS_LABEL,
      fill: OTHERS_COLOR,
      others,
    },
  ];
}
