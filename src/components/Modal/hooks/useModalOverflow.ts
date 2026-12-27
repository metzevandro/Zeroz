import { RefObject, useEffect, useState } from "react";

const VIEWPORT_MARGIN = 48;

export function useModalOverflow(
  dialogRef: RefObject<HTMLElement>,
  active: boolean,
): boolean {
  const [isScrollable, setIsScrollable] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!active || !dialog) return;

    const measure = () => {
      const natural = Array.from(dialog.children).reduce(
        (total, child) => total + child.scrollHeight,
        0,
      );
      setIsScrollable(natural > window.innerHeight - VIEWPORT_MARGIN);
    };

    measure();
    window.addEventListener("resize", measure);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measure);
      Array.from(dialog.children).forEach((child) => {
        observer?.observe(child);
        Array.from(child.children).forEach((inner) => observer?.observe(inner));
      });
    }

    return () => {
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [active, dialogRef]);

  return isScrollable;
}
