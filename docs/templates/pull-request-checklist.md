# Checklist de Pull Request (UX/UI/A11y)

**O que mudou e por quê:**

## Design e tokens
- [ ] Só tokens `--s-*` (sem cor/px/sombra/fonte literais); sem `!important` novo
- [ ] Verificado em claro/escuro e nas marcas `zeroz` e `whitelabel`
- [ ] Estados implementados: hover, foco, desabilitado, carregando, erro, skeleton (se aplicável)

## Acessibilidade
- [ ] Operável por teclado; foco visível e ordem lógica
- [ ] Nome/papel/estado corretos (ARIA só quando necessário)
- [ ] Contraste: texto ≥ 4,5:1, UI ≥ 3:1 (se alterou token, rodou o cálculo)
- [ ] Mensagens dinâmicas com `role="status"`/`"alert"`
- [ ] `prefers-reduced-motion` respeitado
- [ ] Addon a11y sem violações
- [ ] Testado com leitor de tela? ( ) Sim — qual: ____ ( ) Não — motivo: ____

## API e compatibilidade
- [ ] Segue convenção de props ([04 §2](../04-padroes-de-componente.md#2-convenção-de-api-props))
- [ ] Sem breaking change (ou depreciação documentada)

## Documentação
- [ ] JSDoc, story pt-BR, link Figma
- [ ] Docs `ux-ui` atualizados (`08` se corrigiu/abriu item; `09` se decidiu algo)
- [ ] `CHANGELOG.md` atualizado
- [ ] `README`/`src/index.ts`/`exports` atualizados (componente novo)

## Verificação
- [ ] `npm run build` ok · Chromatic aprovado

**Não pude verificar:** _(seja explícito)_
