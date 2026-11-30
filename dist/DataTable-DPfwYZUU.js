'use strict';

var jsxRuntime = require('react/jsx-runtime');
var React = require('react');
var EmptyState = require('./EmptyState-BBPoQECz.js');
var InputSearch = require('./InputSearch-_Ub1AycO.js');
var Icon = require('./Icon-BuZbM9KD.js');
var Skeleton = require('./Skeleton-B2099eCz.js');
var Checkbox = require('./Checkbox-0umPp5Ax.js');
var Pagination = require('./Pagination-sj4VbJiF.js');

/**
 * Header da DataTable.
 * Alterna entre a barra de busca (estado padrão)
 * e o painel de ações em bulk (quando há linhas selecionadas).
 *
 * Usa `onDebouncedChange` para capturar o valor atual sem flooding,
 * mas só dispara `onSearch` ao pressionar Enter.
 * Se o campo for limpo, dispara imediatamente com string vazia.
 */
const DataTableHeader = ({ skeleton, onSearch, rowsSelected = 0, textRowsSelected, children, }) => {
    const hasSelection = rowsSelected > 0;
    const selectionLabel = `${rowsSelected} ${textRowsSelected ?? ""}`.trim();
    const inputValueRef = React.useRef("");
    const handleDebouncedChange = (value) => {
        inputValueRef.current = value;
        if (value === "")
            onSearch("");
    };
    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            onSearch(inputValueRef.current);
        }
    };
    return (jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [jsxRuntime.jsxs("div", { className: `data-table-header-rows-selected ${hasSelection ? "fade-in" : "fade-out"}`, style: {
                    visibility: hasSelection ? "visible" : "hidden",
                    display: hasSelection ? "" : "none",
                }, children: [jsxRuntime.jsx("p", { className: "textRowsSelected", style: { height: "40px", alignItems: "center", display: "flex" }, children: selectionLabel }, selectionLabel), jsxRuntime.jsx("div", { className: "data-table-header-rows-selected-buttons", children: children })] }), jsxRuntime.jsx("div", { className: `data-table-header ${hasSelection ? "fade-out" : "fade-in"}`, style: {
                    visibility: hasSelection ? "hidden" : "visible",
                    display: hasSelection ? "none" : "",
                }, children: jsxRuntime.jsx(InputSearch.InputSearch, { isSkeleton: skeleton, placeholder: "Procurar", onDebouncedChange: handleDebouncedChange, debounceMs: 0, onKeyDown: handleKeyDown }) })] }));
};

/**
 * Retorna o nome do ícone correspondente ao estado de ordenação.
 */
function getSortIcon(direction) {
    const iconMap = {
        asc: "arrow_downward",
        desc: "arrow_upward",
        default: "swap_vert",
    };
    return iconMap[direction];
}

const ARIA_SORT = {
    asc: "ascending",
    desc: "descending",
    default: "none",
};
/**
 * Linha de cabeçalho das colunas.
 * Cada célula emite o evento de sort ao ser clicada —
 * a ordenação efetiva é responsabilidade do consumidor.
 */
const DataTableRowHeader = ({ skeleton, headers, sortStates, columnWidths, withCheckbox, allSelected, someSelected, onSort, onSelectAll, sortable, }) => {
    return (jsxRuntime.jsxs("div", { style: { display: "flex", flex: "1" }, role: "row", children: [withCheckbox && (jsxRuntime.jsx("div", { className: "data-table-body-header-checkbox", role: "columnheader", children: skeleton ? (jsxRuntime.jsx(Skeleton.Skeleton, { height: "24px", width: "24px" })) : (jsxRuntime.jsx(Checkbox.Checkbox, { indeterminate: someSelected, modelValue: allSelected, onUpdate: onSelectAll })) })), headers.map((header, index) => {
                const rowClasses = [
                    "data-table-row-header",
                    skeleton && "loading-skeleton",
                    index === 0 && "first",
                    index === headers.length - 1 && "last",
                    !sortable && "no-sort",
                ]
                    .filter(Boolean)
                    .join(" ");
                return (jsxRuntime.jsx("div", { className: rowClasses, style: { minWidth: columnWidths[index] }, role: "columnheader", "aria-sort": sortable ? ARIA_SORT[sortStates[index] ?? "default"] : undefined, tabIndex: sortable && !skeleton ? 0 : undefined, onClick: () => onSort(index), onKeyDown: (event) => {
                        if (!sortable || skeleton)
                            return;
                        if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            onSort(index);
                        }
                    }, children: skeleton ? (jsxRuntime.jsx(Skeleton.Skeleton, { height: "24px", width: "80px" })) : (jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [header, jsxRuntime.jsx(Icon.Icon, { icon: getSortIcon(sortStates[index]), size: "sm" })] })) }, header));
            })] }));
};

/**
 * Célula individual de dados da tabela.
 * Exibe skeleton enquanto os dados estão carregando.
 */
const DataTableRowContent = ({ children, skeleton, style, }) => {
    return (jsxRuntime.jsx("div", { className: "data-table-row-content", style: style, children: skeleton ? jsxRuntime.jsx(Skeleton.Skeleton, { height: "24px", width: "80px" }) : children }));
};

/**
 * Gera linhas de dados fictícios para o estado de skeleton.
 * Os valores são strings aleatórias apenas para preencher as células.
 */
function generateSkeletonRows(count, columnKeys) {
    return Array.from({ length: count }, (_, rowIndex) => ({
        id: `skeleton-${rowIndex}`,
        ...Object.fromEntries(columnKeys.map((key) => [
            key,
            Math.random().toString(36).substring(2, 8),
        ])),
    }));
}

/**
 * Corpo da tabela com as linhas de dados.
 * Em modo skeleton, exibe linhas fictícias para manter o layout.
 */
const DataTableBody = ({ currentRows, selectedRows, skeleton, onRowSelection, columnWidths, withCheckbox, columnKeys, rowHeight, onRowHeightChange, }) => {
    const rows = skeleton ? generateSkeletonRows(5, columnKeys) : currentRows;
    const firstRowRef = React.useRef(null);
    const measuredRef = React.useRef(false);
    React.useEffect(() => {
        if (skeleton || measuredRef.current)
            return;
        const el = firstRowRef.current;
        if (!el)
            return;
        let raf1 = 0;
        let raf2 = 0;
        let cancelled = false;
        const measure = () => {
            if (cancelled)
                return;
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
        if (document.fonts?.ready)
            document.fonts.ready.then(run);
        else
            run();
        return () => {
            cancelled = true;
            cancelAnimationFrame(raf1);
            cancelAnimationFrame(raf2);
        };
    }, [skeleton, rows]);
    return (jsxRuntime.jsx("div", { className: "data-table-body-content", style: { flexDirection: "column" }, role: "rowgroup", children: rows.map((row, index) => {
            const rowId = skeleton ? `skeleton-${index}` : row.id;
            return (jsxRuntime.jsx("div", { className: "data-table-body-content-row", role: "row", "aria-selected": withCheckbox ? selectedRows.includes(rowId) : undefined, ref: index === 0 ? firstRowRef : undefined, children: jsxRuntime.jsxs("div", { style: { display: "flex", flex: "1" }, children: [withCheckbox && (jsxRuntime.jsx("div", { className: "data-table-body-content-checkbox", role: "cell", children: skeleton ? (jsxRuntime.jsx(Skeleton.Skeleton, { height: "24px", width: "24px" })) : (jsxRuntime.jsx(Checkbox.Checkbox, { disabled: skeleton, modelValue: selectedRows.includes(rowId), onUpdate: (checked) => onRowSelection(rowId, checked) })) })), columnKeys.map((key, colIndex) => (jsxRuntime.jsx("div", { className: "data-table-body-content-row", role: "cell", children: jsxRuntime.jsx(DataTableRowContent, { skeleton: skeleton, style: { minWidth: columnWidths[colIndex] }, children: row[key] }) }, key)))] }) }, rowId));
        }) }));
};

/**
 * Footer com controles de paginação.
 */
const DataTableFooter = ({ currentPage, totalPages, disabledLeft, disabledRight, skeleton, onClickLeft, onClickRight, }) => {
    const label = `Mostrando ${totalPages === 0 ? 0 : currentPage} de ${totalPages}`;
    return (jsxRuntime.jsx("div", { className: "data-table-footer", children: jsxRuntime.jsx(Pagination.Pagination, { label: label, variant: "leftLabel", onClickLeft: onClickLeft, onClickRight: onClickRight, disabledLeft: disabledLeft, disabledRight: disabledRight, skeleton: skeleton }) }));
};

/**
 * Calcula a largura ideal de cada coluna baseado no conteúdo,
 * respeitando a largura mínima definida em cada `DataTableColumn`.
 *
 * A medição é feita via DOM (span temporário) para garantir precisão
 * com diferentes fontes e conteúdos.
 */
function useColumnWidths(columns, data) {
    const measureTextWidth = React.useCallback((text) => {
        const span = document.createElement("span");
        span.textContent = text;
        document.body.appendChild(span);
        const width = span.getBoundingClientRect().width;
        document.body.removeChild(span);
        return width;
    }, []);
    return React.useMemo(() => {
        return columns.map((column) => {
            const allCellValues = data.map((row) => String(row[column.key] ?? ""));
            const headerWidth = measureTextWidth(column.label);
            const maxCellWidth = Math.max(0, ...allCellValues.map(measureTextWidth));
            const calculated = Math.max(headerWidth, maxCellWidth) + 50;
            return Math.max(calculated, column.minWidth ?? 0);
        });
    }, [columns, data, measureTextWidth]);
}

/**
 * Detecta se o elemento referenciado tem conteúdo
 * horizontalmente maior que sua largura visível.
 * Usa `ResizeObserver` para reavaliação automática ao redimensionar.
 */
function useOverflowDetection() {
    const ref = React.useRef(null);
    const [isOverflowed, setIsOverflowed] = React.useState(false);
    React.useEffect(() => {
        const element = ref.current;
        if (!element)
            return;
        const check = () => {
            setIsOverflowed(element.scrollWidth > element.clientWidth);
        };
        const observer = new ResizeObserver(check);
        observer.observe(element);
        check();
        return () => observer.unobserve(element);
    }, []);
    return { ref, isOverflowed };
}

/**
 * Hook principal do DataTable.
 *
 * Responsabilidades:
 * - Enriquece os dados com IDs internos
 * - Gerencia paginação com carregamento progressivo
 * - Gerencia seleção de linhas (individual e total)
 * - Emite eventos de busca e ordenação para o consumidor externo
 *
 * Fora do escopo deste hook (responsabilidade do consumidor):
 * - Filtrar os dados com base em `onSearch`
 * - Ordenar os dados com base em `onSort`
 */
function useDataTable({ data, rowsPerPage, columns, skeleton, onSelectedRowsChange, onUpdateSelectedRows, onSort, onSearch, page: controlledPage, totalItems, onPageChange, }) {
    const isControlled = controlledPage !== undefined &&
        totalItems !== undefined &&
        onPageChange !== undefined;
    const [internalPage, setInternalPage] = React.useState(1);
    const [loadedPages, setLoadedPages] = React.useState(4);
    const [selectedRows, setSelectedRows] = React.useState([]);
    const [sortStates, setSortStates] = React.useState(() => new Array(columns.length).fill("default"));
    const sortable = Boolean(onSort);
    const rowIdMap = React.useRef(new Map());
    const idCounter = React.useRef(0);
    const onSelectedRowsChangeRef = React.useRef(onSelectedRowsChange);
    React.useEffect(() => {
        onSelectedRowsChangeRef.current = onSelectedRowsChange;
    }, [onSelectedRowsChange]);
    const onUpdateSelectedRowsRef = React.useRef(onUpdateSelectedRows);
    React.useEffect(() => {
        onUpdateSelectedRowsRef.current = onUpdateSelectedRows;
    }, [onUpdateSelectedRows]);
    const currentPage = isControlled ? controlledPage : internalPage;
    const indexedData = data.map((row, i) => {
        if (row.id !== undefined && row.id !== null) {
            return { ...row, id: String(row.id) };
        }
        const stableKey = JSON.stringify(row);
        if (!rowIdMap.current.has(stableKey)) {
            rowIdMap.current.set(stableKey, `__synthetic-${idCounter.current++}`);
        }
        return {
            ...row,
            id: rowIdMap.current.get(stableKey),
        };
    });
    React.useEffect(() => {
        if (!isControlled) {
            setLoadedPages(4);
            setInternalPage(1);
        }
        if (skeleton)
            return;
        setSelectedRows((prev) => {
            const currentIds = new Set(indexedData.map((row) => row.id));
            const filtered = prev.filter((id) => currentIds.has(id));
            return filtered.length === prev.length ? prev : filtered;
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data, skeleton, isControlled]);
    const totalPages = isControlled
        ? Math.max(1, Math.ceil((totalItems ?? 0) / rowsPerPage))
        : Math.ceil(indexedData.length / rowsPerPage);
    React.useEffect(() => {
        if (isControlled)
            return;
        if (currentPage === loadedPages && loadedPages < totalPages) {
            setLoadedPages((prev) => Math.min(prev + 4, totalPages));
        }
    }, [currentPage, loadedPages, totalPages, isControlled]);
    React.useEffect(() => {
        onSelectedRowsChangeRef.current?.(selectedRows);
    }, [selectedRows]);
    React.useEffect(() => {
        onUpdateSelectedRowsRef.current?.((ids) => setSelectedRows(ids));
    }, []);
    const handleSearch = React.useCallback((query) => {
        if (isControlled) {
            onPageChange?.(1);
        }
        else {
            setInternalPage(1);
        }
        onSearch?.(query);
    }, [onSearch, isControlled, onPageChange]);
    const handleSort = React.useCallback((columnIndex) => {
        setSortStates((prev) => {
            const next = [...prev];
            const current = next[columnIndex];
            const cycle = ["default", "asc", "desc"];
            const nextDirection = cycle[(cycle.indexOf(current) + 1) % cycle.length];
            next[columnIndex] = nextDirection;
            onSort?.({ columnIndex, direction: nextDirection });
            return next;
        });
        if (isControlled) {
            onPageChange?.(1);
        }
        else {
            setInternalPage(1);
        }
    }, [onSort, isControlled, onPageChange]);
    const visibleData = isControlled
        ? indexedData
        : indexedData.slice(0, loadedPages * rowsPerPage);
    const currentRows = isControlled
        ? visibleData
        : visibleData.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage);
    const allSelected = visibleData.length > 0 &&
        visibleData.every((row) => selectedRows.includes(row.id));
    const someSelected = visibleData.some((row) => selectedRows.includes(row.id)) &&
        !allSelected;
    const handleSelectAll = React.useCallback((checked) => {
        setSelectedRows(checked ? visibleData.map((row) => row.id) : []);
    }, [visibleData]);
    const handleRowSelection = React.useCallback((id, checked) => {
        setSelectedRows((prev) => checked ? [...prev, id] : prev.filter((rowId) => rowId !== id));
    }, []);
    const handlePageLeft = React.useCallback(() => {
        if (isControlled) {
            onPageChange?.(Math.max(currentPage - 1, 1));
        }
        else {
            setInternalPage((p) => Math.max(p - 1, 1));
        }
    }, [isControlled, onPageChange, currentPage]);
    const handlePageRight = React.useCallback(() => {
        if (isControlled) {
            onPageChange?.(Math.min(currentPage + 1, totalPages));
        }
        else {
            setInternalPage((p) => Math.min(p + 1, Math.min(totalPages, loadedPages)));
        }
    }, [isControlled, onPageChange, currentPage, totalPages, loadedPages]);
    return {
        currentPage,
        currentRows,
        visibleData,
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
    };
}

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
const DataTable = ({ columns, data, skeleton: skeletonLegacy, isSkeleton, ariaLabel, rowsPerPage = 4, withCheckbox = false, headerSelectedChildren, textRowsSelected, onSelectedRowsChange, onUpdateSelectedRows, onSort, onSearch, page, totalItems, onPageChange, }) => {
    const skeleton = isSkeleton ?? skeletonLegacy;
    const { currentPage, currentRows, totalPages, loadedPages, isControlled, selectedRows, sortStates, allSelected, someSelected, handleSearch, handleSort, handleSelectAll, handleRowSelection, handlePageLeft, handlePageRight, sortable, } = useDataTable({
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
    const [rowHeight, setRowHeight] = React.useState(DEFAULT_ROW_HEIGHT);
    return (jsxRuntime.jsxs("div", { className: "data-table", children: [onSearch ? (jsxRuntime.jsx(DataTableHeader, { skeleton: isInitialLoading, onSearch: handleSearch, rowsSelected: selectedRows.length, textRowsSelected: textRowsSelected, children: headerSelectedChildren })) : null, jsxRuntime.jsxs("div", { ref: ref, className: `data-table-body ${isOverflowed ? "overflowed" : ""}`, role: "table", "aria-label": ariaLabel, "aria-busy": skeleton || undefined, style: {
                    height: rowsPerPage * rowHeight + 42,
                    opacity: isRefreshing ? 0.5 : 1,
                    pointerEvents: isRefreshing ? "none" : undefined,
                    transition: "opacity 0.15s ease",
                }, children: [jsxRuntime.jsx("div", { className: "data-table-body-header", role: "rowgroup", children: jsxRuntime.jsx(DataTableRowHeader, { skeleton: isInitialLoading, headers: columnLabels, sortStates: sortStates, columnWidths: columnWidths, withCheckbox: withCheckbox, allSelected: allSelected, someSelected: someSelected, onSort: handleSort, onSelectAll: handleSelectAll, sortable: sortable }) }), isEmpty ? (jsxRuntime.jsx("div", { className: "data-table-body-empty", children: jsxRuntime.jsx(EmptyState.EmptyState, { title: "Nenhum resultado encontrado", description: "Tente ajustar os termos de pesquisa para encontrar o que procura.", icon: "search_off" }) })) : (jsxRuntime.jsx(DataTableBody, { withCheckbox: withCheckbox, columnWidths: columnWidths, columnKeys: columnKeys, currentRows: currentRows, selectedRows: selectedRows, skeleton: isInitialLoading, onRowSelection: handleRowSelection, rowHeight: rowHeight, onRowHeightChange: setRowHeight }))] }), jsxRuntime.jsx(DataTableFooter, { currentPage: currentPage, totalPages: totalPages, skeleton: isInitialLoading, onClickLeft: handlePageLeft, onClickRight: handlePageRight, disabledLeft: currentPage === 1 || currentRows.length === 0, disabledRight: isControlled
                    ? currentPage === totalPages || currentRows.length === 0
                    : currentPage === Math.min(totalPages, loadedPages) ||
                        currentRows.length === 0 })] }));
};
DataTable.displayName = "DataTable";

exports.DataTable = DataTable;
