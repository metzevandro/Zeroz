import React from "react";
import type { TooltipProps } from "recharts";
import { formatValue } from "../shared/formatValue";
import "./Tooltip.scss";

const MAX_ROWS = 10;

interface TooltipRowProps {
  name: string;
  value: React.ReactNode;
  color?: string;
}

export function TooltipRow({ name, value, color }: TooltipRowProps) {
  return (
    <div className="chart-tooltip-row">
      {color && (
        <span
          className="chart-tooltip-dot"
          aria-hidden="true"
          style={{ backgroundColor: color }}
        />
      )}
      <small className="chart-tooltip-label">{name}:</small>
      <small className="chart-tooltip-value">{value}</small>
    </div>
  );
}

const CustomTooltip: React.FC<TooltipProps<number, string>> = ({
  active,
  payload,
  label,
  formatter,
}) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="zz-chart-tooltip">
      {label && <small className="chart-tooltip-title">{label}</small>}
      {payload.slice(0, MAX_ROWS).map((entry, index) => (
        <TooltipRow
          key={`item-${index}`}
          name={entry.name ?? ""}
          color={entry.color || entry.payload?.fill}
          value={formatValue(
            formatter,
            entry.value ?? 0,
            entry.name ?? "",
            entry,
            index,
            payload,
          )}
        />
      ))}
    </div>
  );
};

export default CustomTooltip;
