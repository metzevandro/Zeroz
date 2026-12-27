import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import type { DataTableColumn } from "../DataTable.types";

const CELL_PADDING = 50;

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

const toMeasurableText = (value: unknown): string =>
  typeof value === "string" || typeof value === "number" ? String(value) : "";

function measureTexts(texts: string[]): Map<string, number> {
  const host = document.createElement("div");
  host.style.cssText =
    "position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none";
  const spans = texts.map((text) => {
    const span = document.createElement("span");
    span.textContent = text;
    host.appendChild(span);
    return span;
  });
  document.body.appendChild(host);
  const widths = new Map(
    texts.map((text, i) => [text, spans[i].getBoundingClientRect().width]),
  );
  document.body.removeChild(host);
  return widths;
}

/**
 * Calcula a largura ideal de cada coluna baseado no conteúdo,
 * respeitando a largura mínima definida em cada `DataTableColumn`.
 *
 * A medição é feita no DOM, depois da renderização, e só se repete quando algum texto muda.
 * No servidor vale a largura mínima. Células com componentes não entram na medida.
 */
export function useColumnWidths(
  columns: DataTableColumn[],
  data: Record<string, unknown>[],
): number[] {
  const signature = JSON.stringify(
    columns.map((column) => [
      column.minWidth ?? 0,
      column.label,
      ...new Set(data.map((row) => toMeasurableText(row[column.key]))),
    ]),
  );
  const parsed = useMemo(
    () => JSON.parse(signature) as [number, ...string[]][],
    [signature],
  );

  const [widths, setWidths] = useState<number[]>(() =>
    parsed.map(([minWidth]) => minWidth),
  );

  useIsomorphicLayoutEffect(() => {
    const texts = parsed.flatMap(([, ...rest]) => rest);
    const measured = measureTexts([...new Set(texts)]);
    setWidths(
      parsed.map(([minWidth, ...rest]) => {
        const widest = rest.reduce(
          (max, text) => Math.max(max, measured.get(text) ?? 0),
          0,
        );
        return Math.max(widest + CELL_PADDING, minWidth);
      }),
    );
  }, [parsed]);

  return widths;
}
