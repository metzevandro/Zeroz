import { useState } from "react";

const MIN_VISIBLE_MS = 400;

interface UseSaveProgressReturn {
  saving: boolean;
  runSave: (
    save: () => void | Promise<void>,
    onSuccess: () => void,
  ) => Promise<void>;
}

export function useSaveProgress(): UseSaveProgressReturn {
  const [saving, setSaving] = useState(false);

  const runSave: UseSaveProgressReturn["runSave"] = async (save, onSuccess) => {
    setSaving(true);
    try {
      await Promise.all([
        save(),
        new Promise((resolve) => setTimeout(resolve, MIN_VISIBLE_MS)),
      ]);
      onSuccess();
    } finally {
      setSaving(false);
    }
  };

  return { saving, runSave };
}
