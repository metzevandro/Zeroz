export interface RadioGroupOption {
  /** Value sent to `onChange` and submitted with the form. Must be unique in the group. */
  value: string;

  /** Visible text of the option. */
  label: string;

  /** Prevents this option from being selected. @default false */
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Question or name of the group, rendered as a visible `<legend>`. */
  label: string;

  /** Options to choose from. */
  options: RadioGroupOption[];

  /** Controlled value. When omitted, the group keeps its own selection. */
  value?: string;

  /** Called with the `value` of the option that was selected. */
  onChange?: (value: string) => void;

  /** Field name used on form submission. Generated when omitted. */
  name?: string;

  /** Layout of the options. @default "column" */
  direction?: "row" | "column";

  /** Disables every option. @default false */
  disabled?: boolean;

  /** Marks the group as required. @default false */
  required?: boolean;

  /** Marks the group as invalid. Use together with `textError`. @default false */
  error?: boolean;

  /** Message that tells how to fix the error. Shown when `error` is `true`. */
  textError?: string;
}
