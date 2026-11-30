# 09 · Registro de decisões

Log curto (ADR leve) das decisões de UX/UI. **Nunca apague**: se mudar de ideia, crie nova entrada que substitui a anterior.

Status: `Observada` (já é assim no código) · `Proposta` (aguarda aprovação) · `Aprovada` · `Substituída`.

## Modelo

```
### ADR-NNN · Título
- Data / Status / Autor
- Contexto: problema e restrições
- Decisão: o que foi escolhido
- Alternativas: o que foi descartado e por quê
- Consequências: impacto, migração, riscos
- Aprendizado (opcional): o que ajustar nos docs/IA
```

## Decisões

### ADR-001 · Tokens em 3 camadas com variáveis CSS
- **Data:** 2026-11-27 · **Status:** Observada
- **Contexto:** Necessidade de temas (claro/escuro) e marcas sem duplicar CSS.
- **Decisão:** primitivos (`$p-*`) → semânticos (`--s-*`) → componentes; marca via `--b-*` e `[data-company]`; tema via `[data-theme="dark"]`.
- **Consequências:** componentes não conhecem tema/marca; trocar valores não exige tocar nos componentes.

### ADR-002 · Foco visível padronizado
- **Data:** 2026-11-27 · **Status:** Observada
- **Decisão:** `:focus-visible` com contorno de 2 px, offset 2 px, `--s-color-border-highlight`.
- **Consequências:** contraste ≥ 5,38:1 (claro) e 6,90:1 (escuro). Obrigatório para novos componentes.

### ADR-003 · Escala de variantes e tamanhos
- **Data:** 2026-11-27 · **Status:** Observada
- **Decisão:** variantes `primary/secondary/success/warning`; tamanhos `sm` (32 px) e `md` (40 px).
- **Consequências:** consistência entre `Button`, `ButtonIcon`, `Notification`. Ver ADR-006 para `danger`.

### ADR-004 · WCAG 2.2 AA como baseline
- **Data:** 2026-11-27 · **Status:** Proposta _(aprovar)_
- **Decisão:** todo componente e tela deve cumprir WCAG 2.2 AA; `addon-a11y` falha o CI; teste de teclado e leitor de tela obrigatório para componentes novos.
- **Consequências:** resolver itens Alta de [08](08-auditoria-inicial.md) antes de `1.0.0`.

### ADR-005 · Token `border-control` para bordas de campos
- **Data:** 2026-11-27 · **Status:** Proposta _(aprovar)_ — **aplicada no código em 2026-11-30** (Input, TextArea, InputNumber/Search/Select, Checkbox, RadioButton, Switch); falta aprovação formal
- **Contexto:** `border-default` tem 1,29:1 (claro) e 1,64:1 (escuro).
- **Decisão:** criar `--s-color-border-control` (≈3,6:1 claro; neutral 500 no escuro) para Input, Select, Checkbox, Radio, Switch; manter `border-default` para divisores.
- **Alternativas:** escurecer `border-default` (afeta cards/divisores, visual pesado).

### ADR-006 · Semânticas `danger` e `info`
- **Data:** 2026-11-27 · **Status:** Proposta _(aprovar)_
- **Contexto:** `warning` cobre erro, cautela e destruição.
- **Decisão:** novos tokens `fill/border/content-danger` (vermelho) e `-info` (azul) com `-hover`/`-light`; novas variantes `danger` em `Button`/`ButtonIcon`/`Notification` e `info` em `Notification`; `error` do `Input` passa a usar `danger`.
- **Consequências:** mudança visual no erro de campos → anunciar no changelog; `warning` continua válido para cautela.

### ADR-007 · Idiomas da documentação
- **Data:** 2026-11-27 · **Status:** Observada
- **Decisão:** JSDoc em inglês; Storybook, docs de UX e microcopy em pt-BR.

### ADR-008 · Hook `useFocusTrap` para sobreposições
- **Data:** 2026-11-30 · **Status:** Observada (implementada)
- **Decisão:** `Modal` e `Aside` usam `useFocusTrap` (foco inicial, Tab preso, `Esc`, trava de scroll com contagem, devolução de foco).

### ADR-009 · Compatibilidade na padronização de API
- **Data:** 2026-11-30 · **Status:** Observada (implementada)
- **Decisão:** `isSkeleton` passa a ser o nome preferido (`skeleton` mantido); `textError` sobre `errorText`; rótulos acessíveis em pt-BR sobrescrevíveis (`closeLabel`, `menuLabel`, `ariaLabel`...). `Icon` é `aria-hidden` por padrão (`title` para informativo). Sem breaking change.

### ADR-010 · Tokens de sombra de bisel e superfície
- **Data:** 2026-11-30 · **Status:** Observada (implementada)
- **Decisão:** `--s-shadow-edge`, `-bevel`, `-sticky`, `-indicator`, `-sheet` substituem literais; `transition: all` removido; `prefers-reduced-motion` global.

## Aprendizados para os docs/IA
_(Registre aqui quando uma IA ou pessoa errou por ambiguidade de regra e o que foi esclarecido.)_
