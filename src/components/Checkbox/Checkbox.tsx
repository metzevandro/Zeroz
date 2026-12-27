import "./Checkbox.scss";
import React from "react";
import { CheckboxProps } from "./Checkbox.types";
import { useCheckbox } from "./hooks/useCheckbox";
import { warnDeprecated } from "../../utils/warnDeprecated";
import { getCheckboxClassList } from "./utils/checkbox.utils";

/**
 * `Checkbox` is an accessible, controlled checkbox input.
 *
 * It supports indeterminate state, disabled and no-events modifiers,
 * Enter key toggling via keyboard, and sync with an external `checked`.
 * A unique `id` is auto-generated via `useId()` when none is provided,
 * ensuring the `<label>` and `<input>` are always properly associated.
 *
 * @example
 * ```tsx
 * // Basic
 * <Checkbox label="Accept terms" onChange={setAccepted} />
 *
 * // Controlled
 * <Checkbox label="Subscribe" checked={isSubscribed} onChange={setSubscribed} />
 *
 * // Indeterminate (select-all pattern)
 * <Checkbox label="Select all" indeterminate={someChecked} checked={allChecked} onChange={toggleAll} />
 *
 * // Disabled
 * <Checkbox label="Unavailable option" disabled />
 * ```
 */
const Checkbox: React.FC<CheckboxProps> = ({
  checked: checkedProp,
  onChange,
  modelValue,
  value,
  label,
  id,
  name,
  required = false,
  indeterminate = false,
  noEvents = false,
  disabled = false,
  onUpdate,
  "aria-label": ariaLabel,
}) => {
  if (modelValue !== undefined)
    warnDeprecated("Checkbox", "modelValue", "checked");
  if (onUpdate) warnDeprecated("Checkbox", "onUpdate", "onChange");

  const { checked, uid, handleChange, handleKeyDown } = useCheckbox({
    checked: checkedProp ?? modelValue,
    id,
    disabled,
    onChange: onChange ?? onUpdate,
  });

  const classList = getCheckboxClassList(disabled, noEvents);

  return (
    <label className={`zz-ui-form-checkbox ${classList}`} htmlFor={uid}>
      <input
        type="checkbox"
        id={uid}
        value={value}
        name={name}
        aria-label={ariaLabel}
        required={required}
        disabled={disabled}
        checked={checked}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        ref={(el) => {
          if (el) el.indeterminate = indeterminate;
        }}
      />
      <span className="ui-form-checkbox-checkmark" />
      {label && <div className="ui-form-checkbox-text">{label}</div>}
    </label>
  );
};

export default Checkbox;
