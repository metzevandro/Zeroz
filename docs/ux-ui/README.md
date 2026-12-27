# Padrão de UX/UI — Design System Zeroz

> Base analisada: `design-system-zeroz@0.3.95` (React + SCSS + Storybook)
> Última revisão: 2026-11-27 · Responsável: _(preencher)_

Este conjunto de documentos é o **padrão vivo** de UX, UI e acessibilidade do Zeroz. Ele foi escrito a partir do código real (tokens, componentes, stories) e separa claramente o que **já é verdade no código** do que é **recomendação** para evoluir.

## Mapa: qual documento responder qual pergunta

| Pergunta | Documento |
|---|---|
| Por que o DS toma as decisões que toma? | [01-principios.md](01-principios.md) |
| Qual cor / espaçamento / fonte / sombra / ícone uso? | [02-fundamentos-visuais.md](02-fundamentos-visuais.md) |
| O que é obrigatório para ser acessível? | [03-acessibilidade.md](03-acessibilidade.md) |
| Como um componente deve ser construído e documentado? | [04-padroes-de-componente.md](04-padroes-de-componente.md) |
| Qual componente uso em cada situação? Como escrevo os textos? | [05-padroes-de-ux.md](05-padroes-de-ux.md) |
| Como a IA deve trabalhar neste DS? | [06-ia-no-design-system.md](06-ia-no-design-system.md) e [AGENTS.md](AGENTS.md) |
| Como proponho mudanças e evoluo o DS? | [07-processo-de-evolucao.md](07-processo-de-evolucao.md) |
| Qual é o estado atual e o que precisa ser corrigido? | [08-auditoria-inicial.md](08-auditoria-inicial.md) |
| Quais decisões já foram tomadas? | [09-registro-de-decisoes.md](09-registro-de-decisoes.md) |
| O que falta para outras pessoas usarem o pacote? | [10-prontidao-para-uso.md](10-prontidao-para-uso.md) |
| Como uso o Zeroz no meu projeto? | [Guia de uso](../guia/README.md) |
| Quero criar um componente / abrir um PR | [templates/](templates/) |

## Convenções destes documentos

- **Normativo** (use "deve", "não deve"): regra que todo componente/tela precisa cumprir.
- **Observado**: descreve como o código funciona hoje. Pode conter inconsistências, listadas na auditoria.
- **Recomendado**: direção de evolução ainda não implementada.
- Nomes de tokens, props e classes aparecem em `código` e refletem o código atual.
- Níveis de severidade na auditoria: **Alta** (bloqueia uso por parte dos usuários), **Média** (degrada a experiência), **Baixa** (consistência/manutenção).

## Como manter vivo (regra de ouro)

1. **Mudou o código de um componente ou token? Mude o doc correspondente no mesmo PR.**
2. Achou um problema novo? Registre em `08-auditoria-inicial.md` com ID e evidência.
3. Tomou uma decisão de design? Registre em `09-registro-de-decisoes.md`.
4. A cada release, rode a checklist de [07-processo-de-evolucao.md](07-processo-de-evolucao.md#cadência-de-revisão).

## Onde colocar estes arquivos no repositório

Sugestão: pasta `docs/ux-ui/` na raiz do repo, e copiar `AGENTS.md` também para a raiz do repositório para que assistentes de IA o encontrem automaticamente.
