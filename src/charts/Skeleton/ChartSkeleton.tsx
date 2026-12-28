import React from "react";
import { CHART_MARGIN, X_AXIS_HEIGHT } from "../shared/constants";
import "./ChartSkeleton.scss";

const GRID_LINES = [0, 25, 50, 75, 100];
const MAX_SERIES = 3;

const BAR_VALUES = [
  [72, 48, 36],
  [44, 62, 28],
  [88, 40, 56],
  [58, 76, 44],
  [80, 52, 66],
  [96, 64, 50],
];

const LINE_PATHS = [
  "M0 70 C10 70 10 40 20 40 S30 55 40 55 S50 20 60 20 S70 35 80 35 S90 10 100 10",
  "M0 85 C10 85 10 65 20 65 S30 78 40 78 S50 50 60 50 S70 62 80 62 S90 40 100 40",
  "M0 95 C10 95 10 82 20 82 S30 92 40 92 S50 74 60 74 S70 84 80 84 S90 66 100 66",
];

const PIE_SLICES = [
  { start: 0, size: 34 },
  { start: 34, size: 26 },
  { start: 60, size: 18 },
  { start: 78, size: 12 },
  { start: 90, size: 10 },
];
const PIE_GAP = 0.8;

interface FrameProps {
  width: number;
  height: number;
  captionItems: number;
  hasAxis?: boolean;
  children: React.ReactNode;
}

function Frame({
  width,
  height,
  captionItems,
  hasAxis = false,
  children,
}: FrameProps) {
  return (
    <div
      className="zz-chart-skeleton"
      role="status"
      aria-label="Carregando gráfico"
      style={{
        width,
        height,
        paddingTop: CHART_MARGIN.top,
        paddingLeft: CHART_MARGIN.left,
        paddingRight: CHART_MARGIN.right,
      }}
    >
      <svg className="chart-skeleton-plot" aria-hidden="true">
        {children}
      </svg>
      {hasAxis && (
        <div className="chart-skeleton-axis" style={{ height: X_AXIS_HEIGHT }}>
          {BAR_VALUES.map((_, index) => (
            <span key={index} className="chart-skeleton-text" />
          ))}
        </div>
      )}
      {captionItems > 0 && (
        <div className="chart-skeleton-caption">
          {Array.from({ length: captionItems }, (_, index) => (
            <span key={index} className="chart-skeleton-caption-item">
              <span className="chart-skeleton-dot" />
              <span className="chart-skeleton-text" />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function Grid() {
  return (
    <>
      {GRID_LINES.map((y) => (
        <line
          key={y}
          className="chart-skeleton-grid"
          x1="0%"
          x2="100%"
          y1={`${y}%`}
          y2={`${y}%`}
        />
      ))}
    </>
  );
}

const clampSeries = (count: number) =>
  count > 0 ? Math.min(count, MAX_SERIES) : 2;

interface CartesianSkeletonProps {
  width: number;
  height: number;
  caption: boolean;
  seriesCount: number;
}

/** Static bar placeholder; the pulse is pure CSS, so it never re-renders. */
export function BarChartSkeleton({
  width,
  height,
  caption,
  seriesCount,
  stacked,
}: CartesianSkeletonProps & { stacked: boolean }) {
  const series = clampSeries(seriesCount);
  const band = 100 / BAR_VALUES.length;
  const slot = (band * 0.8) / (stacked ? 1 : series);

  return (
    <Frame
      width={width}
      height={height}
      captionItems={caption ? series : 0}
      hasAxis
    >
      <Grid />
      {BAR_VALUES.map((values, group) => {
        const start = group * band + band * 0.1;

        if (stacked) {
          return (
            <rect
              key={group}
              className="chart-skeleton-shape"
              x={`${start}%`}
              y={`${100 - values[0]}%`}
              width={`${slot}%`}
              height={`${values[0]}%`}
              rx={4}
            />
          );
        }

        return values
          .slice(0, series)
          .map((value, index) => (
            <rect
              key={`${group}-${index}`}
              className="chart-skeleton-shape"
              x={`${start + index * slot}%`}
              y={`${100 - value}%`}
              width={`${slot * 0.9}%`}
              height={`${value}%`}
              rx={4}
            />
          ));
      })}
    </Frame>
  );
}

/** Static line placeholder; the pulse is pure CSS, so it never re-renders. */
export function LineChartSkeleton({
  width,
  height,
  caption,
  seriesCount,
}: CartesianSkeletonProps) {
  const series = clampSeries(seriesCount);

  return (
    <Frame
      width={width}
      height={height}
      captionItems={caption ? series : 0}
      hasAxis
    >
      <Grid />
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {LINE_PATHS.slice(0, series).map((path) => (
          <path
            key={path}
            className="chart-skeleton-stroke"
            d={path}
            strokeWidth={3}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </Frame>
  );
}

interface PieChartSkeletonProps {
  width: number;
  height: number;
  innerRadius: number;
  outerRadius: number;
  caption: boolean;
  hasTotal: boolean;
  hasLabel: boolean;
}

/** Static pie or donut placeholder with the same radii as the real chart. */
export function PieChartSkeleton({
  width,
  height,
  innerRadius,
  outerRadius,
  caption,
  hasTotal,
  hasLabel,
}: PieChartSkeletonProps) {
  const thickness = outerRadius - innerRadius;
  const totalWidth = Math.min(64, innerRadius);
  const labelWidth = Math.min(48, innerRadius);

  return (
    <Frame width={width} height={height} captionItems={caption ? 4 : 0}>
      {PIE_SLICES.map(({ start, size }) => (
        <circle
          key={start}
          className="chart-skeleton-stroke"
          cx="50%"
          cy="50%"
          r={innerRadius + thickness / 2}
          strokeWidth={thickness}
          pathLength={100}
          strokeDasharray={`${size - PIE_GAP} ${100 - size + PIE_GAP}`}
          strokeDashoffset={-start}
        />
      ))}
      {hasTotal && (
        <rect
          className="chart-skeleton-shape"
          x="50%"
          y="50%"
          width={totalWidth}
          height={20}
          rx={4}
          transform={`translate(${-totalWidth / 2} -12)`}
        />
      )}
      {hasTotal && hasLabel && (
        <rect
          className="chart-skeleton-shape"
          x="50%"
          y="50%"
          width={labelWidth}
          height={8}
          rx={4}
          transform={`translate(${-labelWidth / 2} 19)`}
        />
      )}
    </Frame>
  );
}
