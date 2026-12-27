export interface SwitchProps {
  /**
   * Controlled state. When given, the switch always shows this value: if the parent does
   * not accept a change, nothing changes on screen.
   */
  checked?: boolean;

  /**
   * Called with the new boolean value when the user toggles the switch.
   */
  onChange?: (checked: boolean) => void;

  /**
   * @deprecated Use `checked`.
   */
  modelValue?: boolean;

  /**
   * Value submitted with the form when the switch is on.
   * Passed directly to the native `<input type="checkbox">` `value` attribute.
   */
  value?: string;

  /**
   * Label text rendered next to the switch.
   * When omitted, only the toggle is rendered.
   */
  label?: string;

  /**
   * Explicit `id` for the underlying `<input>` element.
   * When omitted, a stable unique id is generated automatically via `useId()`.
   */
  id?: string;

  /**
   * `name` attribute forwarded to the native `<input>`.
   */
  name?: string;

  /**
   * Marks the switch as required in a form context.
   * @default false
   */
  required?: boolean;

  /**
   * When `true`, suppresses pointer events on the switch wrapper.
   * @default false
   */
  noEvents?: boolean;

  /**
   * Disables the switch and prevents interaction.
   * @default false
   */
  disabled?: boolean;

  /**
   * @deprecated Use `onChange`.
   */
  onUpdate?: (value: boolean) => void;

  /** Accessible name. Required when there is no `label`. */
  "aria-label"?: string;
}
