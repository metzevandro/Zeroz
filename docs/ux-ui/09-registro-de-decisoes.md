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
- **Data:** 2026-11-27 · **Status:** Aprovada e implementada em 2026-12-27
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

### ADR-011 · Estilos entregues junto com os componentes
- **Data:** 2026-12-27 · **Status:** Observada (implementada)
- **Contexto:** importar o CSS à mão falhava na 0.3.96 e era o primeiro obstáculo de quem instala.
- **Decisão:** o build gera `dist/auto/`, usado pelos empacotadores, que importa `styles.css` e reexporta o componente. Node recebe os arquivos sem CSS. Os arquivos com componentes levam `"use client"`. A marca `zeroz` passa a ser o padrão.
- **Consequências:** o CSS inteiro (cerca de 15 kB comprimidos) entra mesmo com um só componente.

### ADR-012 · Classes com prefixo `zz-` e reset opcional
- **Data:** 2026-12-27 · **Status:** Aprovada e implementada
- **Contexto:** o pacote zerava margens da página inteira e usava nomes como `.button` e `.loading`, que colidiam com o CSS de quem instala.
- **Decisão:** classes raiz e `@keyframes` levam `zz-`. O reset vale só dentro dos componentes. O reset global vira `design-system-zeroz/reset.css`.
- **Consequências:** quem sobrescrevia as classes antigas precisa trocar o nome. Fora dos componentes, títulos e parágrafos voltam ao estilo do navegador sem o `reset.css`.

### ADR-013 · Valor recebido manda no componente
- **Data:** 2026-12-27 · **Status:** Aprovada e implementada
- **Contexto:** `Checkbox`, `Switch`, `RadioButton` e `Tag` mudavam sozinhos e ficavam diferentes do estado do projeto.
- **Decisão:** com `checked`, o componente mostra sempre o valor recebido. `Tag` só some quando o pai a remove. `DatePicker` sem `value` começa vazio.
- **Consequências:** passar `checked` sem atualizar no `onChange` trava o controle.

### ADR-014 · Nomes únicos de callback e de erro
- **Data:** 2026-12-27 · **Status:** Aprovada e implementada
- **Decisão:** `onChange`, `onClose` e `textError` em todos. Os nomes antigos (`modelValue`, `onUpdate`, `hideModal`, `toggleAside`, `errorMessage`) funcionam com aviso no console até a `1.0.0`.

### ADR-015 · Padrões do `Button` e componente `RadioGroup`
- **Data:** 2026-12-27 · **Status:** Aprovada e implementada
- **Decisão:** `Button` e `ButtonIcon` com `type="button"`; `Button` com a largura do conteúdo e `isFullWidth`. `RadioGroup` usa `<input type="radio">` nativo, o que dá setas e envio de formulário sem código próprio.

### ADR-016 · `dist` fora do Git
- **Data:** 2026-12-27 · **Status:** Aprovada e implementada
- **Decisão:** `dist` é gerado por `prepublishOnly` ao publicar.
- **Consequências:** instalar direto do repositório Git deixa de funcionar; use o npm.


## Aprendizados para os docs/IA
_(Registre aqui quando uma IA ou pessoa errou por ambiguidade de regra e o que foi esclarecido.)_
