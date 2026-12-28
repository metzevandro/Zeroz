import React from "react";
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  Legend,
  LabelList,
} from "recharts";

import { useIsClient } from "../../hooks/useIsClient";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import CustomTooltip from "../Tooltip/Tooltip";
import CustomCaption from "../Caption/Caption";
import { BarChartSkeleton } from "../Skeleton/ChartSkeleton";
import { CHART_MARGIN, X_AXIS_HEIGHT } from "../shared/constants";
import { extractSeriesKeys, resolveBarRadius } from "./BarChart.utils";
import type { BarChartProps } from "./BarChart.types";

import "./BarChart.scss";

/**
 * ## BarChart
 *
 * Gráfico de barras construído sobre Recharts.
 * Suporta barras agrupadas ou empilhadas, tooltip, legenda,
 * labels de valor e estado skeleton animado.
 *
 * ### Quando usar
 * - Comparação de valores entre categorias (ex: vendas por mês)
 * - Visualização de composição proporcional (modo `stacked`)
 *
 * @example
 * // Barras agrupadas com tooltip
 * <BarChart
 *   data={[{ month: "Jan", vendas: 120, devoluções: 30 }]}
 *   seriesStyles={{ vendas: { color: "#4CAF50" }, devoluções: { color: "#F44336" } }}
 *   width={600}
 *   height={300}
 * />
 *
 * @example
 * // Empilhado com legenda e skeleton
 * <BarChart
 *   data={data}
 *   seriesStyles={styles}
 *   width={600}
 *   height={300}
 *   stacked
 *   caption
 *   skeleton={isLoading}
 * />
 */
const BarChart: React.FC<BarChartProps> = ({
  data,
  seriesStyles,
  height,
  width,
  stacked = false,
  caption = false,
  label = false,
  skeleton = false,
  tooltipFormatter,
  xAxisFormatter,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const isClient = useIsClient();

  if (skeleton) {
    return (
      <BarChartSkeleton
        width={width}
        height={height}
        caption={caption}
        seriesCount={Object.keys(seriesStyles ?? {}).length}
        stacked={stacked}
      />
    );
  }

  if (!data?.length) return null;

  const seriesKeys = extractSeriesKeys(data[0]);
  if (seriesKeys.length === 0) return null;

  if (!isClient) return <div style={{ width, height }} />;

  return (
    <RechartsBarChart
      accessibilityLayer
      data={data}
      height={height}
      width={width}
      margin={CHART_MARGIN}
    >
      <CartesianGrid vertical={false} stroke="var(--s-color-border-default)" />

      <XAxis
        dataKey="month"
        height={X_AXIS_HEIGHT}
        tickLine={false}
        tickMargin={10}
        axisLine={false}
        tickFormatter={xAxisFormatter}
        style={{ font: "var(--s-typography-caption-regular)" }}
        stroke="var(--s-color-content-light)"
      />

      <Tooltip formatter={tooltipFormatter} content={<CustomTooltip />} />

      {caption && <Legend content={<CustomCaption />} />}

      {seriesKeys.map((key, index) => {
        const radius = resolveBarRadius(index, seriesKeys.length, stacked);
        const color =
          seriesStyles[key]?.color ??
          `var(--s-color-chart-${(index % 10) + 1})`;

        return (
          <Bar
            key={key}
            dataKey={key}
            isAnimationActive={!reducedMotion}
            stackId={stacked ? "a" : undefined}
            fill={color}
            stroke={color}
            radius={radius}
          >
            {label && (
              <LabelList
                position="top"
                style={{ font: "var(--s-typography-caption-regular)" }}
                fill="var(--s-color-content-light)"
                offset={12}
              />
            )}
          </Bar>
        );
      })}
    </RechartsBarChart>
  );
};

BarChart.displayName = "BarChart";

export default BarChart;
