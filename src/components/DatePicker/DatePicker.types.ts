import React from "react";

// ─── DatePicker (root) ────────────────────────────────────────────────────────

export interface DatePickerProps {
  /**
   * Controlled date value in `DD/MM/YYYY` format.
   * An empty string shows an empty field, and so does omitting it.
   */
  value?: string;

  /**
   * Callback fired whenever the selected date changes,
   * either via the calendar or direct input typing.
   * Receives the formatted date string `DD/MM/YYYY`, a partial one while
   * typing, or an empty string when the field is cleared.
   */
  onChange: (value: string) => void;

  /**
   * Label displayed above the date input field.
   */
  label: string;

  /**
   * Field name, forwarded to the native `<input>`.
   */
  name?: string;

  /**
   * Marks the field as invalid. Use together with `textError`.
   * @default false
   */
  error?: boolean;

  /**
   * Message shown when `error` is `true`. A typed date that does not exist shows its own message.
   */
  textError?: string;

  /**
   * When `true`, disables the input and prevents calendar interaction.
   * @default false
   */
  disabled?: boolean;

  /**
   * When `true`, renders the input in skeleton/loading state.
   * @default false
   */
  skeleton?: boolean;

  /**
   * Preferred alias of `skeleton` (same behaviour). Takes precedence when both are set.
   * @default false
   */
  isSkeleton?: boolean;
}

// ─── Calendar ─────────────────────────────────────────────────────────────────

export interface DatePickerCalendarProps {
  /** Currently selected date, or `null` if none is selected. */
  selectedDate: Date | null;

  /** Callback fired when the user selects a day in the calendar. */
  onSelectDate: (date: Date) => void;

  /** Callback fired when the user confirms the selection ("Concluir" button). */
  onClose: () => void;

  /** Callback fired when the user resets to today's date ("Hoje" button). */
  onRevert: () => void;
}

// ─── Day cell ─────────────────────────────────────────────────────────────────

export interface DatePickerDayProps {
  /** Day number to display. */
  day: number;

  /**
   * Indicates whether the day belongs to the current month or an adjacent one.
   * `"current"` → belongs to the displayed month.
   * `"other"`   → belongs to the previous or next month.
   */
  type: "current" | "other";

  /** Whether this day cell is the currently selected date. */
  isSelected: boolean;

  /** Callback fired when the user clicks a day cell. */
  onSelect: (day: number, type: "current" | "other") => void;
}

// ─── Shared ───────────────────────────────────────────────────────────────────

/** Raw day entry used internally to build the calendar grid. */
export interface CalendarDay {
  day: number;
  type: "current" | "other";
}
