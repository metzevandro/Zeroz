import { useRef, useState, useEffect } from "react";

/**
 * Detecta se o elemento referenciado tem conteúdo
 * horizontalmente maior que sua largura visível.
 * Reavalia quando o elemento muda de tamanho e a cada renderização, já que colunas
 * novas alargam o conteúdo sem mudar o tamanho do elemento.
 */
export function useOverflowDetection() {
  const ref = useRef<HTMLDivElement>(null);
  const [isOverflowed, setIsOverflowed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const check = () => {
      setIsOverflowed(element.scrollWidth > element.clientWidth);
    };

    const observer = new ResizeObserver(check);
    observer.observe(element);
    check();

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const element = ref.current;
    if (element) setIsOverflowed(element.scrollWidth > element.clientWidth);
  });

  return { ref, isOverflowed };
}
