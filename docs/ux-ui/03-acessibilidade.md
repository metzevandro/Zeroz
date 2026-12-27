# 03 · Acessibilidade

**Meta normativa:** WCAG 2.2 nível **AA** em todos os componentes e telas. Onde AAA for barato, adote.

Estado atual: o DS já tem boas bases (`:focus-visible` padronizado, `label`↔`input`, `aria-busy`, `aria-current`, `Breadcrumb` com `<nav>`, `InputSelect` com teclado), mas há lacunas reais — veja [08-auditoria-inicial.md](08-auditoria-inicial.md).

## 1. Regras por tema

### Teclado (2.1.1, 2.1.2, 2.4.3, 2.4.7, 2.4.11)
- Todo controle é alcançável e operável por teclado, na ordem visual/lógica.
- Use elementos nativos (`<button>`, `<a href>`, `<input>`). **Nunca** `<div onClick>` como controle.
- Se precisar de widget custom, implemente o padrão de teclado do [APG da W3C](https://www.w3.org/WAI/ARIA/apg/patterns/).
- Foco sempre visível (padrão em [02](02-fundamentos-visuais.md#foco-padrão-único)) e **não obstruído** por barras fixas (`Savebar`, `Header`) — use `scroll-padding`.
- Sem armadilhas de foco, exceto em modais (onde o foco é **contido** e devolvido ao fechar).

### Nome, papel e valor (4.1.2)
- Todo controle tem nome acessível: texto visível, `aria-label` ou `aria-labelledby`.
- Controle só-ícone → `ButtonIcon` + `aria-label` obrigatório.
- O nome acessível deve **conter** o texto visível (2.5.3).
- Estados via ARIA: `aria-expanded`, `aria-selected`, `aria-current`, `aria-checked`, `aria-busy`, `aria-invalid`, `aria-disabled`.

### Cor e contraste (1.4.1, 1.4.3, 1.4.11)
- Texto normal ≥ **4,5:1**; texto grande (≥ 24 px, ou ≥ 18,66 px em negrito) ≥ **3:1**.
- Componentes de UI e partes de gráficos necessárias para entendimento ≥ **3:1** contra o fundo adjacente — **inclui a borda de campos de formulário**.
- Informação nunca só por cor.
- Desabilitado é isento de contraste, mas deve continuar **legível e distinguível**.

### Formulários (1.3.1, 3.3.1, 3.3.2, 3.3.3)
- Todo campo tem `<label>` visível (placeholder não é label).
- Erro: `aria-invalid="true"` + mensagem ligada por `aria-describedby` + texto que diz **o que corrigir**; não dependa de cor.
- IDs únicos (`useId`), nunca fixos.
- Campos obrigatórios indicados em texto, não só com `*` colorido; use `autocomplete` adequado (1.3.5).
- Não apague o que o usuário digitou ao falhar a validação.

### Mensagens de status (4.1.3)
- Toast/`Notification`/resultado de busca/carregamento concluído são anunciados sem mover o foco:
  - informativo → `role="status"` (`aria-live="polite"`)
  - erro/urgente → `role="alert"` (`aria-live="assertive"`)
- O container live deve existir no DOM **antes** do conteúdo mudar.
- Notificações temporárias precisam de tempo suficiente (ou pausa) e de fechamento por teclado.

### Overlays: Modal, Aside, Dropdown, Tooltip (1.4.13, 2.1.2)
Ver padrões ARIA completos na seção 3.

### Movimento (2.2.2, 2.3.1, 2.3.3)
- Respeitar `prefers-reduced-motion`. Sem flashes > 3/s. Auto-movimento > 5 s com pausa.

### Alvos de toque (2.5.8)
- Mínimo AA: **24 × 24 px** (espaçamento incluído). Recomendado em mobile: **44 × 44 px**.
- Hoje: `Button` sm 32 px · md 40 px · `ButtonIcon` sm 24 px (no limite — evite em mobile).

### Imagens e ícones (1.1.1)
- `Image` exige `alt` (vazio `alt=""` quando decorativa).
- Ícone decorativo: `aria-hidden="true"`. Ícone com significado isolado: nome acessível no controle pai.

### Gráficos
- Forneça alternativa textual/tabular dos dados.
- Diferencie séries por rótulo/marcador/padrão além de cor.
- Séries com baixa razão contra o fundo (ex.: `chart-10` amarelo 1,73:1 no claro; `chart-3` teal 2,71:1) não devem carregar sozinhas a informação.

### Texto e reflow (1.4.4, 1.4.10, 1.4.12)
- Usa `rem`; funciona a 200% de zoom, 320 px de largura e com espaçamento de texto ampliado.

### Autenticação (3.3.8) e redundância (3.3.7)
- Campos de senha permitem colar e gerenciadores de senha; não peça de novo dados já informados na mesma sessão.

## 2. Contraste medido dos tokens (fórmula WCAG 2.x)

Cálculo feito a partir dos valores reais de `colors.scss`.

### Texto (mín. 4,5:1)

| Par | Tema | Razão | Status |
|---|---|---|---|
| `content-default` / fundo | claro | 18,24 | ✅ |
| `content-light` e `placeholder` / fundo | claro | 5,13 | ✅ |
| `content-on-color` / `fill-highlight` (roxo 600) | ambos | 5,38 | ✅ |
| `content-on-color` / `fill-highlight-hover` | claro | 6,98 | ✅ |
| `content-on-color` / `fill-success` (verde 600) | ambos | 4,53 | ✅ (limite) |
| `content-on-color` / `fill-warning` (laranja 600) | ambos | 4,82 | ✅ |
| `content-highlight` / fundo | claro 5,38 · escuro 6,90 | ✅ |
| `content-success` / fundo | claro | 4,53 | ✅ (limite) |
| `content-warning` / fundo | claro | 4,82 | ✅ |
| **`content-warning` / `fill-warning-light`** | claro | **4,30** | ❌ |
| **`content-success` / `fill-success-light`** | claro | **4,08** | ❌ |
| `content-default` / fundo | escuro | 17,14 | ✅ |
| `content-light` / fundo | escuro | 11,75 | ✅ |
| `content-success` / `fill-success-light` | escuro | 8,09 | ✅ |
| `content-warning` / `fill-warning-light` | escuro | 8,16 | ✅ |
| `content-on-color` / `fill-danger` (vermelho 600) | ambos | 4,82 | ✅ |
| `content-on-color` / `fill-info` (azul 600) | ambos | 5,33 | ✅ |
| `content-danger` / fundo | claro 6,48 · escuro 12,60 | ✅ |
| `content-danger` / `fill-danger-light` | claro 5,75 · escuro 6,90 | ✅ |
| `content-info` / `fill-info-light` | claro 6,22 · escuro 8,43 | ✅ |
| `content-disable` / `fill-disable` | claro 2,07 · escuro 1,54 | — | isento (desabilitado) |

### Não-texto (mín. 3:1)

| Par | Tema | Razão | Status |
|---|---|---|---|
| Anel de foco (`border-highlight`) / fundo | claro 5,38 · escuro 6,90 | ✅ |
| `border-danger` / fundo (campo com erro) | claro 4,82 · escuro 3,78 | ✅ |
| **`border-default` / fundo** (bordas de campos) | claro | **1,29** | ❌ |
| **`border-default-hover` / fundo** | claro | **2,67** | ❌ |
| **`border-default` / fundo** | escuro | **1,64** | ❌ |
| `border-default-hover` / fundo | escuro | 3,55 | ✅ |

> Bordas **decorativas** (divisor de card) podem ficar abaixo de 3:1. Bordas que **identificam** um controle (Input, Select, Checkbox, Radio, Switch, TextArea) não.

### Correções sugeridas (já calculadas)

| Problema | Correção | Resultado |
|---|---|---|
| Texto warning em fundo claro | `content-warning` (claro, sobre `-light`) → laranja **700** `#a93800` | 5,76:1 |
| Texto success em fundo claro | `content-success` (claro, sobre `-light`) → verde **700** `#007400` | 5,42:1 |
| Borda de controles (claro) | `border-control` novo token ≈ `#7f8796` (entre neutral 400 e 500) ou neutral 500 `#666e7d` | 3,62 / 5,13:1 |
| Borda de controles (escuro) | neutral 500 `#666e7d` | 3,55:1 |

## 3. Padrões ARIA por componente

### Modal (`role="dialog"`)
```tsx
<div role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descId}>
```
Obrigatório: foco inicial dentro do modal; **trap** de foco; `Esc` fecha (quando `dismissible`); ao fechar, devolve foco ao gatilho; conteúdo atrás fica `inert`; bloqueia rolagem do fundo.

### Aside (painel lateral)
Já usa `role="dialog"` + `aria-modal="true"`. Aplicar o mesmo comportamento de foco/`Esc` do Modal.

### Notification
`role="status"` (info/sucesso) ou `role="alert"` (erro/warning urgente). Botão de fechar com `aria-label="Fechar notificação"`.

### Tooltip
```tsx
<button aria-describedby={tipId}>…</button>
<div role="tooltip" id={tipId}>Texto</div>
```
Aparece com **hover e foco**; `Esc` dispensa; permanece ao mover o mouse sobre ele (1.4.13). Nunca coloque informação essencial só em tooltip nem elementos interativos dentro dele.

### Input / TextArea / InputNumber / InputTime
```tsx
<input id={id} aria-invalid={error} aria-describedby={error ? `${id}-error` : undefined} />
<p id={`${id}-error`} role="alert">{textError}</p>
```

### Tabs
`role="tablist" › role="tab" (aria-selected, aria-controls) › role="tabpanel" (aria-labelledby)`; setas ←/→ movem, `Home/End`, apenas a aba ativa tem `tabIndex=0`.

### InputSelect / Dropdown
Gatilho: `aria-haspopup="listbox"`, `aria-expanded`; lista: `role="listbox"` › `role="option"` com `aria-selected`; setas navegam, `Enter/Espaço` selecionam, `Esc` fecha e devolve foco.

### DataTable
`<table>` nativa; `<th scope="col|row">`; coluna ordenável com `aria-sort="ascending|descending|none"` e botão no cabeçalho; paginação com `<nav aria-label="Paginação">` e `aria-current="page"`.

### Sidebar / Header / Breadcrumb
`<nav aria-label="Principal">`, `<header>`, `<main>`, `<aside>`; item atual com `aria-current="page"`; `Breadcrumb` já usa `<nav aria-label="Breadcrumb">`.

### Loading / Skeleton / Progress
- `Loading`: `role="status"` + texto (`message`) acessível.
- `Skeleton`: `aria-hidden="true"`; o contêiner pai recebe `aria-busy="true"`.
- `Progress`: `role="progressbar"` + `aria-valuenow/min/max` + nome.

### Switch / Checkbox / RadioButton
Nativos ou com `role="switch|checkbox|radio"` + `aria-checked`; label clicável; grupos de rádio em `role="radiogroup"` com `aria-labelledby`.

## 4. Como testar (obrigatório antes de publicar)

| Camada | Ferramenta | Quando |
|---|---|---|
| Automática | `@storybook/addon-a11y` (axe) — já instalado | A cada story; **configure para falhar o CI** (`parameters.a11y.test = "error"`; confirme a chave na doc da sua versão do Storybook) |
| Teclado | Percorrer com Tab, Shift+Tab, setas, Enter, Espaço, Esc | Todo componente interativo |
| Leitor de tela | NVDA + Firefox/Chrome (Windows), VoiceOver + Safari (macOS/iOS), TalkBack (Android) | Componentes novos ou com ARIA complexo |
| Zoom/Reflow | 200% de zoom e janela de 320 px | Layouts e páginas |
| Contraste | Script de tokens (ver 08) + DevTools | Ao mudar qualquer token de cor |
| Preferências | `prefers-reduced-motion`, `forced-colors` (alto contraste), `prefers-color-scheme` | Releases |

> A ferramenta automática só encontra ~30–40% dos problemas. **Teclado + leitor de tela são insubstituíveis.**

## 5. Definição de pronto de acessibilidade (por componente)

- [ ] Operável só com teclado, com ordem lógica e foco visível
- [ ] Nome, papel e estados corretos (testado com leitor de tela)
- [ ] Contraste de texto ≥ 4,5:1 e de UI ≥ 3:1, nos temas claro **e** escuro, nas 2 marcas
- [ ] Estados (hover/foco/disabled/erro/loading) não dependem só de cor
- [ ] `prefers-reduced-motion` respeitado
- [ ] Alvo ≥ 24 px (≥ 44 px no mobile)
- [ ] Story de teclado/a11y e zero violações no addon
- [ ] Documentado em "Acessibilidade" no Storybook
