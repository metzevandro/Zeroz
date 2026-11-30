# 07 · Processo de evolução

Como o DS cresce sem perder consistência.

## 1. Ciclo de mudança

```
Necessidade → Proposta → Decisão → Implementação → Documentação → Publicação → Medição
```

| Etapa | O que acontece | Saída |
|---|---|---|
| Necessidade | Problema real em um produto/tela (com exemplo) | Issue com contexto |
| Proposta | Use `templates/novo-componente.md` ou o formato de decisão (seção 5) | Rascunho |
| Decisão | Revisão de design + dev + acessibilidade | Entrada em [09](09-registro-de-decisoes.md) |
| Implementação | Código + tokens + story | PR |
| Documentação | Docs `ux-ui`, JSDoc, Storybook | No mesmo PR |
| Publicação | Versão + changelog | Release npm |
| Medição | Adoção, bugs de a11y, feedback | Revisão trimestral |

## 2. Quando criar algo novo

**Novo componente** — só se:
1. Nenhum existente (ou composição) resolve; **e**
2. Há ≥ 2 usos reais (regra de três quando possível); **e**
3. Dá para cumprir a DoD de [04 §8](04-padroes-de-componente.md#8-definição-de-pronto-componente) e de acessibilidade.

**Nova variante/tamanho** — só se existir intenção semântica distinta (ex.: `danger`). Não crie variante por preferência visual.

**Novo token** — somente semântico, com nome por **função**, valores para claro/escuro, e par de contraste calculado. Primitivos só se a paleta realmente precisar.

## 3. Versionamento e depreciação

- SemVer. Enquanto `0.x`, mudanças que quebram API devem ser **MINOR** e anunciadas; ao chegar em `1.0.0` passam a ser **MAJOR**. _(Recomendado: planejar `1.0.0` após resolver itens Alta da auditoria.)_
- **Depreciação em 3 passos:** (1) manter a API antiga + `console.warn` em dev e `@deprecated` no JSDoc; (2) documentar a migração no changelog; (3) remover na próxima versão major/minor anunciada.
- Renomear prop = aceitar as duas por pelo menos um ciclo.
- Tokens: nunca remover/renomear sem alias temporário.

## 4. Changelog

Arquivo `CHANGELOG.md` na raiz, por versão: **Adicionado · Alterado · Corrigido · Depreciado · Removido · Acessibilidade**. Commits `feat:`/`fix:`/`docs:` facilitam a geração automática.

## 5. Modelo curto de proposta

```
Título:
Problema (com exemplo real):
Alternativas já tentadas (componentes/tokens existentes):
Proposta (API, variantes, estados):
Impacto (breaking? migração?):
Acessibilidade (teclado, ARIA, contraste):
Critérios de aceite:
```

## 6. Definição de pronto de PR

Use [`templates/pull-request-checklist.md`](templates/pull-request-checklist.md). Resumo: tokens, estados, a11y (teclado + axe), temas × marcas, story, docs, Chromatic, build.

## Cadência de revisão

| Frequência | Atividade |
|---|---|
| A cada PR | Checklist de PR; Chromatic; axe sem violações |
| A cada release | Re-rodar script de contraste; revisar `!important`/literais; atualizar [08](08-auditoria-inicial.md) e changelog |
| Trimestral | Teste manual com leitor de tela nos fluxos-chave; revisar métricas; reavaliar princípios e backlog |
| Anual | Auditoria externa de acessibilidade / usabilidade com usuários |

## Métricas sugeridas

| Métrica | Meta |
|---|---|
| Violações axe em stories | 0 |
| Componentes com DoD de a11y completa | 100% |
| Valores literais de cor/spacing em SCSS | 0 |
| Ocorrências de `!important` | ↓ a cada release |
| Adoção (telas usando só componentes DS) | ↑ |
| Itens de auditoria Alta abertos | 0 antes do `1.0.0` |

## Papéis (preencher)

| Papel | Pessoa | Responsabilidade |
|---|---|---|
| Dono do DS | _(a definir)_ | Decide direção e aprova breaking changes |
| Design | _(a definir)_ | Figma, princípios, tokens |
| Dev | _(a definir)_ | Implementação, build, releases |
| Acessibilidade | _(a definir)_ | Revisão e testes com leitor de tela |
