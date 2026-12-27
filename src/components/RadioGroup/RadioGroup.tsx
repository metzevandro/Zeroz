import "./RadioGroup.scss";
import React, { useId, useState } from "react";
import type { RadioGroupProps } from "./RadioGroup.types";

/**
 * `RadioGroup` lets the user pick exactly one option from a short list.
 *
 * It renders native radio inputs, so arrow keys move the selection, Tab enters and
 * leaves the group once, and the value is submitted with the surrounding `<form>`.
 *
 * @example
 * ```tsx
 * <RadioGroup
 *   label="Delivery period"
 *   options={[
 *     { value: "morning", label: "Morning" },
 *     { value: "afternoon", label: "Afternoon" },
 *   ]}
 *   value={period}
 *   onChange={setPeriod}
 * />
 * ```
 */
const RadioGroup: React.FC<RadioGroupProps> = ({
  label,
  options,
  value,
  onChange,
  name,
  direction = "column",
  disabled = false,
  required = false,
  error = false,
  textError,
}) => {
  const uid = useId();
  const [internalValue, setInternalValue] = useState<string>();
  const selected = value ?? internalValue;
  const errorId = `${uid}-error`;
  const hasError = error && Boolean(textError);

  const handleChange = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onChange?.(next);
  };

  return (
    <fieldset
      className="zz-radio-group"
      role="radiogroup"
      disabled={disabled}
      aria-required={required || undefined}
      aria-invalid={error || undefined}
      aria-describedby={hasError ? errorId : undefined}
    >
      <legend className="radio-group-legend">{label}</legend>

      <div className={`radio-group-options ${direction}`}>
        {options.map((option) => (
          <label key={option.value} className="radio-group-option">
            <input
              type="radio"
              className="radio-group-input"
              name={name ?? uid}
              value={option.value}
              checked={selected === option.value}
              disabled={option.disabled}
              required={required}
              onChange={() => handleChange(option.value)}
            />
            <span className="radio-group-text">{option.label}</span>
          </label>
        ))}
      </div>

      {hasError && (
        <p id={errorId} className="radio-group-error" role="alert">
          {textError}
        </p>
      )}
    </fieldset>
  );
};

RadioGroup.displayName = "RadioGroup";

export default RadioGroup;
