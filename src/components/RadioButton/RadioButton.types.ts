export interface RadioButtonProps {
  /**
   * Label text rendered next to the radio button.
   * Clicking the label also selects the button.
   */
  label?: string;

  /**
   * Disables the radio button and prevents interaction.
   * @default false
   */
  disabled?: boolean;

  /**
   * Controlled checked state.
   * When given, the radio always shows this value.
   */
  checked?: boolean;

  /**
   * Callback fired when the option gets selected (always with `true`).
   * Clicking an option that is already selected does nothing, like a native radio.
   */
  onChange?: (isChecked: boolean) => void;

  /** Accessible name. Required when there is no `label`. */
  "aria-label"?: string;
}
