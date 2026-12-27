import React, { useState } from "react";
import EmptyState from "../EmptyState/EmptyState";
import { DataTableHeader } from "./subcomponents/DataTableHeader";
import { DataTableRowHeader } from "./subcomponents/DataTableRowHeader";
import { DataTableBody } from "./subcomponents/DataTableBody";
import { DataTableFooter } from "./subcomponents/DataTableFooter";
import { useColumnWidths } from "./hooks/useColumnWidths";
import { useOverflowDetection } from "./hooks/useOverflowDetection";
import type { DataTableProps } from "./DataTable.types";
import "./DataTable.scss";
import { useDataTable } from "./hooks/useDataTable";

/**
 * ## DataTable
 *
 * Tabela de dados com paginação, seleção de linhas e suporte a busca
 * e ordenação **server-side**.
 *
 * ### Paginação
 *
 * - **Client-side (padrão)** — `data` contém o dataset completo já
 *   filtrado/ordenado; o componente pagina localmente (com carregamento
 *   progressivo). Não passe `page`/`totalItems`/`onPageChange`.
 * - **Controlada / via API** — passe `page`, `totalItems` e
 *   `onPageChange` juntos. Nesse modo `data` deve conter **apenas os
 *   itens da página atual**, e a navegação delega para `onPageChange`.
 *
 * ### Estados de carregamento
 *
 * O componente distingue dois estados:
 *
 * - **`skeleton={true}` + `data=[]`** — primeiro carregamento, sem dados.
 *   Exibe linhas skeleton no lugar do conteúdo.
 *
 * - **`skeleton={true}` + `data=[...dadosAnteriores]`** — atualização após
 *   busca ou sort. Os dados anteriores permanecem visíveis com opacidade
 *   reduzida até a resposta chegar, evitando flicker.
 */

const DataTable: React.FC<DataTableProps> = ({
  columns,
  data,
  skeleton: skeletonLegacy,
  isSkeleton,
  ariaLabel,
  rowsPerPage = 4,
  withCheckbox = false,
  headerSelectedChildren,
  textRowsSelected,
  onSelectedRowsChange,
  onUpdateSelectedRows,
  onSort,
  onSearch,
  page,
  totalItems,
  onPageChange,
}) => {
  const skeleton = isSkeleton ?? skeletonLegacy;
  const {
    currentPage,
    currentRows,
    totalPages,
    loadedPages,
    isControlled,
    selectedRows,
    sortStates,
    allSelected,
    someSelected,
    handleSearch,
    handleSort,
    handleSelectAll,
    handleRowSelection,
    handlePageLeft,
    handlePageRight,
    sortable,
  } = useDataTable({
    data,
    rowsPerPage,
    columns,
    skeleton,
    onSelectedRowsChange,
    onUpdateSelectedRows,
    onSort,
    onSearch,
    page,
    totalItems,
    onPageChange,
  });

  const columnKeys = columns.map((col) => col.key);
  const columnLabels = columns.map((col) => col.label);

  const indexedData = data.map((row, i) => ({
    ...row,
    id: row.id ?? String(i),
  }));
  const columnWidths = useColumnWidths(columns, indexedData);
  const { ref, isOverflowed } = useOverflowDetection();

  const isInitialLoading = skeleton && data.length === 0;
  const isRefreshing = skeleton && data.length > 0;
  const isEmpty = currentRows.length === 0 && !skeleton;

  const DEFAULT_ROW_HEIGHT = 56.6;
  const [rowHeight, setRowHeight] = useState(DEFAULT_ROW_HEIGHT);

  return (
    <div className="zz-data-table">
      {onSearch ? (
        <DataTableHeader
          skeleton={isInitialLoading}
          onSearch={handleSearch}
          rowsSelected={selectedRows.length}
          textRowsSelected={textRowsSelected}
        >
          {headerSelectedChildren}
        </DataTableHeader>
      ) : null}

      <div
        ref={ref}
        className={`data-table-body ${isOverflowed ? "overflowed" : ""}`}
        role="table"
        aria-label={ariaLabel}
        aria-busy={skeleton || undefined}
        style={{
          height: rowsPerPage * rowHeight + 42,
          opacity: isRefreshing ? 0.5 : 1,
          pointerEvents: isRefreshing ? "none" : undefined,
          transition: "opacity 0.15s ease",
        }}
      >
        <div className="data-table-body-header" role="rowgroup">
          <DataTableRowHeader
            skeleton={isInitialLoading}
            headers={columnLabels}
            sortStates={sortStates}
            columnWidths={columnWidths}
            withCheckbox={withCheckbox}
            allSelected={allSelected}
            someSelected={someSelected}
            onSort={handleSort}
            onSelectAll={handleSelectAll}
            sortable={sortable}
          />
        </div>

        {isEmpty ? (
          <div className="data-table-body-empty" role="row">
            <div role="cell">
              <EmptyState
                title="Nenhum resultado encontrado"
                description="Tente ajustar os termos de pesquisa para encontrar o que procura."
                icon="search_off"
              />
            </div>
          </div>
        ) : (
          <DataTableBody
            withCheckbox={withCheckbox}
            columnWidths={columnWidths}
            columnKeys={columnKeys}
            currentRows={currentRows}
            selectedRows={selectedRows}
            skeleton={isInitialLoading}
            onRowSelection={handleRowSelection}
            rowHeight={rowHeight}
            onRowHeightChange={setRowHeight}
          />
        )}
      </div>

      <DataTableFooter
        currentPage={currentPage}
        totalPages={totalPages}
        skeleton={isInitialLoading}
        onClickLeft={handlePageLeft}
        onClickRight={handlePageRight}
        disabledLeft={currentPage === 1 || currentRows.length === 0}
        disabledRight={
          isControlled
            ? currentPage === totalPages || currentRows.length === 0
            : currentPage === Math.min(totalPages, loadedPages) ||
              currentRows.length === 0
        }
      />
    </div>
  );
};

DataTable.displayName = "DataTable";

export default DataTable;
