import { useState, useId } from "react";

interface UseSwitchOptions {
  checked?: boolean;
  id?: string;
  disabled?: boolean;
  onChange?: (value: boolean) => void;
}

interface UseSwitchReturn {
  uid: string;
  checked: boolean;
  handleChange: () => void;
  handleKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
}

/**
 * Manages the internal state and interaction logic for `Switch`:
 * - Follows `checked` when it is given; otherwise keeps its own state
 * - Generates a stable unique `id` via `useId()` when none is provided
 * - Handles toggle on change and on Enter key press
 * - Guards `handleChange` against disabled state
 */
export function useSwitch({
  checked: controlledChecked,
  id,
  disabled,
  onChange,
}: UseSwitchOptions): UseSwitchReturn {
  const [internalChecked, setInternalChecked] = useState(false);
  const checked = controlledChecked ?? internalChecked;
  const generatedId = useId();
  const uid = id ?? `ui-form-switch-${generatedId}`;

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

  return { uid, checked, handleChange, handleKeyDown };
}
