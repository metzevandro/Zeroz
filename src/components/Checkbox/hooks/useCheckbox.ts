import { useState, useId } from "react";

interface UseCheckboxOptions {
  checked?: boolean;
  id?: string;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}

interface UseCheckboxReturn {
  checked: boolean;
  uid: string;
  handleChange: () => void;
  handleKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

/**
 * Manages the internal state and interaction logic of `Checkbox`:
 * - Follows `checked` when it is given; otherwise keeps its own state
 * - Generates a stable unique `id` when none is provided
 * - Handles toggle on change and on Enter key press
 */
export function useCheckbox({
  checked: controlledChecked,
  id,
  disabled,
  onChange,
}: UseCheckboxOptions): UseCheckboxReturn {
  const [internalChecked, setInternalChecked] = useState(false);
  const checked = controlledChecked ?? internalChecked;
  const generatedId = useId();
  const uid = id ?? `ui-form-checkbox-${generatedId}`;

  const handleChange = () => {
    if (disabled) return;
    const newValue = !checked;
    if (controlledChecked === undefined) setInternalChecked(newValue);
    onChange?.(newValue);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleChange();
    }
  };

  return { checked, uid, handleChange, handleKeyDown };
}
