import React from "react";
import { Link } from "../../components/Link";
import { LINKS } from "./links";
import "./docs.scss";

interface DocsPageProps {
  title: string;
  description: string;
  figma?: string;
  children: React.ReactNode;
}

export function DocsPage({
  title,
  description,
  figma = LINKS.figma,
  children,
}: DocsPageProps) {
  return (
    <div className="zz-docs">
      <header className="docs-header">
        <h1>{title}</h1>
        <p>{description}</p>
        <nav className="docs-links" aria-label="Fontes">
          <Link href={figma} target="_blank">
            Abrir no Figma
          </Link>
          <Link href={LINKS.tokensSource} target="_blank">
            Ver código no GitHub
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
