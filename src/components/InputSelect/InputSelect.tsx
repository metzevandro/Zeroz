import "./InputSelect.scss";
import React from "react";
import Icon from "../Icon/Icon";
import { InputSelectProps } from "./InputSelect.types";
import { useInputSelect } from "./hooks/useInputSelect";
import { getTriggerClass } from "./utils/inputSelect.utils";
import { SelectDropdown } from "./subcomponents/SelectDropdown";
import { warnDeprecated } from "../../utils/warnDeprecated";

const PLACEHOLDER = "Selecione uma opção";

/**
 * `InputSelect` is a fully custom select field with a styled dropdown panel.
 *
 * Unlike a native `<select>`, this component renders its own option list,
 * giving you full visual control on both desktop and mobile — no OS picker,
 * no unstyled native dropdown.
 *
 * Supports controlled usage via `value` + `onChange`, error and disabled states,
 * and the keyboard of a native select: arrows, Home/End, Enter/Space, Escape and
 * typing the first letters of an option.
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
  textError,
  errorMessage: errorMessageLegacy,
  disabled = false,
  onChange,
  value,
  name,
  "aria-label": ariaLabel,
}) => {
  if (errorMessageLegacy !== undefined) {
    warnDeprecated("InputSelect", "errorMessage", "textError");
  }
  const errorMessage = textError ?? errorMessageLegacy;
  const {
    uid,
    isOpen,
    activeIndex,
    selectedOption,
    dropdownRef,
    triggerRef,
    panelRef,
    open,
    close,
    selectOption,
    handleKeyDown,
  } = useInputSelect({ options, value, disabled, onChange });

  const labelId = label ? `${uid}-label` : undefined;
  const errorId = `${uid}-error`;
  const listId = `${uid}-list`;

  return (
    <div className="zz-input-select-root" ref={dropdownRef}>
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
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listId}
          aria-activedescendant={
            isOpen && activeIndex >= 0 ? `${listId}-${activeIndex}` : undefined
          }
          aria-invalid={error || undefined}
          aria-labelledby={labelId}
          aria-label={label ? undefined : (ariaLabel ?? PLACEHOLDER)}
          aria-describedby={error && errorMessage ? errorId : undefined}
          disabled={disabled}
          onClick={isOpen ? close : open}
          onKeyDown={handleKeyDown}
        >
          <span className={selectedOption ? "" : "input-select-placeholder"}>
            {selectedOption ?? label ?? PLACEHOLDER}
          </span>
          <Icon icon="keyboard_arrow_down" size="sm" />
        </button>

        {name && (
          <input
            type="hidden"
            name={name}
            value={selectedOption ?? ""}
            disabled={disabled}
          />
        )}

        <SelectDropdown
          ref={panelRef}
          id={listId}
          labelId={labelId}
          activeIndex={activeIndex}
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
