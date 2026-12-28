# Changelog

## 0.4.2 (2026-12-28)

### Documentação

- README com seção de tokens e links para o Figma e o Storybook.
- Storybook com tela de boas-vindas e páginas de tokens, com valores que acompanham o tema e a marca.

## 0.4.1 (2026-12-28)

### Corrigido

- `DataTable`: a barra de rolagem horizontal aparece quando as colunas não cabem ([#33](https://github.com/metzevandro/Zeroz/issues/33)).
- `DataTable`: linhas mais altas que a primeira não são mais cortadas, e uma página única com poucos itens não deixa espaço vazio.
- `DataTable`: o carregamento mostra `rowsPerPage` linhas, em vez de sempre cinco.
- `PieChart`: o tooltip de "Outros" não vaza mais do gráfico. Com mais de seis itens, mostra os cinco maiores e soma o restante.
- `PieChart`: "Outros" respeita `dataKey` e `nameKey`; antes a fatia sumia e o total virava `NaN`.
- `PieChart`: um item chamado "Outros" não aparece mais duplicado nem perde a cor.
- `PieChart`: o skeleton de `donut` tem formato de rosca.
- Gráficos: a legenda quebra linha em vez de vazar, e a pizza se ajusta ao espaço que sobra.
- `BarChart`: com `stacked` e uma só série, o topo da barra fica arredondado.

### Alterado

- Gráficos: o skeleton é animado só por CSS, sem renderizar de novo, aparece no HTML do servidor e reserva o espaço do eixo e da legenda.
- Gráficos: o tooltip usa a classe `zz-chart-tooltip` no lugar de `zz-tooltip-content`.

### Acessibilidade

- `DataTable`: a rolagem horizontal funciona pelo teclado, com foco visível.
- `PieChart`: o nome acessível da fatia "Outros" inclui todos os itens agrupados.
- Gráficos: o skeleton é anunciado como "Carregando gráfico".

## 0.4.0 (2026-12-27)

### Como migrar

Estas mudanças podem exigir ajuste no seu projeto:

| Se você… | Faça |
|---|---|
| usa `Button` ou `ButtonIcon` para enviar formulário | passe `type="submit"`; o padrão agora é `button` |
| conta com o `Button` na largura toda | passe `isFullWidth` |
| passa um valor fixo a `Checkbox`, `Switch` ou `RadioButton` | atualize o valor no `onChange`; o componente mostra sempre o que recebe |
| usa `Tag` com `onClose` | remova o item da lista; a etiqueta não some mais sozinha |
| usa `DatePicker` sem `value` e espera a data de hoje | passe a data em `value` |
| usa títulos e parágrafos fora dos componentes, ou conta com margens zeradas | importe `design-system-zeroz/reset.css` |
| sobrescreve classes do Zeroz, como `.button` | troque por `.zz-button`; animações também levam `zz-` |
| usa `variant="warning"` para excluir | troque por `danger` |
| instala direto do repositório Git | instale pelo npm; `dist` saiu do repositório |

Nomes antigos que ainda funcionam, com aviso no console, e saem na `1.0.0`:

| Componente | Antes | Agora |
|---|---|---|
| `Checkbox`, `Switch` | `modelValue`, `onUpdate` | `checked`, `onChange` |
| `Modal` | `hideModal` | `onClose` |
| `Aside` | `toggleAside` | `onClose` |
| `InputSelect` | `errorMessage` | `textError` |

### Adicionado

- `RadioGroup`: grupo de opções com setas do teclado, erro e envio no `<form>`.
- Variante `danger` em `Button` e `ButtonIcon`; `danger` e `info` em `Badge` e `Notification`.
- Tokens `--s-color-{fill,border,content}-danger` e `-info`.
- Token `--s-font-family`: troca a fonte de todos os textos.
- `Button`: `isFullWidth`.
- `DatePicker`: `error` e `textError`.
- `design-system-zeroz/reset.css`, opcional.
- Os estilos vêm junto com os componentes: não é mais preciso importar o CSS. `design-system-zeroz/styles.css` continua disponível.
- Suporte a Next.js sem arquivo com `"use client"` e sem desligar o SSR.
- `InputSelect`: `name` (envia o valor no `<form>`) e `aria-label`.
- `DatePicker`: `name`.
- `Checkbox`, `Switch` e `RadioButton`: `aria-label`.
- `ButtonIcon`: `ref`, `className` e `style`.
- `SavebarTrigger`: `onSubmit` aceita `Promise`; funciona com `InputSelect` e com campos dentro de `<div>`.

### Alterado

Além do que está em "Como migrar":

- Erros de campo, `Progress` e `ProgressIndicator` usam vermelho, em vez de laranja.
- `Modal`: os botões do rodapé ficam lado a lado.
- A marca `zeroz` é o padrão quando não há `data-company`.
- `DatePicker`: textos em pt-BR.
- `InputSelect` com `error` não fica mais bloqueado.
- `InputNumber` aplica os limites ao sair do campo, não a cada tecla.
- `SavebarTrigger` chama `onSubmit` na hora, em vez de esperar meio segundo. Textos padrão em pt-BR.
- `Notification` flutuante sem `dismissible` chama `onClose` ao sumir.
- `FileUploader` e `ImageUploader` não entregam mais ao `onChange` arquivos recusados.
- `DataTable`: ordenar uma coluna limpa a ordenação das outras.
- `className` em `Card` e `Link` soma ao estilo, em vez de substituí-lo.
- Gráficos são desenhados só no navegador. Séries sem cor usam os tokens, em vez de preto.
- Os arquivos internos de `dist` mudaram de nome e de extensão. Importe só pelos caminhos públicos.

### Corrigido

- `Modal`, `InputSelect`, `NotificationContainer` e `DataTable` quebravam no servidor.
- `RadioButton`: clicar na opção marcada a desmarcava.
- `TextArea`: Enter não quebrava a linha.
- `DatePicker`: não era possível limpar o campo, e o cursor pulava para o fim.
- `InputNumber`: decimais eram cortados, e `onChange` disparava duas vezes em modo estrito.
- `Slider`: não respondia ao toque, contava os passos errado e saía da trilha com valor fora dos limites.
- `ImageUploader`: arrastar ignorava `disabled`, tamanho e tipo.
- `SavebarTrigger`: a barra sumia mesmo quando o salvamento falhava.
- `Modal`: conteúdo maior que a tela ficava inacessível.
- `InputSelect`: no celular, a lista não abria presa à base da tela.
- `Avatar`: imagem quebrada não mostrava as iniciais.
- `Tag`: texto longo escondia o botão de remover.
- `PieChart` e `BarChart` renderizavam sem parar; `DataTable` media todas as células a cada renderização.

### Acessibilidade

- `InputSelect`: setas, Home, End, busca por letra e Esc, no padrão combobox.
- `Slider`: Home, End, Page Up, Page Down e setas verticais.
- `DataTable`: as caixas de seleção têm nome.
- `DatePicker` e `InputTime`: campo e painel ligados no padrão combobox com diálogo.
- `TableList`: a rolagem horizontal funciona pelo teclado.
- `PieChart`: cada fatia tem nome e valor.
- `Input`: o botão de mostrar a senha tem pelo menos 24 px.
- `Avatar`: contraste das iniciais no tema escuro, de 4,11:1 para o mínimo de 4,5:1.
- Gráficos e avisos respeitam `prefers-reduced-motion`.
- Sem teste manual com leitor de tela.
