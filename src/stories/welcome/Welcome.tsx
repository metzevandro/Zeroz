import React from "react";
import packageInfo from "../../../package.json";
import { Card } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { Link } from "../../components/Link";
import { LINKS, storyPath } from "../docs/links";
import "../docs/docs.scss";

const EXAMPLE = `import { Button } from "design-system-zeroz";

export function Exemplo() {
  return <Button onClick={() => {}}>Salvar alterações</Button>;
}`;

const PROJECT = [
  {
    title: "Figma",
    description: "Componentes, tokens e telas no arquivo de design.",
    action: "Abrir o Figma",
    href: LINKS.figma,
  },
  {
    title: "GitHub",
    description: "Código-fonte, histórico de mudanças e contribuições.",
    action: "Abrir o GitHub",
    href: LINKS.repository,
  },
  {
    title: "npm",
    description: "Pacote publicado, pronto para instalar.",
    action: "Abrir o npm",
    href: LINKS.npm,
  },
];

export function Welcome() {
  return (
    <div className="zz-docs">
      <header className="docs-header">
        <h1>Boas-vindas ao Zeroz</h1>
        <p>
          Biblioteca de componentes React com tokens de cor, tipografia e
          espaçamento, tema escuro e troca de marca.
        </p>
        <Badge type="light" variant="primary" label={`Versão ${packageInfo.version}`}></Badge>
      </header>

      <section className="docs-section">
        <h2>Projeto</h2>
        <div className="docs-cards">
          {PROJECT.map(({ title, description, action, href }) => (
            <Card key={title}>
              <Card.Header>
                <h3>{title}</h3>
                <p>{description}</p>
              </Card.Header>
              <Card.Content>
                <Link href={href} target="_blank">
                  {action}
                </Link>
              </Card.Content>
            </Card>
          ))}
        </div>
      </section>

      <section className="docs-section">
        <h2>Instalar e usar</h2>
        <pre className="docs-code" tabIndex={0} aria-label="Instalação">
          <code>npm install design-system-zeroz</code>
        </pre>
        <pre className="docs-code" tabIndex={0} aria-label="Exemplo de uso">
          <code>{EXAMPLE}</code>
        </pre>
        <p>
          Os estilos vêm junto com o componente. Não precisa configurar nada.
        </p>
      </section>

      <section className="docs-section">
        <h2>Continue por aqui</h2>
        <ul className="docs-list">
          <li>
            <Link href={storyPath("tokens-visao-geral")} target="_top">
              Conhecer os tokens
            </Link>
          </li>
          <li>
            <Link href={storyPath("components-button")} target="_top">
              Ver os componentes
            </Link>
          </li>
          <li>
            <Link href={LINKS.guide} target="_blank">
              Ler o guia de uso
            </Link>
          </li>
          <li>
            <Link href={LINKS.changelog} target="_blank">
              Ver o que mudou
            </Link>
          </li>
          <li>
            <Link href={LINKS.issues} target="_blank">
              Relatar um problema
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
