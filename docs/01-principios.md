# 01 · Princípios

Quando duas regras entrarem em conflito, decida nesta ordem:

**Acessibilidade → Clareza → Consistência → Estética.**

## Os 8 princípios

### 1. Acessível por padrão
Um componente só está pronto quando funciona por teclado, tem nome/papel/estado corretos para leitores de tela e atende contraste. Acessibilidade não é "melhoria futura": é critério de aceite (ver [03](03-acessibilidade.md)).
- ✅ O uso correto é o caminho mais fácil: `Input` já liga `label` ↔ `input` via `useId`.
- ❌ Exigir que quem consome o DS "lembre de adicionar" `aria-*` para o componente funcionar.

### 2. Tokens primeiro, valores nunca
Toda cor, espaçamento, raio, borda, sombra e tipografia vem de um token `--s-*`. Valores literais (`#fff`, `16px`, `rgba(...)`) em componentes são dívida técnica.
- ✅ `color: var(--s-color-content-default)`
- ❌ `color: #0e1524`

### 3. Semântica antes de aparência
Escolha tokens pelo **significado** (`content-warning`, `fill-highlight`), não pela cor (`orange-600`). Primitivos (`$p-color`) só são usados dentro da camada semântica.

### 4. Todo estado é explícito e desenhado
Cada componente interativo define: padrão, hover, foco visível, ativo, desabilitado, carregando, erro (quando aplicável) e esqueleto (`isSkeleton`). Estado indefinido é bug de design.

### 5. Um caminho óbvio por intenção
Para cada necessidade (confirmar, cancelar, destruir, informar) existe **um** componente/variante recomendado. Variantes novas só entram se uma existente não resolver (ver [07](07-processo-de-evolucao.md)).

### 6. Componha, não duplique
Componentes grandes são feitos de menores (`Card` + `CardHeader/Content/Footer`, `Modal` + `ContentModal/FooterModal`). Se dois componentes repetem a mesma lógica, extraia.

### 7. Tema e marca são dados, não código
Claro/escuro (`data-theme`) e marca (`data-company`) trocam **valores de tokens**, nunca CSS de componente. Um componente não pode ter `if (dark)`.

### 8. Linguagem humana e direta (pt-BR)
Rótulos e mensagens dizem **o que aconteceu** e **o que fazer**. Sem jargão técnico, sem culpar o usuário (ver [05](05-padroes-de-ux.md#microcopy)).

## Heurísticas de UX que guiam as decisões

Baseadas nas 10 heurísticas de Nielsen, aplicadas ao DS:

| Heurística | Aplicação no Zeroz |
|---|---|
| Visibilidade do status | `isLoading`, `Loading`, `Progress`, `Notification` |
| Correspondência com o mundo real | Rótulos em pt-BR, ícones Material Symbols reconhecíveis |
| Controle e liberdade | Cancelar sempre disponível; `Modal` `dismissible`; desfazer quando possível |
| Consistência e padrões | Mesmas variantes (`primary/secondary/success/warning`) e tamanhos (`sm/md`) em todos os componentes |
| Prevenção de erros | Confirmação para ações destrutivas; validação inline; `disabled` com motivo |
| Reconhecimento em vez de memória | Labels persistentes (nunca só placeholder), breadcrumbs, estado ativo em navegação |
| Flexibilidade e eficiência | Atalhos de teclado em listas/menus, `size="sm"` para telas densas |
| Design minimalista | Uma ação primária por contexto |
| Ajuda a reconhecer e corrigir erros | `error` + `textError` com causa e correção |
| Ajuda e documentação | Storybook com "Recomendado / Evitar" por componente |
