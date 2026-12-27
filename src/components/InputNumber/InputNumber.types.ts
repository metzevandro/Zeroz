export interface InputNumberProps {
  /**
   * Maximum allowed value (inclusive).
   * The increment button stops here; a typed value above it is clamped on blur or Enter.
   */
  max?: number;

  /**
   * Minimum allowed value (inclusive).
   * The decrement button stops here; a typed value below it is clamped on blur or Enter.
   * Also used as the initial value when no `value` prop is provided.
   */
  min?: number;

  /**
   * Placeholder text shown inside the input when the value is empty.
   */
  placeholder?: string;

  /**
   * Disables the input and both stepper buttons.
   * @default false
   */
  disabled?: boolean;

  /**
   * Label text rendered above the input field.
   * Associated with the input via `htmlFor` / `id` for accessibility.
   */
  label?: string;

  /**
   * Callback fired whenever the numeric value changes. Whole numbers only.
   * While typing it is only called with values between `min` and `max`.
   * Receives `undefined` when the field is empty.
   */
  onChange?: (value: number | undefined) => void;

  /**
   * When `true`, renders the input with error styling.
   * @default false
   */
  error?: boolean;

  /**
   * Validation message displayed below the input when `error` is `true`.
   */
  textError?: string;

  /**
   * Controlled numeric value.
   * When provided, the component syncs its internal state to this value.
   */
  value?: number;

  /**
   * Accessible label of the "minus" stepper button.
   * @default "Diminuir"
   */
  decrementLabel?: string;

  /**
   * Accessible label of the "plus" stepper button.
   * @default "Aumentar"
   */
  incrementLabel?: string;
}
