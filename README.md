<img src="https://zeroz.vercel.app/favicon.svg" width="80"/>

# Design System Zeroz

Biblioteca de componentes React reutilizáveis com tokens de design, tipografia, cores e estilos padronizados. Construída para garantir consistência visual e agilidade no desenvolvimento de interfaces.

[![npm version](https://img.shields.io/npm/v/design-system-zeroz)](https://www.npmjs.com/package/design-system-zeroz)
[![license](https://img.shields.io/npm/l/design-system-zeroz)](./LICENSE.md)
[![storybook](https://img.shields.io/badge/Storybook-online-ff4785)](https://zeroz.vercel.app)
[![figma](https://img.shields.io/badge/Figma-design-9333ea)](https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=21-4682)

---

## Instalação

```bash
npm install design-system-zeroz
# ou
yarn add design-system-zeroz
```

---

## Configuração

Não precisa configurar nada: importe um componente e os estilos vêm junto, já com a marca `zeroz`.

Funciona assim no Vite e no Next.js. Se a sua ferramenta não carregar os estilos sozinha, importe-os uma vez no arquivo de entrada:

```tsx
import "design-system-zeroz/styles.css";
```

### Reset global (opcional)

O Zeroz só estiliza os próprios componentes e o que está dentro deles. Para zerar margens e aplicar a tipografia na página inteira:

```tsx
import "design-system-zeroz/reset.css";
```

### Trocar a marca (opcional)

```html
<html lang="pt-BR" data-company="whitelabel">
```

Para usar as cores da sua empresa, veja o [guia de identidade visual](https://github.com/metzevandro/Zeroz/blob/master/docs/guia/03-identidade-visual.md).

### Tema escuro (opcional)

O design system suporta dark mode nativamente. Para ativá-lo, adicione `data-theme="dark"` na tag `<html>`:

```html
<html lang="pt-BR" data-theme="dark">
```

---

## Uso básico

```tsx
import { Button } from "design-system-zeroz";

export default function Page() {
  return (
    <Button variant="primary" onClick={() => alert("Clicou!")}>
      Salvar
    </Button>
  );
}
```

---

## Tokens

Os tokens são variáveis CSS com nome de função. Use-os no seu próprio CSS para acompanhar o tema e a marca:

```css
.resumo {
  padding: var(--s-spacing-small);
  border-radius: var(--s-border-radius-medium);
  background-color: var(--s-color-fill-default);
  color: var(--s-color-content-default);
  font: var(--s-typography-paragraph-regular);
}
```

| Família | Prefixo | Documentação |
|---|---|---|
| Cores | `--s-color-*` | [Ver cores](https://zeroz.vercel.app/?path=/docs/tokens-cores--docs) |
| Tipografia | `--s-typography-*` | [Ver tipografia](https://zeroz.vercel.app/?path=/docs/tokens-tipografia--docs) |
| Espaçamento | `--s-spacing-*` | [Ver espaçamento](https://zeroz.vercel.app/?path=/docs/tokens-espacamento--docs) |
| Bordas e raios | `--s-border-width-*`, `--s-border-radius-*` | [Ver bordas e raios](https://zeroz.vercel.app/?path=/docs/tokens-bordas--docs) |
| Sombras | `--s-shadow-*` | [Ver sombras](https://zeroz.vercel.app/?path=/docs/tokens-sombras--docs) |

---

## Todos os componentes

| Componente | Descrição |
|-----------|-----------|
| `AppShell` | Wrapper raiz da aplicação |
| `Aside` | Painel lateral deslizante |
| `Avatar` | Foto ou inicial do usuário |
| `Badge` | Indicador numérico ou de status |
| `Brand` | Logo da marca |
| `Breadcrumb` | Navegação hierárquica |
| `Button` | Botão de ação |
| `ButtonIcon` | Botão somente com ícone |
| `Card` | Contêiner de conteúdo |
| `CardDropdown` | Card com menu dropdown |
| `Checkbox` | Campo de seleção múltipla |
| `DatePicker` | Seletor de data |
| `DataTable` | Tabela de dados avançada |
| `DescriptionList` | Lista de descrição chave-valor |
| `Dropdown` | Menu suspenso |
| `EmptyState` | Estado vazio com ilustração |
| `FileUploader` | Upload de arquivos |
| `Header` | Cabeçalho da aplicação |
| `Icon` | Ícone Material Symbols |
| `Image` | Imagem com esqueleto de carregamento |
| `ImageUploader` | Upload de imagens com preview |
| `Input` | Campo de texto |
| `InputNumber` | Campo numérico |
| `InputSearch` | Campo de busca |
| `InputSelect` | Seletor dropdown |
| `InputTime` | Seletor de horário |
| `Layout` | Layout de grid |
| `Link` | Link estilizado |
| `Loading` | Indicador de carregamento |
| `Modal` | Janela de diálogo |
| `Notification` | Notificações toast |
| `Page` | Contêiner da página |
| `Pagination` | Controle de paginação |
| `Progress` | Barra de progresso |
| `ProgressIndicator` | Indicador de etapas |
| `RadioButton` | Opção de seleção única |
| `RadioGroup` | Grupo de opções de seleção única |
| `Savebar` | Barra de salvar flutuante |
| `SavebarTrigger` | Acionador do Savebar |
| `Sidebar` | Navegação lateral |
| `Skeleton` | Placeholder de carregamento |
| `Slider` | Controle deslizante |
| `Switch` | Toggle on/off |
| `TableList` | Lista em formato de tabela |
| `Tabs` | Navegação por abas |
| `Tag` | Etiqueta de categoria |
| `TextArea` | Campo de texto longo |
| `Tooltip` | Dica flutuante |
| `BarChart` | Gráfico de barras |
| `LineChart` | Gráfico de linhas |
| `PieChart` | Gráfico de pizza ou rosca |

---

## Documentação

- **[Storybook](https://zeroz.vercel.app)**: componentes, variantes, tokens e exemplos interativos.
- **[Figma](https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=21-4682)**: arquivo de design com componentes e tokens.
- **[Guia de uso](https://github.com/metzevandro/Zeroz/blob/master/docs/guia/README.md)**: instalação, exemplos de cada componente e como dar identidade própria ao seu projeto.
- **[Changelog](https://github.com/metzevandro/Zeroz/blob/master/CHANGELOG.md)**: o que mudou em cada versão. Leia antes de atualizar.

---

## Contribuindo

Contribuições são bem-vindas! Veja como contribuir:

1. Fork o repositório
2. Crie uma branch com o prefixo adequado: `feat/nome-da-feature`, `fix/nome-do-bug`
3. Faça seus commits seguindo a mesma convenção: `feat: descrição`, `fix: descrição`
4. Abra um Pull Request

---

## Licença

MIT © [evandrometz](https://github.com/metzevandro/Zeroz)
