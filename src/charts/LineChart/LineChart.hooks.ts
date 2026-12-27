import { useState, useEffect } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { generateSkeletonRow } from "./LineChart.utils";

const SKELETON_ROW_COUNT = 10;
const SKELETON_INTERVAL_MS = 1500;

const INITIAL_ROWS: Record<string, unknown>[] = [
  [90, 66],
  [24, 44],
  [40, 20],
  [62, 41],
  [51, 33],
  [41, 26],
  [35, 64],
  [74, 52],
  [31, 60],
  [56, 86],
].map(([a, b]) => ({ month: "", value1: a, value2: b }));

/**
 * Gera e anima dados fictícios para o estado skeleton do LineChart.
 * Os dados são regenerados a cada `SKELETON_INTERVAL_MS` ms para
 * criar o efeito de animação das linhas.
 */
export function useSkeletonData(active: boolean): Record<string, unknown>[] {
  const reducedMotion = usePrefersReducedMotion();
  const [skeletonData, setSkeletonData] =
    useState<Record<string, unknown>[]>(INITIAL_ROWS);

  useEffect(() => {
    if (!active || reducedMotion) return;

    const interval = setInterval(() => {
      setSkeletonData(
        Array.from({ length: SKELETON_ROW_COUNT }, generateSkeletonRow),
      );
    }, SKELETON_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [active, reducedMotion]);

  return skeletonData;
}
