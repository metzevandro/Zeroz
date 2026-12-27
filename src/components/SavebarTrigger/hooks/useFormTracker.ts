import { useState, useRef, useCallback, ReactElement, useEffect } from "react";
import React from "react";
import { FormData } from "../SavebarTrigger.types";
import { isFormUnchanged } from "../utils/savebarTrigger.utils";

function readValue(payload: unknown): string {
  if (payload && typeof payload === "object" && "target" in payload) {
    return (payload.target as HTMLInputElement).value;
  }
  return payload === undefined || payload === null ? "" : String(payload);
}

interface FieldProps {
  name?: string;
  children?: React.ReactNode;
  onChange?: (...args: unknown[]) => void;
}

interface UseFormTrackerOptions {
  initialValues: FormData;
}

interface UseFormTrackerReturn {
  formData: FormData;
  formChanged: boolean;
  resetToInitial: () => void;
  beginSave: () => { submitted: FormData; commit: () => void };
  injectControlledProps: (child: React.ReactNode) => React.ReactNode;
}

/**
 * Tracks form field values and derives `formChanged` by comparing
 * current values against `initialValues`.
 *
 * - Initializes `formData` from `initialValues`
 * - Re-syncs when `initialValues` changes (e.g. after a successful server fetch)
 * - `formChanged` is `true` when any field differs from `initialValues`
 * - `resetToInitial` restores all fields to `initialValues`
 * - `beginSave` snapshots the values to submit; its `commit` makes them the new baseline
 */
export function useFormTracker({
  initialValues,
}: UseFormTrackerOptions): UseFormTrackerReturn {
  const [formData, setFormData] = useState<FormData>({ ...initialValues });
  const savedRef = useRef<FormData>({ ...initialValues });

  useEffect(() => {
    setFormData({ ...initialValues });
    savedRef.current = { ...initialValues };
  }, [JSON.stringify(initialValues)]);

  const formChanged = !isFormUnchanged(savedRef.current, formData);

  const handleInputChange = useCallback((name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const resetToInitial = useCallback(() => {
    setFormData({ ...savedRef.current });
  }, []);

  const beginSave = () => {
    const submitted = { ...formData };
    const baseline = savedRef.current;
    const commit = () => {
      if (savedRef.current === baseline) savedRef.current = submitted;
    };
    return { submitted, commit };
  };

  const injectControlledProps = (
    children: React.ReactNode,
  ): React.ReactNode => {
    const inject = (
      node: React.ReactNode,
      isNested: boolean,
    ): React.ReactNode => {
      if (Array.isArray(node)) {
        return React.Children.map(node, (child) => inject(child, isNested));
      }
      if (!React.isValidElement(node)) return node;

      const element = node as ReactElement<FieldProps>;
      const { name, onChange, children: inner } = element.props;

      if (name && (!isNested || name in initialValues)) {
        return React.cloneElement(element, {
          value: formData[name] ?? "",
          onChange: (...args: unknown[]) => {
            handleInputChange(name, readValue(args[0]));
            onChange?.(...args);
          },
        } as Partial<FieldProps>);
      }

      if (!inner || typeof inner === "function") return element;
      return React.cloneElement(element, undefined, inject(inner, true));
    };

    return inject(children, false);
  };

  return {
    formData,
    formChanged,
    resetToInitial,
    beginSave,
    injectControlledProps,
  };
}
