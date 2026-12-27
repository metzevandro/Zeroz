export interface InputSelectProps {
  /**
   * Array of option strings to display in the dropdown.
   */
  options: string[];

  /**
   * Label rendered above the select field.
   * Associated with the trigger via `aria-labelledby` for accessibility.
   */
  label?: string;

  /**
   * When `true`, renders the field in error styling. The user can still change the value.
   * Use together with `textError`.
   * @default false
   */
  error?: boolean;

  /**
   * Validation message displayed below the field when `error` is `true`.
   */
  textError?: string;

  /**
   * @deprecated Use `textError`.
   */
  errorMessage?: string;

  /**
   * Disables the select field.
   * @default false
   */
  disabled?: boolean;

  /**
   * Callback fired when the user selects an option.
   * Receives the selected string value.
   */
  onChange: (value: string) => void;

  /**
   * Controlled selected value.
   * When provided, the component syncs its internal state to this value.
   */
  value?: string;

  /**
   * Field name. When set, the value is submitted with the surrounding `<form>`.
   */
  name?: string;

  /**
   * Accessible name, for when there is no visible `label`.
   */
  "aria-label"?: string;
}
