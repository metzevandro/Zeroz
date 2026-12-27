import { useRef, useId, useState } from "react";
import { snapToStep, pixelToValue, clamp } from "../utils/slider.utils";

interface UseSliderOptions {
  value: number;
  step: number;
  min: number;
  max: number;
  onChange?: (value: number) => void;
}

interface UseSliderReturn {
  uid: string;
  trackRef: React.RefObject<HTMLDivElement>;
  thumbRef: React.RefObject<HTMLDivElement>;
  inputText: string;
  handlePointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  handlePointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  handlePointerEnd: () => void;
  handleKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleInputKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  commitInput: () => void;
}

const PAGE_STEPS = 10;

/**
 * Manages all interaction logic for `Slider`:
 * - Drag and track click with mouse, touch or pen (Pointer Events)
 * - Keyboard: arrows, `Home`, `End`, `PageUp` and `PageDown`
 * - Numeric field, adjusted to `min`, `max` and `step` on blur or `Enter`
 */
export function useSlider({
  value,
  step,
  min,
  max,
  onChange,
}: UseSliderOptions): UseSliderReturn {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const [draft, setDraft] = useState<string | null>(null);
  const uid = `slider-${useId()}`;

  const emit = (next: number) => {
    if (next !== value) onChange?.(next);
  };

  const updateFromClientX = (clientX: number) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    emit(pixelToValue(clientX, rect, step, min, max));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button > 0) return;
    e.preventDefault();
    isDragging.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    thumbRef.current?.focus({ preventScroll: true });
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging.current) updateFromClientX(e.clientX);
  };

  const handlePointerEnd = () => {
    isDragging.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const targets: Record<string, number> = {
      ArrowLeft: value - step,
      ArrowDown: value - step,
      ArrowRight: value + step,
      ArrowUp: value + step,
      PageDown: value - step * PAGE_STEPS,
      PageUp: value + step * PAGE_STEPS,
      Home: min,
      End: max,
    };
    if (!(e.key in targets)) return;
    e.preventDefault();
    emit(snapToStep(targets[e.key], step, min, max));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDraft(e.target.value);
    const parsed = parseFloat(e.target.value);
    if (
      !isNaN(parsed) &&
      clamp(parsed, min, max) === parsed &&
      snapToStep(parsed, step, min, max) === parsed
    ) {
      emit(parsed);
    }
  };

  const commitInput = () => {
    if (draft === null) return;
    const parsed = parseFloat(draft);
    if (!isNaN(parsed)) emit(snapToStep(parsed, step, min, max));
    setDraft(null);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") commitInput();
  };

  return {
    uid,
    trackRef,
    thumbRef,
    inputText: draft ?? String(value),
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd,
    handleKeyDown,
    handleInputChange,
    handleInputKeyDown,
    commitInput,
  };
}
