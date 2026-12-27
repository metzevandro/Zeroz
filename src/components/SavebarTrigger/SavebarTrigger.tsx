import "./SavebarTrigger.scss";
import React from "react";
import SaveBar from "../Savebar/Savebar";
import Progress from "../Progress/Progress";
import { SavebarTriggerProps } from "./SavebarTrigger.types";
import { useHeaderWidth } from "./hooks/useHeaderWidth";
import { useSaveProgress } from "./hooks/useSaveProgress";
import { useFormTracker } from "./hooks/useFormTracker";

/**
 * `SavebarTrigger` is a form wrapper that automatically shows a fixed `SaveBar`
 * when any named child input differs from `initialValues`.
 *
 * Pass `initialValues` with the last-saved field values. The component
 * compares current input values against them on every keystroke — the SaveBar
 * appears when anything changes and disappears when everything is reverted.
 *
 * While the promise returned by `onSubmit` is pending, a progress bar replaces the SaveBar.
 * If it rejects, the changes stay unsaved and the SaveBar comes back.
 *
 * @example
 * ```tsx
 * const [saved, setSaved] = useState({ name: "Jane", email: "jane@example.com" });
 *
 * <SavebarTrigger
 *   initialValues={saved}
 *   onSubmit={(values) => setSaved(values)}
 * >
 *   <Input name="name"  label="Name"  />
 *   <Input name="email" label="Email" />
 * </SavebarTrigger>
 * ```
 */
const SavebarTrigger: React.FC<SavebarTriggerProps> = ({
  children,
  initialValues,
  onSubmit,
  onCancel,
  label = "Você tem alterações não salvas",
  labelSave = "Salvar",
  labelCancel = "Cancelar",
}) => {
  const headerWidth = useHeaderWidth();
  const { saving, runSave } = useSaveProgress();
  const {
    formData,
    formChanged,
    resetToInitial,
    beginSave,
    injectControlledProps,
  } = useFormTracker({ initialValues });

  const saveBarStyle = headerWidth ? { width: `${headerWidth}px` } : {};

  const handleSave = () => {
    const { submitted, commit } = beginSave();
    return runSave(() => onSubmit(submitted), commit);
  };

  const handleCancel = () => {
    resetToInitial();
    onCancel?.();
  };

  return (
    <div className="zz-form-register-root">
      {saving && (
        <div className="zz-form-register-progress">
          <Progress value={0} indeterminate label="Salvando alterações" />
        </div>
      )}

      <div className="zz-form-register-save-bar" style={saveBarStyle}>
        {formChanged && !saving && (
          <SaveBar
            label={label}
            labelSave={labelSave}
            labelCancel={labelCancel}
            onClickSave={handleSave}
            onClickCancel={handleCancel}
          />
        )}
      </div>

      <div>{injectControlledProps(children)}</div>
    </div>
  );
};

SavebarTrigger.displayName = "SavebarTrigger";

export default SavebarTrigger;
