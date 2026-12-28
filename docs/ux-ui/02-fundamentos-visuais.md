# 02 · Fundamentos visuais

> Valores em uso, com exemplos e cópia: páginas **Tokens** do [Storybook](https://zeroz.vercel.app/?path=/docs/tokens-visao-geral--docs).
>
> Fonte: `src/scss/tokens/**`. Tudo aqui é **Observado** salvo onde marcado _Recomendado_.

## Arquitetura de tokens (3 camadas)

```
primitives  →  semantics  →  componentes
$p-color…      $semantic-…    var(--s-color-fill-highlight)
(valores)      (significado)  (uso)

Marca:  --b-color-*  (definido por [data-company])  → alimenta tokens semânticos "highlight"
Tema:   [data-theme="dark"]                         → troca valores dos tokens semânticos de cor
```

- **Regra:** componentes consomem **apenas** `--s-*` (e `--b-*` apenas se estritamente necessário, como em `Button`).
- Os tokens são gerados por `generateVars` (`src/scss/mixins/tokens.scss`) em `:root`. Para criar um token, adicione ao mapa semântico — a variável CSS é gerada automaticamente.

## Ativação de tema e marca

```html
<html lang="pt-BR" data-company="zeroz" data-theme="dark"> <!-- data-theme opcional -->
```

| Atributo | Valores | Efeito |
|---|---|---|
| `data-company` | `zeroz` (roxo), `whitelabel` (azul) | Define `--b-color-*` (7 tons) |
| `data-theme` | ausente = claro, `dark` | Troca os valores de `--s-color-*` |

Marcas: `darkness(900) · dark(800) · medium(700) · base(600) · soft(400) · light(100) · lightness(50)` da paleta da marca.

> _Recomendado:_ respeitar `prefers-color-scheme` como valor inicial quando `data-theme` não estiver definido (hoje o escuro é só manual).

## Cor

Variáveis: `--s-color-{grupo}-{nome}`.

| Grupo | Uso | Nomes |
|---|---|---|
| `background` | Fundo de página/overlay | `default`, `highlight`, `overlay` |
| `fill` | Superfícies e preenchimentos | `default`, `default-hover`, `default-light`, `disable`, `highlight[-hover\|-light]`, `success[-hover\|-light]`, `warning[-hover\|-light]`, `danger[-hover\|-light]`, `info[-hover\|-light]` |
| `border` | Bordas e contornos | `default`, `default-hover`, `highlight[-light]`, `success[-light]`, `warning[-light]`, `danger[-light]`, `info[-light]` |
| `content` | Texto e ícones | `default`, `light`, `placeholder`, `disable`, `on-color`, `highlight[-light]`, `success`, `warning`, `danger`, `info` |
| `chart` | Séries de gráficos | `1` … `10` |

**Regras de uso**
- Texto sobre superfície colorida sólida → `content-on-color`.
- Texto secundário → `content-light`. Placeholder **nunca** substitui label.
- Estado **só por cor é proibido** (WCAG 1.4.1): acompanhe com ícone e/ou texto.
- Cada `fill-X` tem par `-hover` (interativo) e `-light` (fundos suaves, ex.: `Notification` inline).
- Paleta primitiva: `purple, neutral, blue, green, yellow, orange, red, pink, ocean, teal` (escala 50–950). `ocean`, `yellow` e `pink` não têm tokens semânticos de UI.

### Mapeamento semântico de intenção

| Intenção | Token |
|---|---|
| Ação principal / foco / seleção | `highlight` (marca) |
| Sucesso | `success` (verde 600) |
| Atenção: pede cautela, mas dá para desfazer | `warning` (laranja 600) |
| Erro de validação, falha e ação destrutiva | `danger` (vermelho 600) |
| Informação neutra | `info` (azul 600) |

## Tipografia

Fonte: **Inter** (variável 100–900), definida em `--s-font-family`. Trocar esse token muda todos os textos. Base: `0.875rem` (14 px).
Variável: `--s-typography-{nome}` (atalho `font:` completo) + `--s-font-size-base`, `--s-font-weight-*`, `--s-line-height-*`.

| Token | Peso | Tamanho | Altura de linha | Elemento padrão |
|---|---|---|---|---|
| `heading-x-large` | medium | ≈32,2 px | 32 px | `h1` |
| `heading-large` | medium | ≈23,8 px | 24 px | `h2` |
| `heading-medium` | medium | ≈19,6 px | 24 px | `h3` |
| `heading-small` | medium | ≈15,4 px | 24 px | `h4` |
| `heading-x-small` | medium | 14 px | 24 px | `h5` |
| `label-large` | medium | ≈15,4 px | 24 px | `h6` |
| `label-medium` | medium | 14 px | 24 px | `label` |
| `label-small` | medium | ≈12,6 px | 24 px | — |
| `paragraph-regular` | regular | 14 px | 24 px | `p` |
| `paragraph-strong` | medium | 14 px | 24 px | `strong` |
| `caption-regular` | regular | ≈11,2 px | 24 px | `small` |
| `caption-strong` | medium | ≈11,2 px | 24 px | — |

**Regras**
- Use o **elemento semântico** correto (`h1…h6`, `label`, `p`); o estilo vale dentro dos componentes. Fora deles, só com `design-system-zeroz/reset.css`. Hierarquia de títulos nunca pula níveis e há **um `h1` por página**.
- Nunca defina `font-size` literal; use o token de tipografia.
- Textos longos: largura máxima ~70 caracteres.
- ⚠ `caption` (≈11,2 px) e `label-small` (≈12,6 px) ficam abaixo do mínimo recomendado de 12 px — ver [08 · UI-02](08-auditoria-inicial.md).
- A interface deve funcionar com zoom de texto a 200% e reflow a 320 px sem perda de conteúdo.

## Espaçamento

Variável: `--s-spacing-{nome}`. Escala de 4/8 pt.

| Token | px | Uso típico |
|---|---|---|
| `quarck` | 2 | Ajustes finos (evitar) |
| `nano` | 4 | Ícone ↔ texto, gaps mínimos |
| `xx-small` | 8 | Padding vertical de controles, gaps de listas |
| `x-small` | 12 | Padding horizontal de controles |
| `small` | 16 | Padding de cards, gap entre campos |
| `medium` | 24 | Separação entre grupos |
| `large` | 32 | Separação entre seções |
| `x-large` | 40 | Seções de página |
| `xx-large` | 48 | Blocos de página |
| `huge` | 56 | Respiros grandes |

> Existe `$p-spacing-64px` primitivo sem token semântico. Só crie o semântico quando houver uso real.

## Bordas e raios

| Token | Valor | Uso |
|---|---|---|
| `--s-border-width-hairline` | 1 px | Divisores, bordas de campos/cards |
| `--s-border-width-thin` | 2 px | **Anel de foco**, estados de erro/seleção |
| `--s-border-width-strong` | 4 px | Indicadores (ex.: aba ativa) |
| `--s-border-width-heavy` | 8 px | Raro |
| `--s-border-radius-small` | 4 px | Tags, itens internos |
| `--s-border-radius-medium` | 8 px | **Padrão** de controles e cards |
| `--s-border-radius-large` | 16 px | Modais, superfícies grandes |
| `--s-border-radius-pill` | 5000 px | Badges, avatares, switches |

## Elevação (sombras)

| Token | Uso |
|---|---|
| `--s-shadow-action` | Botões secundários, paginação |
| `--s-shadow-card` | Cards |
| `--s-shadow-dropdown` | Menus, popovers |
| `--s-shadow-modal` | Modal / Aside |

Elevação comunica **camada**, não decoração: quanto mais acima do conteúdo, maior a sombra. Use `background-overlay` (preto 64%) atrás de camadas modais.

## Foco (padrão único)

```scss
&:focus-visible {
  outline-style: solid;
  outline-width: var(--s-border-width-thin);   // 2px
  outline-color: var(--s-color-border-highlight);
  outline-offset: var(--s-border-width-thin);  // 2px
}
```
- **Todo** elemento interativo exibe este anel com `:focus-visible`.
- Nunca use `outline: none` sem substituto equivalente.
- Contraste do anel: roxo-600 sobre branco = 5,38:1 ✅; roxo-400 sobre neutral-900 (escuro) = 6,90:1 ✅.

## Ícones

- Biblioteca: **Material Symbols Outlined** (fonte variável) via `<Icon icon="nome" size="sm|md|lg" fill? />`.
- Ícone **decorativo** (acompanha texto) → deve ser `aria-hidden="true"` (ver [08 · A11Y-06](08-auditoria-inicial.md)).
- Ícone **informativo sozinho** → o controle pai precisa de `aria-label`; para só-ícone use `ButtonIcon`.
- Estados preenchidos (`fill`) = selecionado/ativo; contorno = padrão.

## Movimento

Observado: `transition: all 0.2s ease-in-out` (dominante), 0.3 s para deslizes/aparições, 0.5 s em alguns controles; animação `fadeNumber`; spinners.

**Normativo**
- Micro-interações (hover, foco): 150–200 ms. Entrada/saída de camadas: 200–300 ms. Acima de 400 ms só para progresso.
- Anime **propriedades específicas** (`background-color`, `opacity`, `transform`) em vez de `all`.
- Respeite `prefers-reduced-motion` (hoje ausente — ver [08 · A11Y-09](08-auditoria-inicial.md)):

```scss
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```
- Nada pisca mais de 3 vezes por segundo. Movimento > 5 s precisa de pausa.

## Responsividade

Observado: breakpoints soltos — `768`, `590`, `490`, `425/424` px; `$breakpoint-mobile: 768px` declarado localmente em `Layout` e `Savebar`.

_Recomendado_ (tokens SCSS centralizados em `src/scss/constants/breakpoints.scss`):

| Nome | Largura | Comportamento |
|---|---|---|
| `mobile` | ≤ 767 px | 1 coluna, navegação recolhida |
| `tablet` | 768–1023 px | Grid de 12 colunas |
| `desktop` | ≥ 1024 px | Layout completo |

- Grid: `Layout` com `col-1…col-12` (empilha em ≤ 768 px).
- Mobile-first: estilos base para telas pequenas, `min-width` para ampliar.
- Alvos de toque ≥ 44 × 44 px em ponteiro grosso (`@media (pointer: coarse)`).

## Gráficos

`BarChart`, `LineChart`, `PieChart` (Recharts) usam `--s-color-chart-1…10`.
- Nunca diferencie séries **só por cor**: use rótulos diretos, marcadores/padrões e tabela/descrição alternativa.
- Paleta idêntica em claro/escuro; verifique contraste das séries contra o fundo (ver [03](03-acessibilidade.md#gráficos)).
