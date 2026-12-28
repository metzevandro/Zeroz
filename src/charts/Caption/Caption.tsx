import React from "react";
import type { LegendProps } from "recharts";
import "./Caption.scss";

interface CustomCaptionProps extends Pick<LegendProps, "payload"> {
  /** Reports the space the legend takes, so the chart can fit around it. */
  onHeightChange?: (height: number) => void;
}

export default function CustomCaption({
  payload = [],
  onHeightChange,
}: CustomCaptionProps) {
  const listRef = React.useRef<HTMLUListElement>(null);

  React.useLayoutEffect(() => {
    onHeightChange?.(listRef.current?.parentElement?.offsetHeight ?? 0);
  });

  return (
    <ul ref={listRef} className="zz-chart-caption">
      {payload.map((entry, index) => (
        <li key={`item-${index}`} className="chart-caption-item">
          <span
            className="chart-caption-dot"
            aria-hidden="true"
            style={{ backgroundColor: entry.color }}
          />
          <small className="chart-caption-text" title={String(entry.value)}>
            {entry.value}
          </small>
        </li>
      ))}
    </ul>
  );
}
