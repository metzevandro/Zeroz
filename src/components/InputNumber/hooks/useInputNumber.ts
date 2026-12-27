import { useState, useEffect, useId, useRef } from "react";
import {
  clamp,
  parseNumber,
  resolveInitialValue,
} from "../utils/inputNumber.utils";

interface UseInputNumberOptions {
  min?: number;
  max?: number;
  value?: number;
  onChange?: (value: number | undefined) => void;
}

interface UseInputNumberReturn {
  uid: string;
  text: string;
  increment: () => void;
  decrement: () => void;
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  commit: () => void;
}

const toText = (value: number | undefined) =>
  value === undefined ? "" : String(value);

export function useInputNumber({
  min,
  max,
  value,
  onChange,
}: UseInputNumberOptions): UseInputNumberReturn {
  const generatedId = useId();
  const uid = `input-number-${generatedId}`;

  const [text, setText] = useState(() =>
    toText(value ?? resolveInitialValue(min)),
  );
  const currentRef = useRef<number | undefined>(
    value ?? resolveInitialValue(min),
  );
  const previousValueRef = useRef(value);

  useEffect(() => {
    const wasCleared =
      value === undefined && previousValueRef.current !== undefined;
    previousValueRef.current = value;
    if (value === undefined && !wasCleared) return;
    currentRef.current = value;
    setText(toText(value));
  }, [value]);

  const emit = (next: number | undefined) => {
    if (next === currentRef.current) return;
    currentRef.current = next;
    onChange?.(next);
  };

  const commit = () => {
    const parsed = parseNumber(text);
    if (parsed === undefined) return;
    const next = clamp(parsed, min, max);
    setText(toText(next));
    emit(next);
  };

  const stepBy = (delta: number) => {
    const base = parseNumber(text) ?? currentRef.current ?? min ?? 0;
    const next = clamp(base + delta, min, max);
    setText(toText(next));
    emit(next);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const raw = event.target.value;
    setText(raw);

    const parsed = parseNumber(raw);
    if (parsed === undefined) emit(undefined);
    else if (clamp(parsed, min, max) === parsed) emit(parsed);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") commit();
  };

  return {
    uid,
    text,
    increment: () => stepBy(1),
    decrement: () => stepBy(-1),
    handleInputChange,
    handleKeyDown,
    commit,
  };
}
