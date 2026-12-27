# Guia de uso do Zeroz

Para quem vai construir telas com o `design-system-zeroz`. Vale para as versões **depois da 0.3.96**. Veja o que mudou no [CHANGELOG](../../CHANGELOG.md).

| Quero | Leia |
|---|---|
| Instalar e montar a primeira tela | [01 · Começar](01-comecar.md) |
| Escolher e usar um componente | [02 · Componentes](02-componentes.md) |
| Fazer o projeto ter cara própria, não de IA | [03 · Identidade visual](03-identidade-visual.md) |
| Ver todas as variações funcionando | [Storybook](https://zeroz.vercel.app) |
| Consultar regras de UX e acessibilidade | [Padrão de UX/UI](../ux-ui/README.md) |

## Antes de adotar

O pacote está em `0.x` e a API ainda pode mudar. Fixe a versão exata:

```bash
npm install --save-exact design-system-zeroz
```

As limitações que mais afetam um projeto real:

| Componente | Limitação | Alternativa |
|---|---|---|
| `RadioButton` | Não há navegação por setas dentro do grupo | Rádio nativo ([exemplo](02-componentes.md#radiobutton)) |
| `Checkbox`, `Switch` | O visual muda no clique, mesmo que você recuse a alteração | Só recuse alterações no envio |
| `DatePicker` | Sem data mínima e máxima | Valide ao receber |
| `Tabs` | Não dá para definir a aba inicial nem saber qual está ativa | Guarde a visão atual fora das abas |

As demais estão junto de cada componente, no guia. O plano de correção está em [Prontidão para uso](../ux-ui/10-prontidao-para-uso.md).
