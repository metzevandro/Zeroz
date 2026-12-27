# 04 · Padrões de componente

> Derivado de `Button`, `Input`, `Modal`, `Notification` e do restante de `src/components`.

## 1. Estrutura de pastas (Observado — manter)

```
src/components/Nome/
├── Nome.tsx              # componente (forwardRef quando renderiza elemento nativo)
├── Nome.types.ts         # props + tipos exportados, com JSDoc em cada prop
├── Nome.scss             # estilos (só tokens --s-*)
├── Nome.stories.tsx      # Storybook (autodocs)
├── index.ts              # exporta { Nome } e tipos
├── hooks/                # useNome.ts — lógica/estado/efeitos
├── utils/                # nome.utils.ts — funções puras (ex.: buildButtonClassName)
└── subcomponents/        # partes internas ou compostas (CardHeader, ModalHeader…)
```

Regras
- **Lógica fora do JSX:** estado/efeitos em `hooks/`, montagem de classes e cálculos em `utils/`.
- Cada componente é exportado também por caminho próprio (`design-system-zeroz/Button`) — veja `exports` no `package.json`.
- Componentes novos entram em `src/index.ts` **e** na tabela do `README` principal.

## 2. Convenção de API (props)

| Tema | Padrão |
|---|---|
| Elemento nativo | Estenda os atributos nativos (`extends React.ButtonHTMLAttributes<…>`) e repasse `...rest` |
| Variantes semânticas | `variant`: `"primary" \| "secondary" \| "success" \| "warning" \| "danger"` (+ `"info"` em `Badge` e `Notification`, `"on-color"` em `ButtonIcon`) |
| Tamanhos | `size`: `"sm" \| "md"` (e `"lg"` apenas em `Icon`) |
| Estados booleanos | Prefixo `is`: `isLoading`, `isSkeleton`, `isOpen`, `isExiting` |
| Erro de formulário | `error: boolean` + `textError: string` |
| Ref | `forwardRef` (elemento raiz) ou `inputRef` quando o campo está dentro de um wrapper |
| Ícones | `icon: string` (nome Material Symbol) + `fillIcon`/`fill` |
| Callbacks | `onX` (`onClose`, `onChange`). Evite verbos soltos como `hideModal` |
| Valor controlado | Com valor recebido, mostrar **sempre** o recebido, sem cópia em estado interno |
| Nome antigo | Manter funcionando, com `@deprecated` e `warnDeprecated(...)` de `src/utils` |
| Acessibilidade | Prefira os atributos nativos `aria-*`; props só quando agregam comportamento |
| Slots | `content`, `footer`, `actions` como `ReactNode` ou subcomponentes (`ContentModal`) |
| Padrões | Valor padrão explícito e documentado (`@default`) |

> ⚠ Inconsistências atuais a corrigir de forma **compatível** (aliases + depreciação): `skeleton` (Input) × `isSkeleton` (Button); `ariaLabel` (Button) × `aria-label` nativo. Ver [08 · API-01/02/03](08-auditoria-inicial.md).

## 3. Estados obrigatórios

Todo componente interativo implementa e documenta:

| Estado | Regra visual | Regra de acessibilidade |
|---|---|---|
| Padrão | Tokens base | — |
| Hover | `fill-*-hover` / `border-default-hover` | Não carrega informação exclusiva |
| Foco | Anel padrão (2 px, offset 2 px) via `:focus-visible` | Visível em ambos os temas |
| Ativo/Pressionado | Leve escurecimento | — |
| Desabilitado | `fill-disable` + `content-disable` + `opacity` | `disabled` nativo; evite `aria-disabled` redundante |
| Carregando | `isLoading`: spinner, bloqueia ação | `aria-busy="true"`; não perde foco |
| Esqueleto | `isSkeleton`: `Skeleton` do **mesmo tamanho** | Oculto de leitores de tela |
| Erro | `error` + `textError`, ícone/texto + cor | `aria-invalid` + `aria-describedby` |
| Selecionado | `fill`/`border-highlight` | `aria-selected`/`aria-checked`/`aria-current` |
| Vazio | `EmptyState` | Título + descrição + ação |

## 4. Regras de estilo (SCSS)

**Normativo**
- Apenas `var(--s-*)`. Cores, sombras, raios, espaçamentos e tipografia **sempre** por token.
- Classes em **kebab-case**, prefixadas pelo componente. A classe raiz começa com `zz-` (`.zz-input-root`, `.zz-tooltip-container`) e as internas ficam aninhadas nela (`.modal-header`). `@keyframes` também levam `zz-`.
- Todo elemento raiz precisa da classe `zz-`: é ela que aplica o reset do Zeroz dentro do componente.
- Variante/tamanho = classe modificadora no mesmo elemento (`.zz-button.primary.sm`); **estado** = `is-*` (`.is-loading`); evite misturar `--disabled` (BEM) com `is-*` — padronize em `is-*`.
- Estados de pseudo-classe: `:hover`, `:focus-visible`, `:disabled`, `:active`.
- Evite `!important` e `transition: all`.
- Breakpoints via tokens centralizados (ver [02](02-fundamentos-visuais.md#responsividade)).
- Estilos do tema **nunca** testam `[data-theme]` dentro do componente — o token já muda de valor. (Exceção histórica: mixin `dark`; evite usar.)

**Evitar (dívida atual):** sombras compostas e `rgba(...)` literais (`Button`, `Switch`, `Pagination`); 13 ocorrências de `!important` em Switch, Pagination, DatePicker, ButtonIcon, Aside e Input.

## 5. Documentação no código (JSDoc)

Cada componente tem bloco de doc com: descrição, `@example`, **Casos de uso recomendados**, **Boas práticas**. Cada prop tem JSDoc com `@default`. (Modelo: `Button.tsx` e `Button.types.ts`.)

> Idioma: JSDoc em **inglês** (público de dev), Storybook em **pt-BR** (público do produto). Mantenha essa separação.

## 6. Storybook (padrão de story)

```tsx
const meta: Meta<typeof Componente> = {
  title: "Components/Componente",        // categoria/nome
  component: Componente,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: `
      Descrição curta.
      ### Variantes   (tabela: variant × uso recomendado)
      ### Estados
      ### Acessibilidade   (teclado, ARIA, leitor de tela)
      ### Quando NÃO usar
    `}},
    design: { type: "figma", url: "<link do frame>" },   // addon-designs
  },
  argTypes: { /* descrição pt-BR + defaultValue + type de cada prop */ },
};
```

Stories mínimas por componente: **Default · todas as variantes · todos os tamanhos · Disabled · Loading/Skeleton · Error (se campo) · Dark (via toolbar) · Interação de teclado (play function)**.

Checks automáticos: `addon-a11y` (axe) e regressão visual **Chromatic** (`onlyChanged`). Todo PR visual passa pelo Chromatic.

## 7. Catálogo por categoria

| Categoria | Componentes |
|---|---|
| Ação | `Button`, `ButtonIcon`, `Link`, `Savebar`, `SavebarTrigger` |
| Entrada de dados | `Input`, `InputNumber`, `InputSearch`, `InputSelect`, `InputTime`, `DatePicker`, `TextArea`, `Checkbox`, `RadioButton`, `Switch`, `Slider`, `FileUploader`, `ImageUploader` |
| Feedback | `Notification`, `Loading`, `Progress`, `ProgressIndicator`, `Skeleton`, `EmptyState`, `Tooltip`, `Badge`, `Tag` |
| Navegação | `Sidebar`, `Header`, `Breadcrumb`, `Tabs`, `Pagination`, `Dropdown` |
| Sobreposição | `Modal`, `Aside`, `Dropdown`, `Tooltip`, `CardDropdown` |
| Exibição de dados | `DataTable`, `TableList`, `DescriptionList`, `Card`, `Avatar`, `Image`, `Icon`, `Brand` |
| Layout | `AppShell`, `Layout`, `Page` |
| Gráficos | `BarChart`, `LineChart`, `PieChart` |

## 8. Definição de pronto (componente)

- [ ] API segue a convenção da seção 2; props com JSDoc e `@default`
- [ ] Só tokens; claro/escuro × `zeroz`/`whitelabel` verificados
- [ ] Todos os estados da seção 3 implementados
- [ ] Definição de pronto de acessibilidade ([03 §5](03-acessibilidade.md#5-definição-de-pronto-de-acessibilidade-por-componente))
- [ ] Story completa + docs pt-BR + link do Figma
- [ ] Exportado em `src/index.ts`, `package.json#exports` e `README`
- [ ] Chromatic aprovado; build `rollup -c` ok
- [ ] Registro em [09](09-registro-de-decisoes.md) se criou variante/padrão novo
