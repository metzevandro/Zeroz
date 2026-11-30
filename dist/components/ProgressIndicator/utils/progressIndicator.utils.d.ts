import { ProgressIndicatorState } from "../ProgressIndicator.types";
/**
 * Maps each step state to its Material Symbol icon name.
 */
export declare const STATE_ICON: Record<ProgressIndicatorState, string>;
/**
 * Returns the inline style object for `widthFull` behaviour.
 * Returns `undefined` when `widthFull` is false to avoid setting an empty style.
 */
/** Screen-reader text for the state icon (pt-BR). `current` is exposed via `aria-current`. */
export declare const STATE_LABEL: Record<ProgressIndicatorState, string | undefined>;
export declare function getWidthStyle(widthFull: boolean): React.CSSProperties | undefined;
