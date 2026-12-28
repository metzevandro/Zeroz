import React from "react";
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
  XAxis,
  Tooltip,
  Legend,
  LabelList,
} from "recharts";

import { useIsClient } from "../../hooks/useIsClient";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import CustomTooltip from "../Tooltip/Tooltip";
import CustomCaption from "../Caption/Caption";
import { LineChartSkeleton } from "../Skeleton/ChartSkeleton";
import { CHART_MARGIN, X_AXIS_HEIGHT } from "../shared/constants";
import { extractSeriesKeys } from "./LineChart.utils";
import type { LineChartProps } from "./LineChart.types";

/**
 * ## LineChart
 *
 * Gráfico de linhas construído sobre Recharts.
 * Suporta múltiplas séries, diferentes tipos de curva, tooltip,
 * legenda, labels de valor e estado skeleton animado.
 *
 * ### Quando usar
 * - Evolução de valores ao longo do tempo (ex: receita mensal)
 * - Comparação de tendências entre séries
 *
 * @example
 * // Uso básico com duas séries
 * <LineChart
 *   data={[{ month: "Jan", receita: 120, despesas: 80 }]}
 *   seriesStyles={{
 *     receita:  { color: "#4CAF50" },
 *     despesas: { color: "#F44336" },
 *   }}
 *   width={600}
 *   height={300}
 * />
 *
 * @example
 * // Com skeleton durante carregamento
 * <LineChart
 *   data={data}
 *   seriesStyles={styles}
 *   width={600}
 *   height={300}
 *   skeleton={isLoading}
 * />
 */
const LineChart: React.FC<LineChartProps> = ({
  data,
  seriesStyles,
  height,
  width,
  curveType = "natural",
  caption = false,
  dots = false,
  label = false,
  skeleton = false,
  tooltipFormatter,
  xAxisFormatter,
}) => {
  const reducedMotion = usePrefersReducedMotion();
  const isClient = useIsClient();

  if (skeleton) {
    return (
      <LineChartSkeleton
        width={width}
        height={height}
        caption={caption}
        seriesCount={Object.keys(seriesStyles ?? {}).length}
      />
    );
  }

  if (!data?.length) return null;

  const seriesKeys = extractSeriesKeys(data[0]);
  if (seriesKeys.length === 0) return null;

  if (!isClient) return <div style={{ width, height }} />;

  return (
    <RechartsLineChart
      height={height}
      width={width}
      accessibilityLayer
      data={data}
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

      {caption && <Legend content={<CustomCaption />} />}

      <Tooltip
        cursor={false}
        formatter={tooltipFormatter}
        content={<CustomTooltip />}
      />

      {seriesKeys.map((key, index) => {
        const color =
          seriesStyles[key]?.color ??
          `var(--s-color-chart-${(index % 10) + 1})`;

        return (
          <Line
            key={key}
            dataKey={key}
            isAnimationActive={!reducedMotion}
            type={curveType}
            stroke={color}
            strokeWidth={2}
            dot={dots}
          >
            {label && (
              <LabelList
                dataKey={key}
                position="top"
                style={{ font: "var(--s-typography-caption-regular)" }}
                fill="var(--s-color-content-light)"
                offset={12}
              />
            )}
          </Line>
        );
      })}
    </RechartsLineChart>
  );
};

LineChart.displayName = "LineChart";

export default LineChart;
