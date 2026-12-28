# 02 · Componentes

Para que serve cada componente, como usar e o que cuidar. Todos os exemplos passam na checagem de tipos.

A lista completa de props está no [Storybook](https://zeroz.vercel.app) e no autocompletar do editor.

**Ir para:** [Estrutura](#estrutura) · [Navegação](#navegação) · [Ações](#ações) · [Formulários](#formulários) · [Retorno ao usuário](#retorno-ao-usuário) · [Sobreposições](#sobreposições) · [Dados](#dados) · [Identidade](#identidade) · [Gráficos](#gráficos)

## Qual componente usar

| Preciso de | Use | Não use |
|---|---|---|
| Executar uma ação | `Button` | `Link` |
| Ir para outro endereço | `Link` | `Button` |
| Ligar ou desligar com efeito imediato | `Switch` | `Checkbox` |
| Marcar opções para enviar depois | `Checkbox` | `Switch` |
| Escolher uma entre poucas opções | `RadioGroup` | `InputSelect` |
| Escolher uma entre muitas opções | `InputSelect` | `RadioGroup` |
| Mostrar uma situação | `Badge` | `Tag` |
| Mostrar um filtro ou item que pode ser removido | `Tag` | `Badge` |
| Pedir uma decisão antes de continuar | `Modal` | `Notification` |
| Ver ou editar detalhes sem sair da página | `Aside` | `Modal` |
| Buscar, ordenar, paginar ou selecionar linhas | `DataTable` | `TableList` |
| Mostrar poucas linhas só para leitura | `TableList` | `DataTable` |
| Mostrar os dados de um único item | `DescriptionList` | `TableList` |

---

## Estrutura

### AppShell

A grade externa do sistema: menu lateral, cabeçalho e página. Os três filhos são obrigatórios para a grade funcionar.

```tsx
import { useState } from "react";
import {
  AppShell, Breadcrumb, Dropdown, DropdownItem, Header, HeaderProfile,
  Page, Sidebar, SidebarItem, SidebarTitle,
} from "design-system-zeroz";

export function Sistema({ children }: { children: React.ReactNode }) {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <AppShell>
      <Header
        onClick={() => setMenuAberto((aberto) => !aberto)}
        breadcrumb={
          <Breadcrumb
            items={[
              { pageName: "Início", href: "/" },
              { pageName: "Entregas", href: "/entregas" },
            ]}
          />
        }
      >
        <HeaderProfile name="Rui Prates" letter="Rui Prates">
          <Dropdown>
            <DropdownItem icon="logout" label="Sair" onClick={() => {}} />
          </Dropdown>
        </HeaderProfile>
      </Header>

      <Sidebar
        brand="/logo.svg"
        brandSize="md"
        toggle={menuAberto}
        setToggleSidebar={setMenuAberto}
      >
        <SidebarTitle title="Operação" />
        <SidebarItem title="Entregas" icon="local_shipping" fillIcon={false} isActive />
      </Sidebar>

      <Page namePage="Entregas">{children}</Page>
    </AppShell>
  );
}
```

### Page

Título, descrição, ações e conteúdo de uma tela. Já renderiza `<main>` e `<h1>`, então não crie outros dentro dela.

```tsx
<Page
  namePage="Pedido 48.211"
  description="Prometido para 11h30, em Joinville."
  withBackButton
  onClickBackButton={voltar}
  actions={<Button onClick={salvar}>Reagendar entrega</Button>}
>
  Conteúdo
</Page>
```

- O título é cortado com reticências quando não cabe. Seja breve.
- Use a descrição para um dado útil, não para explicar o título.

### Layout

Divide uma linha em colunas. Abaixo de 768 px, tudo empilha.

```tsx
<Layout columns="2 - Asymmetric">
  <section>Conteúdo principal (dois terços)</section>
  <section>Apoio (um terço)</section>
</Layout>
```

- Opções: `"1"`, `"2 - Symmetric"`, `"2 - Asymmetric"` e `"3 - Symmetric"`.
- Prefira a assimétrica: ela diz o que é mais importante. Três colunas iguais só para itens realmente equivalentes.

### Card

Superfície para um item independente: algo que se repete, seleciona ou abre.

```tsx
<Card>
  <CardHeader>
    <h2>Rota Vale do Itajaí</h2>
    <p>17 volumes, saída às 14h20</p>
  </CardHeader>
  <CardContent>Motorista: Rui Prates</CardContent>
  <CardFooter>
    <Button variant="secondary">Trocar motorista</Button>
  </CardFooter>
</Card>
```

- `CardHeader` recebe filhos. Ele não tem `title` nem `description`, embora a documentação no editor mostre isso.
- Não coloque card dentro de card. Um título e um espaço quase sempre bastam.

---

## Navegação

### Header e HeaderProfile

Barra superior com trilha e perfil. Exemplo completo em [AppShell](#appshell).

- O botão de menu só aparece em telas pequenas.
- O filho de `HeaderProfile` deve ser um `Dropdown`. Quem abre e fecha é o `HeaderProfile`, então não passe `visible`.
- A foto usa `avatar_src`, com sublinhado.

### Sidebar

Menu principal. `SidebarTitle` agrupa, `SidebarItem` navega e `SidebarSubItem` fica dentro de um item expansível.

```tsx
<Sidebar brand="/logo.svg" brandSize="md" toggle={aberto} setToggleSidebar={setAberto}>
  <SidebarTitle title="Operação" />
  <SidebarItem title="Entregas" icon="local_shipping" fillIcon isActive onClick={irParaEntregas} />
  <SidebarItem title="Frota" icon="directions_car" fillIcon={false}>
    <SidebarSubItem title="Veículos" active={false} onClick={irParaVeiculos} />
    <SidebarSubItem title="Manutenção" active={false} onClick={irParaManutencao} />
  </SidebarItem>
</Sidebar>
```

- Os itens são botões, não links: não abrem em nova aba nem funcionam com JavaScript desligado. Navegue pelo `onClick` com o seu roteador.
- Um item com filhos ignora o seu `isActive` e `onClick`, e começa sempre fechado.
- Até sete itens no primeiro nível. Use as palavras que a equipe usa, não "Gestão" ou "Módulos".

### Breadcrumb

Mostra onde a pessoa está em hierarquias de três níveis ou mais. O último item é a página atual.

```tsx
<Breadcrumb
  items={[
    { pageName: "Entregas", href: "/entregas" },
    { pageName: "Joinville", href: "/entregas/joinville" },
    { pageName: "Pedido 48.211", href: "/entregas/joinville/48211" },
  ]}
/>
```

- Os links são `<a>` comuns e recarregam a página em aplicações com roteador no cliente.
- Fica oculto abaixo de 768 px. Ofereça outro caminho de volta, como o `withBackButton` da `Page`.

### Tabs

Alterna visões do mesmo objeto. Não use para trocar de página.

```tsx
<Tabs
  tabs={[
    { label: "Percurso", content: <p>5 paradas</p> },
    { label: "Ocorrências (2)", content: <p>Cliente ausente às 11h42</p> },
  ]}
/>
```

- Sempre abre na primeira aba. Não dá para definir a inicial, saber qual está ativa nem ligar à URL.
- Trocar de aba desmonta o conteúdo. Guarde dados de formulário fora das abas.

### Pagination

Botões de anterior e próxima. O cálculo das páginas é seu. No `DataTable` ela já vem incluída.

```tsx
<Pagination
  variant="leftLabel"
  label="21–40 de 312 entregas"
  disabledLeft={pagina === 1}
  onClickLeft={() => setPagina(pagina - 1)}
  onClickRight={() => setPagina(pagina + 1)}
/>
```

- `label` é obrigatório até na variante `noLabel`.
- Diga o que está sendo contado. "Página 2 de 16" informa menos que "21–40 de 312 entregas".

### Link

Navega para outro endereço. Com `target="_blank"`, a proteção `noopener` é automática.

```tsx
<Link href="/entregas/48211">Ver pedido 48.211</Link>
```

- O texto deve fazer sentido sozinho. Evite "clique aqui" e "saiba mais".

---

## Ações

### Button

```tsx
<Button onClick={salvar}>Registrar coleta</Button>
<Button variant="secondary" onClick={cancelar}>Cancelar</Button>
<Button type="submit" isLoading={salvando}>Salvar rota</Button>
```

| `variant` | Quando |
|---|---|
| `primary` (padrão) | A ação principal, uma por tela |
| `secondary` | Todas as outras |
| `success` | Confirmação positiva, como "Aprovar" |
| `warning` | Pede cautela, mas dá para desfazer, como "Pausar cobrança" |
| `danger` | Apaga algo ou não tem volta, como "Excluir pedido" |

- No botão que envia o formulário, passe `type="submit"`. O padrão é `type="button"`.
- Tem a largura do conteúdo. Para ocupar o espaço todo, use `isFullWidth`.
- `icon` sem texto lança erro em desenvolvimento. Use `ButtonIcon`.
- Rótulo com verbo e objeto: "Registrar coleta", não "Enviar" ou "OK".

### ButtonIcon

Botão só com ícone, para ações conhecidas e repetidas.

```tsx
<ButtonIcon
  icon="print"
  aria-label="Imprimir etiqueta do pedido 48.211"
  appearance="plain"
  variant="secondary"
  size="md"
  onClick={imprimir}
/>
```

- `aria-label` é essencial: sem ele, leitores de tela não têm o que anunciar.
- `variant`, `appearance` e `size` são obrigatórios.
- Se a equipe precisar perguntar o que o ícone faz, use um `Button` com texto.

### Savebar

Barra de salvar que aparece quando há alterações pendentes.

```tsx
{alterado && (
  <Savebar
    label="Rota alterada e ainda não salva"
    labelSave="Salvar rota"
    labelCancel="Descartar"
    onClickSave={salvar}
    onClickCancel={cancelar}
  />
)}
```

### SavebarTrigger

Envolve campos, detecta mudanças e mostra a `Savebar` sozinho.

```tsx
<SavebarTrigger
  initialValues={{ nome: "Ana Lima", turno: "Manhã" }}
  onSubmit={async (valores) => {
    const resposta = await fetch("/api/perfil", {
      method: "PUT",
      body: JSON.stringify(valores),
    });
    if (!resposta.ok) throw new Error("Não foi possível salvar o perfil");
  }}
>
  <Input name="nome" label="Nome" />
  <InputSelect name="turno" label="Turno" options={["Manhã", "Tarde"]} onChange={() => {}} />
</SavebarTrigger>
```

- Devolva a `Promise` no `onSubmit`: a barra de progresso fica até ela terminar. Se falhar, a `Savebar` volta e as alterações continuam na tela. **Mostre o erro você mesmo.**
- Campos dentro de `<div>` funcionam se o `name` estiver em `initialValues`. Campos dentro de um componente seu não são alcançados.
- Todos os valores são texto. `Checkbox`, `Switch` e envio de arquivos não funcionam aqui: use a `Savebar` com seu próprio estado.

---

## Formulários

Valide ao sair do campo e ao enviar, não a cada tecla. A mensagem diz o que houve e como corrigir. Mais regras em [Padrões de UX](../ux-ui/05-padroes-de-ux.md#2-formulários).

### Input

Texto, e-mail, senha e outros tipos nativos. Aceita os atributos de `<input>`.

```tsx
<Input
  label="E-mail do destinatário"
  type="email"
  autoComplete="email"
  value={email}
  onChange={(evento) => setEmail(evento.target.value)}
  error={emailInvalido}
  textError="Falta o domínio. Exemplo: rui@transportes.com.br"
/>
```

- `type="password"` já traz o botão de mostrar a senha.
- A referência vai em `inputRef`.
- Coloque instruções no `label` ou em um texto ao lado. O `placeholder` some ao digitar.

### TextArea

```tsx
<TextArea
  label="O que aconteceu na entrega?"
  placeholder="Ex.: portão fechado, ninguém atendeu o interfone"
  value={relato}
  onChange={(evento) => setRelato(evento.target.value)}
/>
```

- `label` e `placeholder` são obrigatórios. Use `textError`; `errorText` é o nome antigo.

### InputNumber

Número com botões de mais e menos. Bom para quantidades pequenas.

```tsx
<InputNumber label="Volumes" min={1} max={40} value={volumes} onChange={setVolumes} />
```

- Enquanto a pessoa digita, só valores dentro do limite chegam ao `onChange`. Ao sair do campo, o valor é ajustado para o limite mais próximo.
- Os botões somam e subtraem 1.
- `onChange` recebe `undefined` quando o campo está vazio.

### InputSearch

Busca com botão de limpar e espera entre teclas.

```tsx
<InputSearch
  placeholder="Pedido, cidade ou motorista"
  aria-label="Buscar entregas"
  onDebouncedChange={(texto) => buscar(texto)}
  debounceMs={300}
/>
```

- `onDebouncedChange` espera a pessoa parar de digitar. Use-o para consultar a API; `onChange` dispara a cada tecla.
- No `placeholder`, diga por quais dados dá para buscar.

### InputSelect

Uma opção entre várias.

```tsx
<InputSelect
  label="Motivo do atraso"
  options={["Endereço incompleto", "Cliente ausente", "Veículo em manutenção"]}
  value={motivo}
  onChange={setMotivo}
/>
```

- As opções são só textos. Para trabalhar com códigos, converta na hora de enviar.
- `errorMessage` é o nome antigo de `textError`. Com `error`, a pessoa continua podendo trocar a opção.
- Pelo teclado: setas, Home, End, Enter, Esc e as primeiras letras da opção.
- Com `name`, o valor vai junto no envio de um `<form>`. Sem `label`, passe `aria-label`.

### DatePicker

Data em `DD/MM/AAAA`, digitada ou escolhida no calendário.

```tsx
<DatePicker label="Data da coleta" value={data} onChange={setData} />
```

- Começa em branco. Para sugerir hoje, passe a data em `value`.
- Uma data que não existe mostra erro sozinha. Para as suas regras, use `error` e `textError`.
- `onChange` recebe também datas incompletas, enquanto a pessoa digita. Confira antes de salvar.
- Não tem data mínima nem máxima. Valide ao receber.

### InputTime

Hora e minuto em 24 horas.

```tsx
<InputTime label="Prometido para" placeholder="hh:mm" value={hora} onChange={setHora} />
```

- `onChange` recebe valores parciais, como `"14:"`. Confira se o horário está completo antes de salvar.

### Checkbox

```tsx
<Checkbox
  label="Exige assinatura do destinatário"
  checked={exigeAssinatura}
  onChange={setExigeAssinatura}
/>
```

- `onChange` recebe `true` ou `false`, não o evento.
- Com `checked`, mostra sempre o valor que você passa. Sem `checked`, guarda o próprio estado.
- `modelValue` e `onUpdate` são os nomes antigos.
- Escreva a opção em forma positiva. "Não receber avisos" marcado confunde.

### Switch

Mesma API do `Checkbox`, para efeito imediato e sem botão de salvar.

```tsx
<Switch label="Avisar o cliente por SMS" checked={avisar} onChange={setAvisar} />
```

### RadioGroup

Uma opção entre poucas, todas visíveis.

```tsx
<RadioGroup
  label="Período da entrega"
  options={[
    { value: "manha", label: "Manhã, das 8h às 12h" },
    { value: "tarde", label: "Tarde, das 13h às 18h" },
    { value: "noite", label: "Noite, das 18h às 21h", disabled: true },
  ]}
  value={periodo}
  onChange={setPeriodo}
  error={semPeriodo}
  textError="Escolha um período para a entrega."
/>
```

- Tab entra no grupo uma vez; as setas mudam a opção.
- Com `name`, o valor vai junto no envio de um `<form>`.
- De duas a cinco opções. Acima disso, use `InputSelect`.
- `direction="row"` coloca as opções lado a lado, e elas quebram de linha se faltar espaço.

### RadioButton

Uma opção solta, para montar um layout próprio, como cartões de planos. Controle com `checked` e `onChange`.

- Não funciona com as setas do teclado: cada opção recebe o Tab. Para uma lista comum, use `RadioGroup`.

### Slider

Valor aproximado dentro de uma faixa, com campo numérico ao lado.

```tsx
<Slider label="Raio de atendimento (km)" min={0} max={50} step={5} value={raio} onChange={setRaio} />
```

- Os passos contam a partir de `min`: com mínimo 5 e passo 10, os valores são 5, 15, 25.
- Pelo teclado: setas, Home, End, Page Up e Page Down.
- Não há `disabled`.

### FileUploader

```tsx
<FileUploader
  title="Comprovante de entrega"
  description="PDF ou imagem, até 5 MB"
  accept=".pdf,image/*"
  maxFileSize={5}
  buttonLabel="Escolher arquivo"
  typeIconButton="upload"
  onChange={setArquivos}
/>
```

- Arquivos acima do limite aparecem na lista com erro, mas não chegam ao `onChange`.
- `accept` só filtra a janela de seleção. Valide o tipo no servidor.

### ImageUploader

Envio de imagens com prévia, por clique ou arrastando.

```tsx
<ImageUploader
  title="Foto do local"
  proportion="16/9"
  labelDropzone="Clique ou arraste a foto"
  iconDropzone="add_a_photo"
  maxFileSize={5}
  value={fotos}
  onChange={setFotos}
/>
```

- Clicar e arrastar seguem as mesmas regras: só imagens, até o limite de tamanho. Valide também no servidor.
- Ao remover tudo, você recebe uma lista vazia, não `null`.

---

## Retorno ao usuário

### Notification

`inline` fica no fluxo da página:

```tsx
<Notification
  isOpen
  type="inline"
  variant="warning"
  icon="warning"
  title="BR-470 interditada no km 58"
  description="8 entregas para Blumenau devem atrasar cerca de 2 horas."
/>
```

`float` é o aviso temporário. Use com `NotificationContainer`, que cuida da posição e da animação:

```tsx
import { useState } from "react";
import { Button, NotificationContainer } from "design-system-zeroz";

export function RegistrarColeta() {
  const [avisos, setAvisos] = useState<{ id: string; title: string }[]>([]);

  function registrar() {
    const id = crypto.randomUUID();
    setAvisos((atuais) => [...atuais, { id, title: "Coleta das 14h20 registrada" }]);
  }

  return (
    <>
      <Button onClick={registrar}>Registrar coleta</Button>
      <NotificationContainer
        notifications={avisos.map((aviso) => ({
          ...aviso,
          icon: "check_circle",
          variant: "success" as const,
          dismissible: true,
          onClose: () =>
            setAvisos((atuais) => atuais.filter((atual) => atual.id !== aviso.id)),
        }))}
      />
    </>
  );
}
```

- Sem `dismissible`, o aviso some em 5 segundos e chama `onClose`. Retire o item da sua lista nele.
- `danger` para falhas, `warning` para riscos, `info` para novidades. `danger` e `warning` são anunciados na hora por leitores de tela.
- Erros e informações importantes não devem ficar só em um aviso que desaparece.

### Loading

Espera curta, sem duração conhecida.

```tsx
<Loading variant="default" message="Calculando a melhor rota" />
```

- Para botões, use `isLoading` do `Button`.

### Skeleton

Ocupa o lugar do conteúdo enquanto carrega, com o mesmo tamanho.

```tsx
<Skeleton width="240px" height="24px" />
```


### Progress

Avanço com percentual conhecido. Fica verde em 100.

```tsx
<Progress value={65} label="Importando pedidos" />
```

- `label` é só para leitores de tela. Mostre também um texto, como "130 de 200 pedidos".
- Sem percentual, use `indeterminate`, mantendo `value={0}`.

### ProgressIndicator

Uma etapa de um processo. Monte a sequência com vários.

```tsx
<div style={{ display: "flex" }}>
  <ProgressIndicator step="Endereço" state="completed" direction="row" widthFull />
  <ProgressIndicator step="Volumes" state="current" direction="row" widthFull />
  <ProgressIndicator step="Conferência" state="default" direction="row" widthFull />
</div>
```

- Estados: `default`, `current`, `completed`, `error` e `disable`.
- Só use etapas se houver uma ordem obrigatória.

### EmptyState

```tsx
<EmptyState
  icon="local_shipping"
  title="Nenhuma entrega para Blumenau hoje"
  description="A próxima rota da região sai na quinta-feira."
  actions={<Button onClick={criarRota}>Criar rota extra</Button>}
/>
```

- Diferencie primeiro uso, busca sem resultado e erro. Cada um pede um texto e uma ação.
- O título é sempre `<h3>`. Confira a hierarquia da página.

### Badge

Situação de um item.

```tsx
<Badge label="Atrasada" type="light" variant="warning" />
```

- `type` e `variant` são obrigatórios. Variantes: `default`, `primary`, `success`, `warning`, `danger` e `info`.
- Marque a exceção, não a regra. Se quase tudo está "No prazo", não marque.

### Tag

Categoria ou filtro aplicado, com opção de remover.

```tsx
<Tag content="Joinville" variant="secondary" onClose={() => removerFiltro("Joinville")} />
```

- Remova o item da sua lista no `onClose`. Se ele continuar nela, a etiqueta volta a aparecer.

### Tooltip

Dica curta e dispensável.

```tsx
<Tooltip text="Conta a partir da saída do depósito" direction="top">
  <Button variant="secondary">Tempo de rota</Button>
</Tooltip>
```

- Envolva um elemento que receba foco, ou a dica não aparece pelo teclado.
- Não depende só dela: em telas de toque, pode não aparecer.

---

## Sobreposições

### Modal

Interrompe para pedir uma decisão. Prende o foco e o devolve ao fechar.

```tsx
<Modal
  isOpen={aberto}
  onClose={fechar}
  dismissible
  title="Cancelar a rota Vale do Itajaí?"
  description="17 volumes voltam para o depósito e os clientes serão avisados."
  footer={
    <FooterModal>
      <div style={{ display: "flex", gap: "var(--s-spacing-xx-small)" }}>
        <Button variant="secondary" onClick={fechar}>Manter rota</Button>
        <Button variant="danger" onClick={cancelarRota}>Cancelar rota</Button>
      </div>
    </FooterModal>
  }
/>
```

- `onClose` é chamado pelo X, por Esc e pelo clique fora. `hideModal` é o nome antigo.
- `description` é obrigatória. O conteúdo vai em `content`, dentro de `ContentModal`.
- Sem `dismissible`, Esc e o clique fora não fecham. Garanta um botão de saída.
- Conteúdo maior que a tela rola dentro do Modal. Se for sempre longo, use `Aside`.
- Título com a pergunta e botões com a resposta. Nunca "Tem certeza?" com "Sim" e "Não".

### Aside

Painel lateral para ver ou editar sem perder a página de vista.

```tsx
import { Aside, AsideContent, AsideFooter, Button, useAside } from "design-system-zeroz";

export function DetalhesDoPedido() {
  const { isOpen, openAside, closeAside } = useAside();

  return (
    <>
      <Button variant="secondary" onClick={openAside}>Ver ocorrências</Button>
      <Aside
        isOpen={isOpen}
        onClose={closeAside}
        title="Pedido 48.211"
        description="2 ocorrências hoje"
        content={<AsideContent>11h42: cliente ausente</AsideContent>}
        footer={
          <AsideFooter>
            <Button onClick={closeAside}>Reagendar entrega</Button>
          </AsideFooter>
        }
      />
    </>
  );
}
```

- `toggleAside` é o nome antigo de `onClose`.
- O conteúdo continua montado quando fechado. Limpe os formulários você mesmo.

### Dropdown

Lista de ações. O `Dropdown` só mostra ou esconde: abrir, fechar ao clicar fora e fechar com Esc são por sua conta.

```tsx
<div>
  <Button
    variant="secondary"
    aria-expanded={aberto}
    onClick={() => setAberto(!aberto)}
  >
    Ações do pedido
  </Button>
  <Dropdown visible={aberto}>
    <DropdownTitle label="Pedido 48.211" />
    <DropdownItem icon="print" label="Imprimir etiqueta" onClick={imprimir} />
    <DropdownItem icon="event" label="Reagendar" onClick={reagendar} />
  </Dropdown>
</div>
```

- Feche o menu dentro do `onClick` de cada item.
- Não existe item desabilitado nem destrutivo. Para ações de risco, confirme com um `Modal`.

### CardDropdown

Conteúdo que expande ao clicar no título.

```tsx
<CardDropdown
  title="Paradas da rota"
  description="5 cidades, 142 km"
  content={<p>Joinville, Araquari, Barra Velha, Itajaí, Blumenau</p>}
/>
```

- Começa sempre fechado, e você não consegue abrir ou acompanhar por código.
- A altura é medida ao abrir. Conteúdo que cresce depois pode ser cortado.
- Não esconda o que a maioria das pessoas vai precisar.

---

## Dados

### DataTable

Tabela com busca, ordenação, seleção e paginação. **A busca e a ordenação são suas**: o componente só avisa o que a pessoa pediu.

```tsx
import { useMemo, useState } from "react";
import { DataTable, type SortState } from "design-system-zeroz";

const colunas = [
  { key: "pedido", label: "Pedido" },
  { key: "destino", label: "Destino" },
  { key: "prometido", label: "Prometido" },
];

const entregas = [
  { id: "48211", pedido: "48.211", destino: "Joinville, SC", prometido: "11h30" },
  { id: "48219", pedido: "48.219", destino: "Blumenau, SC", prometido: "12h00" },
];

export function TabelaDeEntregas() {
  const [busca, setBusca] = useState("");
  const [ordem, setOrdem] = useState<SortState | null>(null);

  const linhas = useMemo(() => {
    const filtradas = entregas.filter((entrega) =>
      entrega.destino.toLowerCase().includes(busca.toLowerCase()),
    );
    if (!ordem || ordem.direction === "default") return filtradas;

    const chave = colunas[ordem.columnIndex].key as keyof (typeof entregas)[number];
    const sentido = ordem.direction === "asc" ? 1 : -1;
    return [...filtradas].sort((a, b) => a[chave].localeCompare(b[chave]) * sentido);
  }, [busca, ordem]);

  return (
    <DataTable
      ariaLabel="Entregas de hoje"
      columns={colunas}
      data={linhas}
      skeleton={false}
      rowsPerPage={10}
      onSearch={setBusca}
      onSort={setOrdem}
    />
  );
}
```

- Dê um `id` único a cada linha.
- A busca só dispara com Enter. Avise a equipe.
- Memorize `data` com `useMemo`: uma lista nova a cada renderização volta para a página 1.
- **Pagine na API acima de algumas centenas de linhas**, com `page`, `totalItems` e `onPageChange` juntos. O componente mede o texto de todas as células quando os dados mudam.
- A altura acompanha as linhas. Com mais de uma página, a última reserva espaço para os botões não mudarem de lugar.
- Colunas que não cabem rolam na horizontal, com a primeira fixa. Pelo teclado: Tab até a tabela e setas.
- O texto de tabela vazia é fixo e fala em pesquisa. Para "nada cadastrado", mostre um `EmptyState` no lugar da tabela.

### TableList

Tabela simples de leitura.

```tsx
<TableList
  size="sm"
  columns={["Pedido", "Destino", "Situação"]}
  data={[
    ["48.211", "Joinville, SC", <Badge key="s" label="Atrasada" type="light" variant="warning" />],
    ["48.219", "Blumenau, SC", "No prazo"],
  ]}
/>
```

- É montada com `<div>`, por colunas: leitores de tela não a reconhecem como tabela, e linhas com alturas diferentes desalinham. Para dados essenciais, use `DataTable` ou `<table>`.

### DescriptionList

Pares de rótulo e valor de um único item.

```tsx
<DescriptionList
  direction="row"
  items={[
    { title: "Motorista", description: "Rui Prates" },
    { title: "Observação" },
  ]}
/>
```

- Sem `description`, mostra "—".

---

## Identidade

### Avatar

```tsx
<Avatar size="md" letter="Rui Prates" />
```

- Ordem: `src`, depois as iniciais de `letter`, depois um ícone. Se a imagem falhar, aparece a próxima da lista.
- Passe `alt` só quando o nome não estiver escrito ao lado.

### Brand

Logotipo com altura controlada: `sm` 24 px, `md` 32 px, `lg` 40 px.

```tsx
<Brand src="/logo.svg" alt="Transportes Prates" size="md" />
```

### Icon

Ícones do [Material Symbols](https://fonts.google.com/icons), pelo nome.

```tsx
<Icon icon="local_shipping" size="sm" />
<Icon icon="error" size="sm" title="Entrega com problema" />
```

- Sem `title`, é decorativo e leitores de tela o ignoram.
- Evite `rocket_launch`, `bolt` e `auto_awesome` como enfeite. São os ícones que toda tela gerada usa.

### Image

`<img>` com opção de esqueleto.

```tsx
<Image src="/doca-b2.jpg" alt="Doca B2 vista do pátio" width="640" height="360" loading="lazy" />
```

- Largura e altura são textos com o número em pixels. Sempre informe, para evitar saltos no layout.
- Use fotos reais do seu contexto. Um banco de imagens genérico denuncia mais do que a falta de foto.

---

## Gráficos

Os três são desenhados só no navegador: no HTML do servidor, aparece um espaço vazio do mesmo tamanho, ou o `skeleton`, se ativo. A largura é fixa em pixels. Para acompanhar o contêiner, meça-o:

```tsx
import { useEffect, useRef, useState } from "react";
import { LineChart } from "design-system-zeroz";

export function EntregasPorMes() {
  const caixa = useRef<HTMLDivElement>(null);
  const [largura, setLargura] = useState(0);

  useEffect(() => {
    if (!caixa.current) return;
    const observador = new ResizeObserver(([entrada]) =>
      setLargura(entrada.contentRect.width),
    );
    observador.observe(caixa.current);
    return () => observador.disconnect();
  }, []);

  return (
    <div ref={caixa}>
      <h2>Atrasos caíram depois da troca de rota, em março</h2>
      {largura > 0 && (
        <LineChart
          width={largura}
          height={240}
          curveType="linear"
          data={[
            { month: "Jan", atrasos: 61 },
            { month: "Fev", atrasos: 58 },
            { month: "Mar", atrasos: 34 },
            { month: "Abr", atrasos: 29 },
          ]}
          seriesStyles={{ atrasos: { color: "var(--s-color-chart-1)" } }}
        />
      )}
    </div>
  );
}
```

Vale para todos:

- O título diz a conclusão, não o assunto.
- Use `var(--s-color-chart-1)` a `10`. Uma série sem cor recebe uma delas.
- Durante a carga, passe `skeleton` com as mesmas medidas, `caption` e `seriesStyles`: o espaço reservado é o do gráfico final. Ele já aparece no HTML do servidor.
- Não diferencie séries só pela cor. Use `label` ou `caption`, e ofereça os números em uma tabela.

### LineChart

Evolução no tempo.

- O eixo X é sempre a chave `month`, mesmo para dias ou categorias. Todas as outras chaves da primeira linha viram séries.
- O padrão `curveType="natural"` arredonda a linha e sugere valores que não existem. Prefira `"linear"`.

### BarChart

Comparação entre categorias. Mesma estrutura de dados do `LineChart`.

```tsx
<BarChart
  width={480}
  height={240}
  label
  data={[
    { month: "Joinville", atrasos: 14 },
    { month: "Blumenau", atrasos: 9 },
    { month: "Itajaí", atrasos: 6 },
  ]}
  seriesStyles={{ atrasos: { color: "var(--s-color-chart-1)" } }}
/>
```

- Ordene do maior para o menor, a não ser que exista uma ordem natural.

### PieChart

Partes de um todo, com poucas fatias.

```tsx
<PieChart
  type="donut"
  width={280}
  height={280}
  innerRadius={70}
  outerRadius={100}
  dataKey="quantity"
  nameKey="keyName"
  label="entregas"
  caption
  data={[
    { keyName: "No prazo", quantity: 38, fill: "var(--s-color-chart-1)" },
    { keyName: "Atrasadas", quantity: 3, fill: "var(--s-color-chart-5)" },
  ]}
/>
```

- Acima de cinco itens, os menores são agrupados em "Outros". Um item seu com esse nome entra no mesmo grupo.
- O tooltip de "Outros" detalha até seis itens. Com mais, mostra os cinco maiores e soma o restante. Se todos importam, ofereça uma tabela.
- Para comparar valores parecidos, use `BarChart`.
