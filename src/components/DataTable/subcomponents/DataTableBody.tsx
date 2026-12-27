import React, { useEffect, useRef, useState } from "react";
import { Checkbox } from "../../Checkbox";
import Skeleton from "../../Skeleton/Skeleton";
import { DataTableRowContent } from "./DataTableRowContent";
import { generateSkeletonRows } from "../utils/skeleton.utils";

function getRowLabel(
  row: Record<string, unknown>,
  columnKeys: string[],
  index: number,
): string {
  const key = columnKeys.find((k) => typeof row[k] === "string" && row[k]);
  return `Selecionar ${key ? row[key] : `linha ${index + 1}`}`;
}

interface DataTableBodyProps {
  withCheckbox: boolean;
  columnWidths: number[];
  columnKeys: string[];
  currentRows: Record<string, unknown>[];
  selectedRows: string[];
  skeleton: boolean;
  onRowSelection: (id: string, checked: boolean) => void;
  rowHeight: number;
  onRowHeightChange: (height: number) => void;
}

/**
 * Corpo da tabela com as linhas de dados.
 * Em modo skeleton, exibe linhas fictícias para manter o layout.
 */

export const DataTableBody: React.FC<DataTableBodyProps> = ({
  currentRows,
  selectedRows,
  skeleton,
  onRowSelection,
  columnWidths,
  withCheckbox,
  columnKeys,
  rowHeight,
  onRowHeightChange,
}) => {
  const rows = skeleton ? generateSkeletonRows(5, columnKeys) : currentRows;

  const firstRowRef = useRef<HTMLDivElement>(null);

  const measuredRef = useRef(false);

  useEffect(() => {
    if (skeleton || measuredRef.current) return;
    const el = firstRowRef.current;
    if (!el) return;

    let raf1 = 0;
    let raf2 = 0;
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const h = el.getBoundingClientRect().height;
      if (h > 0) {
        measuredRef.current = true;
        onRowHeightChange(h);
      }
    };

    const run = () => {
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(measure);
      });
    };

    if (document.fonts?.ready) document.fonts.ready.then(run);
    else run();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [skeleton, rows]);

  return (
    <div
      className="data-table-body-content"
      style={{ flexDirection: "column" }}
      role="rowgroup"
    >
      {rows.map((row, index) => {
        const rowId = skeleton ? `skeleton-${index}` : (row.id as string);

        return (
          <div
            key={rowId}
            className="data-table-body-content-row"
            role="row"
            aria-selected={
              withCheckbox ? selectedRows.includes(rowId) : undefined
            }
            ref={index === 0 ? firstRowRef : undefined}
          >
            <div style={{ display: "flex", flex: "1" }}>
              {withCheckbox && (
                <div className="data-table-body-content-checkbox" role="cell">
                  {skeleton ? (
                    <Skeleton height="24px" width="24px" />
                  ) : (
                    <Checkbox
                      aria-label={getRowLabel(row, columnKeys, index)}
                      disabled={skeleton}
                      checked={selectedRows.includes(rowId)}
                      onChange={(checked) => onRowSelection(rowId, checked)}
                    />
                  )}
                </div>
              )}

              {columnKeys.map((key, colIndex) => (
                <div
                  key={key}
                  className="data-table-body-content-row"
                  role="cell"
                >
                  <DataTableRowContent
                    skeleton={skeleton}
                    style={{ minWidth: columnWidths[colIndex] }}
                  >
                    {row[key] as React.ReactNode}
                  </DataTableRowContent>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};
