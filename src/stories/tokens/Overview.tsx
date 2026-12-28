import React from "react";
import { Link } from "../../components/Link";
import { DocsPage } from "../docs/DocsPage";
import { LINKS, storyPath } from "../docs/links";

const PAGES = [
  ["tokens-cores", "Cores"],
  ["tokens-tipografia", "Tipografia"],
  ["tokens-espacamento", "Espaçamento"],
  ["tokens-bordas", "Bordas e raios"],
  ["tokens-sombras", "Sombras"],
];

const USAGE = `.resumo {
  padding: var(--s-spacing-small);
  border-radius: var(--s-border-radius-medium);
  background-color: var(--s-color-fill-default);
  color: var(--s-color-content-default);
  font: var(--s-typography-paragraph-regular);
}`;

const THEME = `<html lang="pt-BR" data-company="whitelabel" data-theme="dark">`;

export function Overview() {
  return (
    <DocsPage
      title="Tokens"
      description="Tokens são variáveis CSS com nome de função, não de valor. Quem usa o token acompanha o tema e a marca sem mudar o código."
    >
      <section className="docs-section">
        <h2>Como usar</h2>
        <pre className="docs-code" tabIndex={0} aria-label="Exemplo de uso">
          <code>{USAGE}</code>
        </pre>
        <ul className="docs-list">
          <li>
            Use os tokens <code>--s-*</code>. Os <code>--b-*</code> definem a
            marca e alimentam os tokens de destaque.
          </li>
          <li>Não escreva cor, espaçamento, raio, sombra ou fonte à mão.</li>
          <li>Escolha pelo uso, não pela aparência no tema claro.</li>
        </ul>
      </section>

      <section className="docs-section">
        <h2>Tema e marca</h2>
        <pre className="docs-code" tabIndex={0} aria-label="Tema e marca">
          <code>{THEME}</code>
        </pre>
        <ul className="docs-list">
          <li>
            <code>data-theme="dark"</code> ativa o tema escuro. Sem ele, vale o
            claro.
          </li>
          <li>
            <code>data-company</code> aceita <code>zeroz</code> ou{" "}
            <code>whitelabel</code>.
          </li>
          <li>
            Para usar as cores da sua empresa, leia o{" "}
            <Link href={LINKS.brandGuide} target="_blank">
              guia de identidade visual
            </Link>
            .
          </li>
        </ul>
        <p>
          Troque o tema e a marca na barra do Storybook: as tabelas mostram os
          valores em uso.
        </p>
      </section>

      <section className="docs-section">
        <h2>Famílias</h2>
        <ul className="docs-list">
          {PAGES.map(([id, label]) => (
            <li key={id}>
              <Link href={storyPath(id)} target="_top">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </DocsPage>
  );
}
