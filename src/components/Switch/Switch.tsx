import "./Switch.scss";
import React from "react";
import { SwitchProps } from "./Switch.types";
import { useSwitch } from "./hooks/useSwitch";
import { warnDeprecated } from "../../utils/warnDeprecated";
import { getSwitchClassList } from "./utils/switch.utils";

/**
 * `Switch` is an accessible toggle control rendered as a styled checkbox.
 *
 * It supports controlled usage via `checked` + `onChange`, disabled and
 * no-events modifiers, Enter key toggling, and auto-generated accessible ids.
 *
 * @example
 * ```tsx
 * // Uncontrolled
 * <Switch label="Enable notifications" onChange={setEnabled} />
 *
 * // Controlled
 * <Switch label="Dark mode" checked={isDark} onChange={setIsDark} />
 *
 * // Disabled
 * <Switch label="Feature unavailable" disabled />
 * ```
 */
const Switch: React.FC<SwitchProps> = ({
  checked: checkedProp,
  onChange,
  modelValue,
  value,
  label,
  id,
  name,
  required = false,
  noEvents = false,
  disabled = false,
  onUpdate,
  "aria-label": ariaLabel,
}) => {
  if (modelValue !== undefined)
    warnDeprecated("Switch", "modelValue", "checked");
  if (onUpdate) warnDeprecated("Switch", "onUpdate", "onChange");

  const { uid, checked, handleChange, handleKeyDown } = useSwitch({
    checked: checkedProp ?? modelValue,
    id,
    disabled,
    onChange: onChange ?? onUpdate,
  });

  return (
    <label className={getSwitchClassList(disabled, noEvents)} htmlFor={uid}>
      <input
        type="checkbox"
        role="switch"
        id={uid}
        value={value}
        name={name}
        aria-label={ariaLabel}
        required={required}
        disabled={disabled}
        checked={checked}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />
      <span className="ui-form-checkbox-checkmark" />
      {label && <div className="ui-form-checkbox-text">{label}</div>}
    </label>
  );
};

export default Switch;
