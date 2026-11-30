import "./InputSelect.scss";
import React from "react";
import Icon from "../Icon/Icon";
import { InputSelectProps } from "./InputSelect.types";
import { useInputSelect } from "./hooks/useInputSelect";
import { getTriggerClass } from "./utils/inputSelect.utils";
import { SelectDropdown } from "./subcomponents/SelectDropdown";

/**
 * `InputSelect` is a fully custom select field with a styled dropdown panel.
 *
 * Unlike a native `<select>`, this component renders its own option list,
 * giving you full visual control on both desktop and mobile — no OS picker,
 * no unstyled native dropdown.
 *
 * Supports controlled usage via `value` + `onChange`, error and disabled states,
 * keyboard navigation (Enter/Space to open, Escape to close), and accessible
 * label association via `aria-labelledby`.
 *
 * @example
 * ```tsx
 * <InputSelect
 *   label="Country"
 *   options={["Brazil", "USA", "Portugal"]}
 *   value={country}
 *   onChange={setCountry}
 * />
 * ```
 */
const InputSelect: React.FC<InputSelectProps> = ({
  options,
  label,
  error = false,
  errorMessage,
  disabled = false,
  onChange,
  value,
}) => {
  const {
    uid,
    isOpen,
    selectedOption,
    dropdownRef,
    triggerRef,
    panelRef,
    open,
    close,
    selectOption,
    handleKeyDown,
  } = useInputSelect({ value, disabled, error, onChange });

  const labelId = label ? `${uid}-label` : undefined;
  const errorId = `${uid}-error`;

  return (
    <div className="input-select-root" ref={dropdownRef}>
      {label && (
        <label id={labelId} className="input-select-label" htmlFor={uid}>
          {label}
        </label>
      )}

      <div className="input-select">
        <button
          id={uid}
          ref={triggerRef}
          type="button"
          className={getTriggerClass(!!selectedOption, error, disabled)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          // Label + the trigger itself, so screen readers announce the selected value too.
          aria-labelledby={labelId ? `${labelId} ${uid}` : undefined}
          aria-describedby={error && errorMessage ? errorId : undefined}
          disabled={disabled || error}
          onClick={isOpen ? close : open}
          onKeyDown={handleKeyDown}
        >
          <span className={selectedOption ? "" : "input-select-placeholder"}>
            {selectedOption ?? label ?? "Select an option"}
          </span>
          <Icon icon="keyboard_arrow_down" size="sm" />
        </button>

        <SelectDropdown
          ref={panelRef}
          isOpen={isOpen}
          options={options}
          selected={selectedOption}
          onSelect={selectOption}
          triggerRef={triggerRef}
        />
      </div>

      {error && errorMessage && (
        <p id={errorId} className="input-select-error-message" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default InputSelect;
