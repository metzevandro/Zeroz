import { ReactNode } from "react";

/**
 * Generic map of form field values keyed by field `name` attribute.
 */
export interface FormData {
  [key: string]: string;
}

export interface SavebarTriggerProps {
  /**
   * Form fields or any renderable content wrapped by the trigger.
   * Fields with a `name` are automatically made controlled: `SavebarTrigger` injects `value`
   * and `onChange` into direct children, and into nested ones whose `name` is a key of
   * `initialValues`. A field inside your own component is not reached.
   */
  children: ReactNode;

  /**
   * The last-saved (or initial) values of the form fields.
   * `SavebarTrigger` compares current values against this to determine
   * whether there are unsaved changes.
   *
   * @example
   * ```tsx
   * <SavebarTrigger
   *   initialValues={{ name: "Jane", email: "jane@example.com" }}
   *   onSubmit={handleSave}
   * >
   *   <Input name="name"  />
   *   <Input name="email" />
   * </SavebarTrigger>
   * ```
   */
  initialValues: FormData;

  /**
   * Callback fired when the user clicks save.
   * Receives the current form values. Return a promise to keep the progress bar until it
   * settles; if it rejects, the changes stay unsaved and the bar comes back.
   */
  onSubmit: (values: FormData) => void | Promise<void>;

  /**
   * Callback fired when the user clicks cancel.
   * The form is reset to `initialValues` automatically.
   */
  onCancel?: () => void;

  /** Text shown on the left of the SaveBar. @default "Você tem alterações não salvas" */
  label?: string;

  /** Save button label. @default "Salvar" */
  labelSave?: string;

  /** Cancel button label. @default "Cancelar" */
  labelCancel?: string;
}
