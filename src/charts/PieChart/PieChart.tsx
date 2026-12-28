import React from "react";
import {
  PieChart as RechartsPieChart,
  Pie,
  Legend,
  Tooltip,
  Label,
  Cell,
} from "recharts";

import { useIsClient } from "../../hooks/useIsClient";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import CustomCaption from "../Caption/Caption";
import { PieChartSkeleton } from "../Skeleton/ChartSkeleton";
import { CHART_MARGIN } from "../shared/constants";
import { formatValue } from "../shared/formatValue";
import PieTooltip from "./PieTooltip";
import {
  fitScale,
  groupOthers,
  normalizeData,
  sumQuantities,
} from "./PieChart.utils";
import type { PieChartProps, PieDataItem } from "./PieChart.types";

/**
 * ## PieChart
 *
 * Gráfico de pizza ou rosca construído sobre Recharts.
 * Quando há mais de 5 itens, os excedentes são agrupados
 * automaticamente em uma fatia "Outros" com tooltip detalhado.
 * Com `skeleton`, ocupa o mesmo espaço e os mesmos raios do gráfico final.
 *
 * ### Quando usar
 * - Composição proporcional de um todo (ex: distribuição de categorias)
 * - Modo `donut` quando se quer exibir um total central
 *
 * @example
 * // Donut com total formatado
 * <PieChart
 *   type="donut"
 *   data={[{ quantity: 60, keyName: "A", fill: "#4CAF50" }]}
 *   label="transações"
 *   labelFormatter={(v) => v.toLocaleString()}
 *   dataKey="quantity"
 *   nameKey="keyName"
 *   innerRadius={60}
 *   outerRadius={90}
 *   width={300}
 *   height={300}
 * />
 */
const PieChart: React.FC<PieChartProps> = ({
  data,
  label,
  caption = false,
  innerRadius,
  outerRadius,
  type,
  tooltipFormatter,
  labelFormatter,
  height,
  width,
  dataKey,
  nameKey,
  skeleton = false,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const isClient = useIsClient();
  const [captionHeight, setCaptionHeight] = React.useState(0);
  const slices = React.useMemo(
    () => groupOthers(normalizeData(data ?? [], dataKey, nameKey)),
    [data, dataKey, nameKey],
  );

  const isDonut = type === "donut";
  const holeRadius = isDonut ? innerRadius : 0;

  if (skeleton) {
    return (
      <PieChartSkeleton
        width={width}
        height={height}
        innerRadius={holeRadius}
        outerRadius={outerRadius}
        caption={caption}
        hasTotal={isDonut}
        hasLabel={Boolean(label)}
      />
    );
  }

  if (!isClient) return <div style={{ width, height }} />;

  const total = sumQuantities(slices);
  const scale = caption
    ? fitScale(outerRadius, height - CHART_MARGIN.top - captionHeight)
    : 1;

  const describe = (item: PieDataItem): string => {
    const value = formatValue(tooltipFormatter, item.quantity, item.keyName);
    const text = typeof value === "string" ? value : item.quantity;
    const details = item.others?.map(describe).join(", ");
    return `${item.keyName}: ${text}${details ? ` (${details})` : ""}`;
  };

  return (
    <RechartsPieChart height={height} width={width} margin={CHART_MARGIN}>
      <Tooltip
        formatter={tooltipFormatter}
        content={<PieTooltip />}
        wrapperStyle={{
          maxWidth: width - CHART_MARGIN.left - CHART_MARGIN.right,
          zIndex: 1,
        }}
      />

      {caption && (
        <Legend content={<CustomCaption onHeightChange={setCaptionHeight} />} />
      )}

      <Pie
        data={slices}
        dataKey="quantity"
        nameKey="keyName"
        innerRadius={holeRadius * scale}
        outerRadius={outerRadius * scale}
        strokeWidth={1}
        isAnimationActive={!reducedMotion}
      >
        {slices.map((slice, index) => (
          <Cell
            key={`cell-${index}`}
            fill={slice.fill}
            stroke={slice.fill}
            aria-label={describe(slice)}
          />
        ))}

        {isDonut && (
          <Label
            content={({ viewBox }) => {
              if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) {
                return null;
              }
              const { cx, cy } = viewBox as { cx: number; cy: number };

              return (
                <text
                  x={cx}
                  y={cy}
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  <tspan
                    style={{
                      font: "var(--s-typography-heading-medium)",
                      fill: "var(--s-color-content-default)",
                    }}
                    x={cx}
                    y={cy}
                  >
                    {labelFormatter ? labelFormatter(total) : total}
                  </tspan>
                  {label && (
                    <tspan
                      style={{
                        font: "var(--s-typography-caption-regular)",
                        fill: "var(--s-color-content-light)",
                      }}
                      x={cx}
                      y={cy + 24}
                    >
                      {label}
                    </tspan>
                  )}
                </text>
              );
            }}
          />
        )}
      </Pie>
    </RechartsPieChart>
  );
};

PieChart.displayName = "PieChart";

export default PieChart;
