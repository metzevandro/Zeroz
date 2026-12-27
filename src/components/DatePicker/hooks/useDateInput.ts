import { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  formatDate,
  parseDate,
  applyDateMask,
  caretAfterDigits,
} from "../utils/datePicker.utils";

interface UseDateInputOptions {
  value?: string;
  onChange: (value: string) => void;
  onDateChange: (date: Date | null) => void;
}

interface UseDateInputReturn {
  inputValue: string;
  error: boolean;
  errorMessage: string;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  syncFromDate: (date: Date) => void;
}

/**
 * Manages the text input state for the DatePicker, including:
 * - Auto-masking as the user types (DD/MM/YYYY)
 * - Backspace handling with mask awareness
 * - Inline date validation with error feedback
 * - Syncing the input value from an externally selected date
 */
export function useDateInput({
  value,
  onChange,
  onDateChange,
}: UseDateInputOptions): UseDateInputReturn {
  const [inputValue, setInputValue] = useState(value ?? "");
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const caretRef = useRef<{
    input: HTMLInputElement;
    position: number;
  } | null>(null);

  useLayoutEffect(() => {
    const caret = caretRef.current;
    caretRef.current = null;
    if (caret && document.activeElement === caret.input) {
      caret.input.setSelectionRange(caret.position, caret.position);
    }
  });

  useEffect(() => {
    if (value === undefined) return;
    const next = value;
    setInputValue(next);
    const parsed = parseDate(next);
    if (parsed) {
      onDateChange(parsed);
      clearError();
    } else if (next === "") {
      onDateChange(null);
      clearError();
    }
  }, [value]);

  const clearError = () => {
    setError(false);
    setErrorMessage("");
  };

  const applyAndValidate = (formatted: string) => {
    setInputValue(formatted);
    onChange(formatted);

    if (formatted.length < 10) {
      if (formatted === "") onDateChange(null);
      clearError();
      return;
    }

    const parsed = parseDate(formatted);
    if (parsed) {
      onDateChange(parsed);
      clearError();
    } else {
      setError(true);
      setErrorMessage("Data inválida. Use o formato DD/MM/AAAA.");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target;
    const raw = input.value;
    const onlyDigits = (text: string) => text.replace(/[^\d]/g, "");

    let digits = onlyDigits(raw).slice(0, 8);
    let digitsBeforeCaret = onlyDigits(
      raw.slice(0, input.selectionStart ?? raw.length),
    ).length;

    const erasedSlash =
      raw.length < inputValue.length && digits === onlyDigits(inputValue);
    if (erasedSlash && digitsBeforeCaret > 0) {
      digits =
        digits.slice(0, digitsBeforeCaret - 1) +
        digits.slice(digitsBeforeCaret);
      digitsBeforeCaret -= 1;
    }

    const formatted = applyDateMask(digits);
    caretRef.current = {
      input,
      position: caretAfterDigits(formatted, digitsBeforeCaret),
    };
    applyAndValidate(formatted);
  };

  const syncFromDate = (date: Date) => {
    const formatted = formatDate(date);
    setInputValue(formatted);
    clearError();
  };

  return {
    inputValue,
    error,
    errorMessage,
    handleInputChange,
    syncFromDate,
  };
}
