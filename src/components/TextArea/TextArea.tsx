import React, { forwardRef, useId } from "react";

import type { TextAreaProps } from "./TextArea.types";

import "./TextArea.scss";
import { useTextArea } from "./hooks/useTextArea";
import { resolveTextAreaContainerClass } from "./utils/resolveTextAreaContainerClass";

/**
 * ## TextArea
 *
 * Campo de texto multilinha para entrada de conteúdo extenso.
 * Suporta estados de erro, desabilitado e sincronização com valor externo.
 *
 * ### Quando usar
 * - Coleta de textos longos: descrições, comentários, observações
 * - Formulários que requerem mais de uma linha de input
 *
 * ### Quando não usar
 * - Inputs de linha única → use `Input` ou `TextField`
 * - Conteúdo somente leitura → considere `ReadOnlyText`
 *
 * @example
 * // Uso básico
 * <TextArea label="Descrição" placeholder="Digite aqui..." />
 *
 * @example
 * // Com estado de erro
 * <TextArea
 *   label="Comentário"
 *   placeholder="Digite seu comentário"
 *   error
 *   errorText="Campo obrigatório"
 * />
 *
 * @example
 * // Controlado externamente
 * const [text, setText] = useState("");
 * <TextArea
 *   label="Notas"
 *   placeholder="Adicione notas..."
 *   value={text}
 *   onChange={(e) => setText(e.target.value)}
 * />
 */
const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      label,
      placeholder,
      value = "",
      disabled = false,
      error = false,
      errorText = "",
      textError,
      onChange,
      ...rest
    },
    forwardedRef,
  ) => {
    const {
      internalValue,
      textareaRef,
      handleChange,
      handleContainerClick,
      handleContainerKeyDown,
    } = useTextArea({ value, onChange });

    const resolvedRef =
      (forwardedRef as React.RefObject<HTMLTextAreaElement>) ?? textareaRef;

    const generatedId = useId();
    const textareaId = rest.id ?? generatedId;
    const errorId = `${textareaId}-error`;
    const message = textError ?? errorText;

    const containerClass = resolveTextAreaContainerClass(disabled, error);
    const showError = error && !disabled;

    return (
      <div className="text-area-root">
        {label && (
          <label className="text-area-label" htmlFor={textareaId}>
            {label}
          </label>
        )}

        <div
          role="group"
          className={containerClass}
          onClick={handleContainerClick}
          onKeyDown={handleContainerKeyDown}
        >
          <textarea
            ref={resolvedRef}
            id={textareaId}
            placeholder={placeholder}
            disabled={disabled}
            value={internalValue}
            onChange={handleChange}
            aria-invalid={showError}
            aria-describedby={showError ? errorId : undefined}
            {...rest}
          />
        </div>

        {showError && (
          <p id={errorId} className="description" role="alert">
            {message}
          </p>
        )}
      </div>
    );
  },
);

TextArea.displayName = "TextArea";

export default TextArea;
