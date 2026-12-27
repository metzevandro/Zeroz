# Template · Novo componente

## 1. Proposta
- **Nome:** `Nome`
- **Problema / uso real (≥ 2 exemplos):**
- **Por que os existentes não resolvem:**
- **Categoria:** Ação · Entrada · Feedback · Navegação · Sobreposição · Dados · Layout · Gráfico

## 2. API
```ts
export interface NomeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Estilo semântico. @default "primary" */
  variant?: "primary" | "secondary" | "success" | "warning" | "danger";
  /** Altura/padding. @default "md" */
  size?: "sm" | "md";
  /** Mostra spinner e bloqueia interação. @default false */
  isLoading?: boolean;
  /** Substitui por Skeleton do mesmo tamanho. @default false */
  isSkeleton?: boolean;
}
```

## 3. Estados (marque o que se aplica)
- [ ] padrão · [ ] hover · [ ] foco · [ ] ativo · [ ] desabilitado
- [ ] carregando · [ ] skeleton · [ ] erro · [ ] selecionado · [ ] vazio

## 4. Acessibilidade
- Elemento nativo: 
- Papel/ARIA: 
- Teclado (teclas e comportamento): 
- Anúncios (status/alert): 
- Contraste verificado (claro/escuro × zeroz/whitelabel): 

## 5. Arquivos
```
src/components/Nome/{Nome.tsx, Nome.types.ts, Nome.scss, Nome.stories.tsx, index.ts, hooks/, utils/, subcomponents/}
```
- [ ] Exportar em `src/index.ts` e `package.json#exports`
- [ ] Adicionar ao `README` principal

## 6. Story (pt-BR)
Default · variantes · tamanhos · disabled · loading/skeleton · erro · teclado (play) · link Figma · seções "Quando usar", "Quando evitar", "Acessibilidade".

## 7. Critérios de aceite
Segue [04 §8](../04-padroes-de-componente.md#8-definição-de-pronto-componente) e [03 §5](../03-acessibilidade.md#5-definição-de-pronto-de-acessibilidade-por-componente).

## 8. Decisão
Registrar em `09-registro-de-decisoes.md` se criar variante/token/padrão novo.
