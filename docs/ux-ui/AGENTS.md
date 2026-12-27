# AGENTS.md — Regras para IA no Design System Zeroz

> Copie este arquivo para a **raiz do repositório**. Detalhes em `docs/ux-ui/`.

## Stack
React 18/19 · TypeScript estrito · SCSS · Storybook 10 (a11y + Chromatic) · build `rollup -c`.

## Regras inegociáveis
1. Use **apenas** componentes de `src/components` e tokens CSS `--s-*` (`--b-*` só para marca).
2. **Proibido** valores literais de cor, espaçamento, raio, sombra ou fonte em SCSS/JSX. Falta um token? Proponha, não improvise.
3. Todo elemento interativo: nativo (`button`, `a`, `input`), operável por teclado e com `:focus-visible` (anel 2px, offset 2px, `--s-color-border-highlight`).
4. Nunca `<div onClick>` como controle. Nunca `outline: none` sem substituto.
5. Todo controle tem nome acessível; ícone decorativo é `aria-hidden`; só-ícone usa `ButtonIcon` + `aria-label`.
6. Formulários: `label` visível; erro com `aria-invalid` + `aria-describedby` + texto de correção; IDs via `useId`.
7. Mensagens dinâmicas: `role="status"` / `role="alert"`. Modal: `role="dialog"`, `aria-modal`, trap de foco, `Esc`, devolver foco.
8. Contraste: texto ≥ 4,5:1, UI ≥ 3:1, em claro **e** escuro, marcas `zeroz` e `whitelabel`.
9. Respeitar `prefers-reduced-motion`; animar propriedades específicas (não `all`).
10. Textos em **pt-BR**, claros, verbo+objeto; JSDoc em inglês, Storybook em pt-BR.

## Convenções
- Pasta do componente: `Nome.tsx`, `Nome.types.ts`, `Nome.scss`, `Nome.stories.tsx`, `index.ts`, `hooks/`, `utils/`, `subcomponents/`.
- Props: `variant` (`primary|secondary|success|warning|danger`), `size` (`sm|md`), booleanos `isX`, erro `error`+`textError`, callbacks `onX`.
- Classes kebab-case prefixadas pelo componente, com `zz-` na raiz; estado `is-*`; sem `!important`.
- Commits: `feat:`, `fix:`, `docs:`, `refactor:`.

## Fluxo de trabalho
1. Leia `docs/ux-ui/README.md` e os docs relevantes + `*.types.ts` e story do componente.
2. Implemente seguindo `docs/ux-ui/templates/novo-componente.md`.
3. Atualize **story, JSDoc e docs** no mesmo PR.
4. Rode `npm run build`; confira Storybook (a11y sem violações, claro/escuro).
5. No PR, preencha `docs/ux-ui/templates/pull-request-checklist.md`.
6. **Diga explicitamente o que não pôde verificar** (teclado, leitor de tela, contraste real). Nunca afirme "acessível" sem isso.

## Quando parar e perguntar
- Mudança que quebra a API pública (exige depreciação — ver `07-processo-de-evolucao.md`).
- Novo token, variante ou componente.
- Conflito entre estas regras e o pedido recebido.
