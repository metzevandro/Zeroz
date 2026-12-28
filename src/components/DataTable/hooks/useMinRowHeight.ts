import { useEffect, useRef, useState } from "react";

const DEFAULT_ROW_HEIGHT = 56;

/**
 * Mede a menor linha de uma página cheia, para reservar a altura das páginas incompletas
 * sem sobrar espaço nas cheias. Páginas incompletas mantêm a última medida.
 * Observa as linhas, e não o corpo: a altura reservada impediria o corpo de encolher.
 */
export function useMinRowHeight(rowIds: string[], isFullPage: boolean) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [minRowHeight, setMinRowHeight] = useState(DEFAULT_ROW_HEIGHT);

  const rowsKey = rowIds.join();

  useEffect(() => {
    const body = bodyRef.current;
    if (!body || !isFullPage) return;

    const measure = () => {
      const heights = Array.from(body.children, (row) =>
        parseFloat(getComputedStyle(row).height),
      ).filter((height) => height > 0);
      if (heights.length > 0) setMinRowHeight(Math.min(...heights));
    };

    const observer = new ResizeObserver(measure);
    Array.from(body.children).forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [rowsKey, isFullPage]);

  return { bodyRef, minRowHeight };
}
