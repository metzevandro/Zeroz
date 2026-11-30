# 06 · IA no Design System

Objetivo: que a IA (assistentes de código, geradores de tela, revisores) **produza e revise interface usando o Zeroz**, com o mesmo rigor de UX/UI e acessibilidade de uma pessoa do time.

## 1. Princípios de uso da IA

1. **O DS é a fonte da verdade.** A IA usa componentes e tokens existentes; não inventa estilos.
2. **Acessibilidade é critério de aceite**, não sugestão.
3. **Humano aprova.** A IA propõe; pessoa revisa, testa com teclado/leitor de tela e decide.
4. **Rastreável.** Mudanças de padrão viram entrada em [09](09-registro-de-decisoes.md).
5. **Na dúvida, perguntar** ou registrar a suposição no PR.

## 2. Contexto que a IA deve receber (nesta ordem)

1. [`AGENTS.md`](AGENTS.md) (regras curtas, copiar para a raiz do repo)
2. [02 · Fundamentos](02-fundamentos-visuais.md) — tokens
3. [03 · Acessibilidade](03-acessibilidade.md)
4. [04 · Componentes](04-padroes-de-componente.md) e [05 · UX](05-padroes-de-ux.md)
5. O `*.types.ts` e a story do componente em questão (fonte da API)

## 3. Prompts-base

### Gerar uma tela/fluxo
```
Monte a tela "<nome>" usando APENAS componentes de design-system-zeroz e tokens --s-*.
Siga docs/ux-ui (05-padroes-de-ux e 03-acessibilidade).
Entregue: JSX, estados (carregando, vazio, erro), textos em pt-BR, e uma lista
de decisões/suposições. Não use cores, espaçamentos ou fontes literais.
Antes de finalizar, rode a checklist de 05 §10 e informe o que não pôde verificar.
```

### Criar/alterar um componente
```
Crie/altere o componente "<Nome>" seguindo docs/ux-ui/04-padroes-de-componente.md
e templates/novo-componente.md. Inclua: types com JSDoc, hooks/utils separados,
SCSS só com tokens, estados obrigatórios, story completa (pt-BR) e a11y (03 §3).
Liste o que precisa ser testado manualmente (teclado e leitor de tela).
```

### Revisar acessibilidade
```
Audite <arquivo/componente> contra docs/ux-ui/03-acessibilidade.md.
Para cada problema: ID, severidade, critério WCAG, evidência (arquivo:linha),
correção proposta em código. Separe "confirmado pelo código" de "precisa de teste manual".
```

### Auditar tokens
```
Procure em src/components valores literais (cores, px, sombras, !important) e
proponha o token equivalente de 02-fundamentos-visuais. Não invente tokens:
se faltar, proponha com justificativa e par de contraste calculado.
```

## 4. O que a IA pode e não pode fazer

| Pode, com revisão | Não pode |
|---|---|
| Gerar componentes/telas com o DS | Introduzir cores, fontes, sombras ou espaçamentos literais |
| Escrever stories, JSDoc, testes | Remover/ignorar foco visível, `aria-*` ou labels para "simplificar" |
| Propor correções de auditoria | Declarar "acessível" sem teste de teclado/leitor de tela |
| Calcular contraste e sugerir tokens | Alterar tokens existentes sem registro de decisão |
| Sugerir microcopy pt-BR | Fazer *breaking change* sem depreciação |
| Atualizar docs junto ao código | Inventar props/componentes que não existem |

## 5. Verificação automática (guardrails recomendados)

| Verificação | Ferramenta | Falha o CI? |
|---|---|---|
| Violações de acessibilidade em stories | `addon-a11y` (axe) | Sim |
| Valores literais de cor/px em `*.scss` | `stylelint` (`color-no-hex`, `declaration-property-value-disallowed-list`) | Sim |
| `!important` e `transition: all` | `stylelint` | Aviso |
| Contraste dos pares de tokens | script `scripts/contrast.py`/`.mjs` sobre `colors.scss` | Sim |
| Regressão visual | Chromatic (já configurado) | Sim |
| Tipos/build | `tsc`, `rollup -c` | Sim |
| Docs em dia | Checklist de PR ([templates](templates/pull-request-checklist.md)) | Revisão humana |

## 6. Evoluindo a integração (roadmap)

1. **Manifesto legível por máquina** (`components.json`): nome, props, variantes, a11y, "quando usar/evitar" — gerado das `*.types.ts` + stories.
2. **Tokens exportados em JSON** (ex.: Style Dictionary) para IA, Figma e código usarem a mesma fonte.
3. **Figma ↔ código:** mapear componentes com Code Connect (as stories já referenciam frames via `addon-designs`).
4. **Avaliação (evals):** conjunto fixo de prompts (telas-modelo) com critérios — mede se a IA respeita tokens/a11y a cada mudança de docs.
5. **Revisão automática no PR** com a checklist deste padrão.

## 7. Registro de qualidade da IA

Sempre que a IA errar um padrão, **corrija o documento** (não só o código): o erro revela regra ambígua. Anote em [09](09-registro-de-decisoes.md) (campo "Aprendizado").
