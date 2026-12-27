# 10 · Prontidão para uso

> Base: versão 0.4.0, **ainda não publicada** · Data: 2026-12-27
> Complementa a [auditoria inicial](08-auditoria-inicial.md), que tratou de acessibilidade e tokens. Aqui o foco é: **uma pessoa de fora consegue instalar, usar e confiar?**

## Resumo

**No repositório, sim. No npm, ainda não:** a versão publicada (0.3.96) continua com os bloqueios de instalação até sair a 0.4.0.

O pacote agora instala e funciona no Vite e no Next.js sem importar CSS nem configurar o `<html>`, e não se mistura com o CSS do projeto. Os defeitos que afetavam dados foram corrigidos. O que falta, em ordem:

1. **Publicar** a 0.4.0, com o [CHANGELOG](../../CHANGELOG.md).
2. **Não regredir:** testes e integração contínua, com instalação em um projeto novo.
3. **Adaptar:** aceitar `className` e `ref` em todos, integrar com roteadores.

### Como foi verificado

O pacote foi gerado com `npm pack` e instalado em projetos novos: Vite 7 com React 18 e Next.js 15 com React 19 (App Router e Pages Router, com Webpack e Turbopack). Os comportamentos foram conferidos em jsdom e no Edge, e as 50 famílias de componentes foram comparadas visualmente em claro e escuro.

- **T** = reproduzido em teste · **C** = concluído pela leitura do código
- **Não verificado:** leitor de tela, celular real (só simulação de tela e toque), Safari, Firefox e o Storybook publicado.

## 1. Bloqueios de instalação

| ID | Problema na 0.3.96 | Situação |
|---|---|---|
| PKG-01 | O CSS não era exposto, e o exemplo do README falhava | **Resolvido.** O CSS vem junto com os componentes; `design-system-zeroz/styles.css` fica como alternativa |
| PKG-02 | Next.js App Router falhava com `useRef is not a function` | **Resolvido.** `"use client"` nos arquivos com componentes |
| PKG-03 | `Modal`, `InputSelect`, `NotificationContainer` e `DataTable` quebravam no servidor | **Resolvido.** Os gráficos também divergiam na hidratação; agora só são desenhados no navegador |
| PKG-04 | Sem `data-company`, o botão primário ficava invisível | **Resolvido.** `zeroz` é a marca padrão |
| PKG-05 | `dist` acumulava builds antigos | **Resolvido** no build, que limpa a pasta. `dist` saiu do Git e é gerado ao publicar |
| PKG-06 | O CSS zera `margin`, `padding` e `border` de `*` e define classes globais como `.button` e `.loading` | **Resolvido.** Classes com `zz-`, reset só dentro dos componentes e `reset.css` opcional |
| PKG-07 | Inter e Material Symbols vêm do Google Fonts por `@import`: falha com CSP restrita e envia o IP do visitante a terceiros | Aberto. Oferecer CSS sem fontes |
| PKG-08 | `package.json` sem `repository`, `homepage` e `bugs` | **Resolvido** |
| PKG-09 | `npm audit` aponta `lodash`, vindo do `recharts` 2 | Aberto. Avaliar `recharts` 3 |
| PKG-10 | Scripts `dev` e `start` chamam Next, mas o projeto é uma biblioteca | **Resolvido.** `dev` abre o Storybook; `start` foi removido |

### Como o CSS chega sozinho

O `exports` do `package.json` aponta os empacotadores (condição `module`) para `dist/auto/`, cujos arquivos importam `styles.css` e reexportam o componente. O Node usa `import` e `require`, sem CSS, para não quebrar testes e SSR.

### Tamanho no App Router

Em Server Components, importar da raiz leva todos os componentes para a página: 24 kB na rota e 250 kB no total, contra 1,4 kB e 104 kB com `design-system-zeroz/Button`. Por isso o guia recomenda o caminho por componente.

## 2. Problemas que se repetem

| ID | Sev. | Problema | Proposta |
|---|---|---|---|
| API-06 | Alta | A maioria dos componentes não aceita `className`, `id`, `data-*` ou `ref`. Já corrigido em `Card`, `Link` e `ButtonIcon` | Repassar `...rest`, somar classes e usar `forwardRef` em todos |
| API-08 | Baixa | `onChange` entrega o evento em `Input` e `TextArea` e o valor nos demais | Documentado no guia. Reavaliar na `1.0.0`, junto com a retirada dos nomes antigos |
| API-09 | Média | Props obrigatórias que poderiam ter padrão: `Badge`, `ButtonIcon`, `Avatar`, `Icon`, `Tooltip`, `DataTable.skeleton` | Tornar opcionais, com o padrão que a documentação já indica |
| API-10 | Média | Navegação sem integração com roteador (`Breadcrumb`, `SidebarItem`, `Link`) | Aceitar um componente de link do projeto |
| L10N-01 | Baixa | Textos agora em pt-BR, mas nem todos podem ser trocados | Props de rótulo |
| QA-01 | Alta | Nenhum teste automatizado nem integração contínua no repositório | Ver seção 5 |

## 3. Componente por componente

**Situação:** 🟢 pronto para uso · 🟡 usável com cuidado

### Estrutura e navegação

| Componente | | O que melhorar | Ev. |
|---|---|---|---|
| `AppShell` | 🟡 | Adicionar link "Pular para o conteúdo". Aceitar `className` | C |
| `Page` | 🟢 | Permitir título em mais de uma linha: hoje é cortado. Trocar estilos inline por classe | C |
| `Layout` | 🟢 | Nomes de coluna sem espaços (`"2-asymmetric"`). Coluna invertida e controle do espaço | C |
| `Card` | 🟢 | Corrigir a JSDoc de `CardHeader`, que mostra `title` e `description` inexistentes. O título só recebe estilo como `h1`, o que quebra a hierarquia | T |
| `Header` | 🟢 | Tornar `breadcrumb` e `children` opcionais | C |
| `HeaderProfile` | 🟡 | Fechar ao escolher um item. Renomear `avatar_src`. A JSDoc de `Header` mostra uso sem `Dropdown` | T |
| `Sidebar` | 🟡 | Itens como links reais (`href`). Abrir o grupo do item ativo. Permitir mais de um grupo aberto. Texto alternativo da marca fixo em "Logo-marca" | C |
| `Breadcrumb` | 🟡 | Integração com roteador. Versão para celular, hoje oculta | C |
| `Tabs` | 🟡 | Aba inicial, modo controlado, `onChange`, aba desabilitada | T |
| `Pagination` | 🟡 | Tornar `label` opcional em `noLabel`. Opção com números de página | C |
| `Link` | 🟢 | Aceitar `ref` e indicar visualmente links externos | C |

### Ações

| Componente | | O que melhorar | Ev. |
|---|---|---|---|
| `Button` | 🟢 | Ícone à direita. Não lançar erro com ícone sem texto, só avisar | T |
| `ButtonIcon` | 🟢 | Exigir `aria-label` pelo tipo. Padrões para as três props obrigatórias | T |
| `Savebar` | 🟢 | Estado de salvando e de erro. Alinhar a ordem dos botões com [05 §1](05-padroes-de-ux.md#1-hierarquia-de-ações): hoje a ação principal vem à esquerda | C |
| `SavebarTrigger` | 🟡 | Aceitar valores que não são texto (`Checkbox`, `Switch`). Alcançar campos dentro de componentes próprios | T |

### Formulários

| Componente | | O que melhorar | Ev. |
|---|---|---|---|
| `Input` | 🟢 | Aceitar `ref` além de `inputRef`. Texto de ajuda e indicação de obrigatório. Prefixo e sufixo ("R$", "km") | C |
| `TextArea` | 🟢 | Contador de caracteres | T |
| `RadioGroup` | 🟢 | Descrição por opção | T |
| `RadioButton` | 🟢 | Avaliar unir ao `RadioGroup` na `1.0.0` | T |
| `DatePicker` | 🟡 | Data mínima e máxima. Setas no calendário | T |
| `InputSelect` | 🟢 | Aceitar `{ value, label }`, `placeholder` e busca | T |
| `InputNumber` | 🟢 | `step`. Prefixo e sufixo | T |
| `InputSearch` | 🟢 | Trocar `size={1000}` por CSS. Rótulo visível opcional | T |
| `InputTime` | 🟡 | Só chamar `onChange` com horário completo. Validar. Intervalo de minutos. As 24 horas e os 60 minutos são repetidos em botões | C |
| `Checkbox` | 🟢 | Mensagem de erro. Aceitar `label` com link | T |
| `Switch` | 🟢 | Mesmos pontos do `Checkbox`. Estado de carregando | C |
| `Slider` | 🟢 | `disabled`. Reavaliar `<input type="range">` | T |
| `FileUploader` | 🟡 | Validar `accept`. Arrastar e soltar | T |
| `ImageUploader` | 🟢 | Destaque visual ao arrastar | T |

### Retorno ao usuário

| Componente | | O que melhorar | Ev. |
|---|---|---|---|
| `Notification` | 🟡 | Pausar ao passar o mouse ou focar (A11Y-16). Duração configurável. Ícone padrão por variante | T |
| `NotificationContainer` | 🟡 | Hook `useNotification()`: hoje exige cerca de 15 linhas para um aviso simples | T |
| `Loading` | 🟢 | `success` e `warning` não são carregamento. Avaliar mover para outro componente | C |
| `Skeleton` | 🟢 | Aceitar número em pixels. Variante de texto com várias linhas | C |
| `Progress` | 🟢 | `value` opcional com `indeterminate`. Com `error` e 100%, aplica também a classe de sucesso | C |
| `ProgressIndicator` | 🟡 | Componente que envolve as etapas, com lista ordenada. Renomear `disable` para `disabled` | C |
| `EmptyState` | 🟢 | Nível do título configurável (A11Y-17). `icon` e `description` opcionais | C |
| `Badge` | 🟢 | Padrões para `type` e `variant` | T |
| `Tag` | 🟢 | Versão clicável, para usar como filtro | T |
| `Tooltip` | 🟡 | Permitir passar o mouse sobre a dica (A11Y-18). Atraso ao abrir. Ajuste perto das bordas. `direction` com padrão | C |

### Sobreposições

| Componente | | O que melhorar | Ev. |
|---|---|---|---|
| `Modal` | 🟢 | Não montar fechado. `description` opcional. Tamanhos | T |
| `Aside` | 🟢 | Larguras. Opção de desmontar ao fechar | C |
| `Dropdown` | 🟡 | Controlar abertura, clique fora, Esc e setas. Item desabilitado e destrutivo. A JSDoc diz que não é renderizado quando fechado, mas é | C |
| `CardDropdown` | 🟡 | Modo controlado e aberto por padrão. Altura que acompanha o conteúdo | C |

### Dados e identidade

| Componente | | O que melhorar | Ev. |
|---|---|---|---|
| `DataTable` | 🟡 | Texto de vazio configurável. Alinhamento e formatação por coluna. Coluna sem ordenação. "Mostrando 1 de 16" conta páginas, não itens. Tipar as linhas | T |
| `TableList` | 🟡 | Usar `<table>`: hoje é montada por colunas, sem semântica, e linhas com alturas diferentes desalinham | C |
| `DescriptionList` | 🟢 | Usar `<dl>`, `<dt>` e `<dd>` (A11Y-17). `direction` com padrão | C |
| `Avatar` | 🟢 | `size` com padrão | T |
| `Brand` | 🟢 | Versão para o tema escuro | C |
| `Icon` | 🟢 | Aceitar SVG próprio: reduz a dependência da fonte e ajuda na identidade. Enquanto a fonte carrega, aparece o nome do ícone | C |
| `Image` | 🟡 | Versão reserva quando a imagem falha. Aceitar `isSkeleton`. Somar `className` | C |

### Gráficos

| Componente | | O que melhorar | Ev. |
|---|---|---|---|
| `LineChart` | 🟡 | Largura responsiva. Eixo X com chave configurável, hoje sempre `month`. Eixo Y opcional. Curva reta como padrão, já que a atual sugere valores inexistentes | C |
| `BarChart` | 🟡 | Largura responsiva. Eixo X com chave configurável. Barras horizontais | C |
| `PieChart` | 🟢 | Limite de fatias configurável | T |

## 4. Identidade: por que os projetos ficam iguais

O tema padrão combina roxo `#9333ea`, Inter, cantos de 8 px e botões com relevo. Quem instala e não muda nada recebe a aparência mais comum em telas geradas por IA. O [guia de identidade](../guia/03-identidade-visual.md) mostra como sair disso hoje. Para que o caminho fácil seja o certo:

1. **Documentar a marca própria como parte da instalação**, não como opção avançada.
2. **Criar um token** para ligar ou desligar o relevo dos botões.
3. **Oferecer de 3 a 4 temas de partida bem diferentes entre si**, em cor, fonte, cantos e densidade.
4. **Trocar os exemplos do Storybook** ("Jane Doe", "Dashboard", "Settings") por telas de situações reais, em pt-BR.
5. **Publicar de 3 a 5 telas completas**: lista com filtros, cadastro longo, detalhe, vazio e erro. As pessoas copiam telas, não componentes soltos.

## 5. Confiança para adotar

| Falta | Mínimo aceitável |
|---|---|
| Testes | Um por componente, começando pelos corrigidos nesta versão |
| Integração contínua | A cada PR: tipos, build, testes, a11y e **instalação do pacote em um projeto Vite e um Next** |
| Versões com significado | Seguir o que a `0.4.0` começou: uma versão por conjunto de mudanças, com changelog |
| Canal de ajuda | `CONTRIBUTING.md` e modelos de issue |

O teste de instalação teria detectado PKG-01, PKG-02 e PKG-03 antes da publicação.

## 6. Ordem sugerida

| Etapa | Conteúdo | Resultado |
|---|---|---|
| **1. Publica** | 0.4.0 com changelog | O README funciona para todos |
| **2. Não regride** | QA-01, com teste de instalação | Mudar sem medo |
| **3. Adapta** | API-06, API-10, L10N-01 | Cabe em projetos reais |
| **4. Convence** | Temas de partida, telas completas | Vale a pena escolher |
| **5. `1.0.0`** | Retirada dos nomes antigos | API estável |

## 7. Decisões

As dez decisões que estavam pendentes foram aprovadas e implementadas em 2026-12-27. Estão registradas em [09](09-registro-de-decisoes.md), nas ADR-006 e ADR-012 a ADR-016.

Ainda precisam de aprovação, por criarem API ou token:

- [ ] CSS sem as fontes do Google (PKG-07)
- [ ] Componente de link do projeto em `Breadcrumb`, `SidebarItem` e `Link` (API-10)
- [ ] Hook `useNotification()`
- [ ] Temas de partida e token de relevo dos botões
