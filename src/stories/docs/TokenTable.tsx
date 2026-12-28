import React, { useState } from "react";
import { ButtonIcon } from "../../components/ButtonIcon";
import { toHex, useTokens } from "./useTokens";
import "./docs.scss";

type Preview =
  | "color"
  | "typography"
  | "spacing"
  | "border-width"
  | "radius"
  | "shadow"
  | "none";

interface TokenTableProps {
  title: string;
  prefix: string;
  preview: Preview;
  usage?: Record<string, string>;
}

function TokenPreview({ name, preview }: { name: string; preview: Preview }) {
  const value = `var(${name})`;

  switch (preview) {
    case "color":
      return <span className="docs-swatch" style={{ background: value }} />;
    case "typography":
      return <span style={{ font: value }}>Zeroz</span>;
    case "spacing":
      return <span className="docs-spacing" style={{ width: value }} />;
    case "border-width":
      return <span className="docs-line" style={{ borderTopWidth: value }} />;
    case "radius":
      return <span className="docs-box" style={{ borderRadius: value }} />;
    case "shadow":
      return <span className="docs-elevation" style={{ boxShadow: value }} />;
    default:
      return null;
  }
}

export function TokenTable({
  title,
  prefix,
  preview,
  usage = {},
}: TokenTableProps) {
  const tokens = useTokens(prefix);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState("");
  const hasUsage = Object.keys(usage).length > 0;
  const hasPreview = preview !== "none";

  const copy = async (name: string) => {
    try {
      await navigator.clipboard.writeText(`var(${name})`);
      setCopied(name);
      setMessage(`${name} copiado`);
    } catch {
      setCopied("");
      setMessage("Não foi possível copiar. Selecione o nome e copie.");
    }
  };

  return (
    <section className="docs-section">
      <h2>{title}</h2>
      <div
        className="docs-table-scroll"
        role="region"
        aria-label={title}
        tabIndex={0}
      >
        <table className="docs-table">
          <thead>
            <tr>
              {hasPreview && <th scope="col">Exemplo</th>}
              <th scope="col">Token</th>
              <th scope="col">Valor</th>
              {hasUsage && <th scope="col">Uso</th>}
            </tr>
          </thead>
          <tbody>
            {tokens.map(({ name, value }) => (
              <tr key={name}>
                {hasPreview && (
                  <td aria-hidden="true">
                    <TokenPreview name={name} preview={preview} />
                  </td>
                )}
                <th scope="row">
                  <span className="docs-token-name">
                    <code>{name}</code>
                    <ButtonIcon
                      size="sm"
                      variant="secondary"
                      appearance="plain"
                      icon={copied === name ? "check" : "content_copy"}
                      aria-label={`Copiar ${name}`}
                      onClick={() => copy(name)}
                    />
                  </span>
                </th>
                <td className="docs-value">
                  {preview === "color" ? toHex(value) : value}
                </td>
                {hasUsage && <td>{usage[name.slice(prefix.length)] ?? "—"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="docs-status" role="status">
        {message}
      </p>
    </section>
  );
}
