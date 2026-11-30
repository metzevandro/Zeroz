export type LoadingVariant = "default" | "success" | "warning" | "large";
export interface LoadingProps {
    /**
     * Visual variant of the loading indicator.
     *
     * - `"default"` — animated spinner (small), optionally with a message
     * - `"large"`   — animated spinner (large), no message
     * - `"success"` — static checkmark icon with optional message
     * - `"warning"` — static warning icon with optional message
     */
    variant: LoadingVariant;
    /**
     * Optional message rendered next to the indicator.
     * Not shown when `variant` is `"large"`.
     */
    message?: string;
    /**
     * Accessible label announced by screen readers when there is no visible `message`.
     * Defaults to a pt-BR label based on `variant` (e.g. "Carregando").
     */
    label?: string;
    /**
     * When `true`, the indicator is hidden from assistive technology.
     * Use it when the spinner lives inside another control that already
     * communicates the state (e.g. `Button` with `isLoading` uses `aria-busy`).
     * @default false
     */
    decorative?: boolean;
}
