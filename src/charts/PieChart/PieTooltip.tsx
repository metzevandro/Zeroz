import React from "react";
import type { TooltipProps } from "recharts";
import CustomTooltip, { TooltipRow } from "../Tooltip/Tooltip";
import { formatValue } from "../shared/formatValue";
import { sumQuantities } from "./PieChart.utils";
import type { PieDataItem } from "./PieChart.types";

const MAX_OTHERS_ROWS = 5;

/** Pie tooltip. Details the "Outros" slice, summarizing what does not fit. */
export default function PieTooltip(props: TooltipProps<number, string>) {
  const { active, payload, formatter } = props;
  const item = payload?.[0]?.payload as PieDataItem | undefined;

  if (!active || !item) return null;
  if (!item.others) return <CustomTooltip {...props} />;

  const { others } = item;
  const listed =
    others.length > MAX_OTHERS_ROWS + 1
      ? others.slice(0, MAX_OTHERS_ROWS)
      : others;
  const hidden = others.slice(listed.length);

  return (
    <div className="zz-chart-tooltip">
      <TooltipRow
        name={item.keyName}
        color={item.fill}
        value={formatValue(formatter, item.quantity, item.keyName)}
      />
      <div className="chart-tooltip-group">
        {listed.map((other, index) => (
          <TooltipRow
            key={index}
            name={other.keyName}
            value={formatValue(formatter, other.quantity, other.keyName)}
          />
        ))}
        {hidden.length > 0 && (
          <TooltipRow
            name={`Mais ${hidden.length} itens`}
            value={formatValue(formatter, sumQuantities(hidden), item.keyName)}
          />
        )}
      </div>
    </div>
  );
}
