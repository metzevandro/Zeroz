# 08 · Auditoria inicial

> Base: `design-system-zeroz@0.3.95` · Data: 2026-11-27
> Método: leitura do código-fonte + cálculo de contraste dos tokens. **Não foi feito teste manual com leitor de tela nem execução do Storybook**; itens marcados _validar_ dependem disso.
> Status: `Aberto` · `Em andamento` · `Resolvido` (atualize ao corrigir; não apague).

## Resumo

| Severidade | Qtde |
|---|---|
| Alta | 7 |
| Média | 8 |
| Baixa | 10 |

Pontos fortes confirmados: arquitetura de tokens em 3 camadas; tema claro/escuro e 2 marcas; anel de foco padronizado; `Input` com `label`/`htmlFor`; `Button` com `aria-busy`; `Breadcrumb` com `<nav>`; `InputSelect` com teclado e `role=listbox`; `Aside` com `role=dialog`; JSDoc e stories ricas; addon a11y e Chromatic instalados.

## Acessibilidade

| ID | Sev. | Problema | Evidência | WCAG | Correção sugerida | Status |
|---|---|---|---|---|---|---|
| A11Y-01 | Alta | `Modal` sem `role="dialog"`, `aria-modal`, `aria-labelledby`; sem trap de foco, sem `Esc`, sem devolver foco; fecha só por clique no backdrop | `Modal/Modal.tsx`, `ModalHeader.tsx` (nenhum `role/aria/keydown`) | 4.1.2, 2.1.1, 2.4.3 | Padrão em [03 §3](03-acessibilidade.md#3-padrões-aria-por-componente); considerar `<dialog>` nativo ou hook `useFocusTrap`; fechar com `Esc` | Resolvido |
| A11Y-02 | Alta | `Notification` não é anunciada por leitores de tela | `Notification.tsx` sem `role`/`aria-live` | 4.1.3 | `role="status"`/`"alert"` conforme `variant`; `aria-label` no botão fechar | Resolvido |
| A11Y-03 | Alta | `Tooltip` só abre com mouse; sem foco, sem `role="tooltip"`, sem `aria-describedby`, sem `Esc` | `Tooltip.tsx` (`onMouseEnter/Leave` apenas) | 1.4.13, 2.1.1, 4.1.2 | `onFocus/onBlur`, `aria-describedby`, `Esc`, hoverable | Em andamento |
| A11Y-04 | Alta | `Input`: erro sem `aria-invalid`/`aria-describedby`/`role`; toggle de senha é `<div onClick>` (sem teclado, papel ou nome) | `Input.tsx`; `InputIcon.tsx:37` | 3.3.1, 4.1.2, 2.1.1 | Padrão do TextArea + usar `<button type="button" aria-label="Mostrar senha" aria-pressed>` | Resolvido |
| A11Y-05 | Alta | Borda de campos com contraste insuficiente (claro 1,29:1; hover 2,67:1; escuro 1,64:1) | `colors.scss` (`border-default`) | 1.4.11 | Novo token `border-control` ≥ 3:1 ([03 §2](03-acessibilidade.md#2-contraste-medido-dos-tokens-fórmula-wcag-2x)) | Resolvido |
| A11Y-06 | Alta (_validar_) | `Icon` renderiza o nome do glifo como texto sem `aria-hidden`; leitores podem ler "plus", "search" junto ao rótulo | `Icon.tsx` (apenas `translate="no"`) | 1.1.1, 4.1.2 | `aria-hidden="true"` por padrão; prop `title` opcional para ícone informativo | Resolvido |
| A11Y-07 | Média | Texto `warning`/`success` sobre fundos `-light` no tema claro: 4,30:1 e 4,08:1 (inclui mensagem de erro do `Input`) | `Input.scss:45-47`; `colors.scss` | 1.4.3 | Laranja/verde 700 no texto: 5,76:1 e 5,42:1 | Resolvido |
| A11Y-08 | Média | `id="textarea-error"` fixo: duplica com várias instâncias | `TextArea.tsx:91,97` | 4.1.1/1.3.1 | `useId()` | Resolvido |
| A11Y-09 | Média | Nenhum `prefers-reduced-motion` no projeto | busca em `src/` (0 ocorrências) | 2.3.3 (AAA) / boa prática | Regra global em [02](02-fundamentos-visuais.md#movimento) | Resolvido |
| A11Y-10 | Média | `CardDropdown` cabeçalho clicável é `<div onClick>`; `DatePicker` fecha por overlay `div` (verificar teclado/`Esc`) | `CardDropdown.parts.tsx:21`; `DatePicker.tsx:106` | 2.1.1, 4.1.2 | `<button aria-expanded>`; `Esc` e foco | Resolvido |
| A11Y-11 | Média | `Loading`, `Skeleton`, `Progress` sem papel/estado anunciado (_validar_) | `Loading.tsx`, `Skeleton.tsx` | 4.1.2, 4.1.3 | `role="status"`; `aria-hidden` no Skeleton; `role="progressbar"` | Resolvido |
| A11Y-12 | Média | Gráficos dependem de cor; `chart-10` 1,73:1 e `chart-3` 2,71:1 no claro | `colors.scss` `chart` | 1.4.1, 1.4.11 | Rótulos/marcadores/padrões + tabela alternativa | Aberto |
| A11Y-13 | Baixa | Alvos pequenos: `ButtonIcon sm` 24 px; `Button sm` 32 px | `ButtonIcon.types.ts`, `Button.scss` | 2.5.8 (ok no AA) / 44 px recomendado | Aumentar área clicável em `pointer: coarse` | Aberto |
| A11Y-14 | Baixa (_validar_) | `DataTable`: sem `aria-sort`/`scope` aparente; `Sidebar`/`Header` sem landmarks `nav` | busca por `aria-sort`, `<th scope`, `<nav` | 1.3.1, 4.1.2 | Ver [03 §3](03-acessibilidade.md#3-padrões-aria-por-componente) | Resolvido |

## UI / Tokens

| ID | Sev. | Problema | Evidência | Correção | Status |
|---|---|---|---|---|---|
| UI-01 | Média | Valores literais (`rgba`, sombras inset) em `Button`, `Switch`, `Pagination` | `Button.scss`, `Switch.scss:64-103`, `Pagination.scss:15,53` | Criar tokens `--s-shadow-*` de botão/inset | Resolvido |
| UI-02 | Baixa | `caption` ≈11,2 px e `label-small` ≈12,6 px (abaixo de 12 px recomendados) | `typographies.scss` | Subir `caption` para ≥ 0,875× (≈12,25 px) | Aberto |
| UI-03 | Baixa | 13 `!important` (Switch 2, Pagination 2, DatePicker 1, ButtonIcon 3, Aside 2, Input 3) | `grep` em `components/**/*.scss` | Refatorar especificidade | Em andamento |
| UI-04 | Baixa | `transition: all` em 11 lugares; durações variam 0,01–0,5 s | `grep transition` | Propriedades específicas; tokens de duração | Resolvido |
| UI-05 | Baixa | Breakpoints dispersos (768/590/490/425/424) e `$breakpoint-mobile` duplicado | `Layout.scss`, `Savebar.scss` | `constants/breakpoints.scss` | Aberto |
| UI-06 | Baixa | Geração de variáveis duplicada em `styles.scss` (`:root`) e `tokens/tokens.scss` (`body`); a classe utilitária `.aleatory` com `!important` em `styles.scss` | arquivos citados | Unificar. O utilitário já foi removido | Em andamento |

## UX / API

| ID | Sev. | Problema | Evidência | Correção | Status |
|---|---|---|---|---|---|
| UX-01 | Alta | Falta token/variante **danger** e **info**: `warning` (laranja) serve a erro de validação, cautela e destruição; `Notification` só tem `primary/secondary/warning/success` | `colors.scss`, `Input.scss`, `Notification.types.ts` | Adicionar `danger` (vermelho 600/700) e `info` (azul) em tokens, `Button`, `Notification`, `Input` | Resolvido |
| API-01 | Média | `Button` descarta `aria-label` nativo: `{...rest}` vem antes de `aria-label={ariaLabel}`, sobrescrevendo-o com `undefined` | `Button.tsx` | Usar `aria-label={ariaLabel ?? rest["aria-label"]}`; depreciar `ariaLabel` | Resolvido |
| API-02 | Baixa | Nomes inconsistentes: `skeleton` (Input) × `isSkeleton` (Button); `hideModal` × `onClose` | tipos | Aliases + depreciação ([07 §3](07-processo-de-evolucao.md#3-versionamento-e-depreciação)) | Em andamento |
| API-03 | Baixa | README lista `DataPicker`; o componente é `DatePicker` | `README.md` | Corrigir nome | Resolvido |
| DOC-01 | Baixa | `addon-a11y` instalado, mas sem configuração para falhar CI; sem stylelint/scripts de contraste | `.storybook/main.ts`, `package.json` | Ver [06 §5](06-ia-no-design-system.md#5-verificação-automática-guardrails-recomendados) | Aberto |

## Revisão de padronização (2026-11-30)

Todos os componentes foram revisados contra os docs `ux-ui` (build, `tsc` e axe em 428 stories, exceto gráficos: 3 achados; 1 corrigido, 1 é estilo inline da story, 1 é rótulo de campo desabilitado, isento pela WCAG). **Não houve teste manual com leitor de tela.**

Itens abertos ou decisões pendentes encontrados na revisão:

| ID | Sev. | Item | Status |
|---|---|---|---|
| L10N-01 | Média | Textos visíveis padrão em inglês: DatePicker (meses, "Reset"/"Done"), Savebar/SavebarTrigger, InputSelect ("Select an option") | Aberto |
| A11Y-15 | Média | `RadioButton` sem grupo/setas (propor `RadioGroup`) | Resolvido com o `RadioGroup` |
| A11Y-16 | Média | `Notification` flutuante some em 5 s (2.2.1) | Aberto |
| A11Y-17 | Baixa | `TableList`/`DescriptionList` sem estrutura semântica; títulos fixos (`Page` h1, `EmptyState` h3) | Aberto |
| A11Y-18 | Baixa | `Tooltip`: conteúdo sem `pointer-events` não é hoverable (1.4.13) | Aberto |
| API-04 | Média | `Button`/`ButtonIcon` com `type="submit"` por padrão (usos internos agora explícitos `type="button"`) | Resolvido |
| API-05 | Baixa | `InputSelect` usa `disabled={disabled || error}` | Resolvido |
| UI-07 | Baixa | `Modal` usa `document.body` (SSR) | Resolvido |

> **Revisão de 2026-12-27:** os problemas de instalação e de comportamento encontrados ao testar o pacote publicado estão em [10 · Prontidão para uso](10-prontidao-para-uso.md).

## Ordem sugerida de ataque

1. **A11Y-01, 02, 03, 04** — overlays e campos (maior impacto em quem usa teclado/leitor de tela)
2. **A11Y-05 + A11Y-07** — tokens de contraste (uma mudança corrige vários componentes)
3. **UX-01** — `danger`/`info` (destrava erro/destruição corretos)
4. **API-01, A11Y-06, A11Y-08** — correções pequenas e de baixo risco
5. **A11Y-09** — `prefers-reduced-motion` global
6. Restante por severidade; automatizar guardrails (DOC-01)

## Script de contraste (reproduzível)

Cálculo WCAG: `L = 0.2126R + 0.7152G + 0.0722B` (canais linearizados); `razão = (L1+0,05)/(L2+0,05)`. Sugestão: manter um `scripts/contrast.mjs` que leia `colors.scss` e falhe o CI se algum par obrigatório cair abaixo do mínimo.
