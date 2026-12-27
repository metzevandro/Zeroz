# 03 · Identidade visual: como não parecer feito por IA

Uma interface parece "feita por IA" quando ninguém tomou decisões: ela usa o padrão de tudo. O padrão do Zeroz é roxo `#9333ea`, fonte Inter, cantos de 8 px e botão com relevo, uma combinação muito comum em telas geradas. **Se você só instalar e usar, seu projeto vai parecer com muitos outros.**

A diferença vem de três lugares, nesta ordem de impacto: **conteúdo real, composição e tema**.

| Tudo no padrão | Com decisões |
|---|---|
| ![Três cards iguais, com ícone, texto vago e botão roxo "Ver mais"](img/generica.png) | ![Tela de entregas com tabela de atrasos, dados da próxima coleta e uma única ação verde](img/propria.png) |

As duas telas usam só componentes do Zeroz.

## 1. Conteúdo: escreva o que só o seu produto diria

Teste: troque o nome do produto pelo de um concorrente. Se o texto continuar servindo, ele não diz nada.

| Genérico | Específico |
|---|---|
| "Dashboard" | "Entregas de hoje" |
| "Gerencie tudo em um só lugar" | "3 de 41 estão atrasadas. A próxima coleta sai às 14h20." |
| "Ver mais" | "Ver as 3 atrasadas" |
| "Nenhum item encontrado" | "Nenhuma entrega para Blumenau hoje" |
| "Algo deu errado" | "O CEP 89010 não existe. Confira o número com o cliente." |
| "João Silva", "+100%", "R$ 10.000" | Dados com a irregularidade dos reais: "Rui Prates", "17 volumes", "R$ 8.312,40" |

Corte também:

- Emoji e ✨ em títulos.
- Verbos vazios: potencialize, revolucione, eleve, transforme, desbloqueie.
- Subtítulo que repete o título com outras palavras.
- Título Com Todas As Iniciais Maiúsculas, que não é o costume em português.

## 2. Composição: a tela segue a tarefa

Antes de abrir o editor, responda: **qual pergunta a pessoa veio responder nesta tela?** O maior elemento da tela é a resposta.

| Reflexo automático | Em vez disso |
|---|---|
| Três cards iguais lado a lado | Um conteúdo principal e um de apoio: `Layout columns="2 - Asymmetric"` |
| Tudo dentro de `Card` | Título e espaço já agrupam. Use `Card` para algo que se move, seleciona ou repete |
| Quatro números grandes no topo | Só números que mudam uma decisão, em uma frase, se couber |
| Ícone em todo título e botão | Ícone só quando ajuda a localizar algo. Em uma lista de ações, ou todas têm ou nenhuma tem |
| `Badge` em cada linha | Marque só a exceção: se 38 de 41 estão "No prazo", destaque as 3 que não estão |
| Vários botões primários | Um por tela. Os outros são `secondary` ou `Link` |
| Gráfico para enfeitar | Gráfico quando a forma importa (tendência, pico). Para três valores, use uma tabela |
| Tudo centralizado | Alinhe à esquerda e deixe o centro para estados vazios |
| Mesmo espaço entre tudo | Perto o que é relacionado (`--s-spacing-xx-small`), longe o que não é (`--s-spacing-large`) |

Exemplo da tela da direita:

```tsx
import { Button, DescriptionList, Layout, Page, TableList } from "design-system-zeroz";

export function EntregasDeHoje() {
  return (
    <Page
      namePage="Entregas de hoje"
      description="3 de 41 estão atrasadas. A próxima coleta sai às 14h20."
      actions={<Button>Registrar coleta</Button>}
    >
      <Layout columns="2 - Asymmetric">
        <section>
          <h2>Atrasadas</h2>
          <TableList
            size="sm"
            columns={["Pedido", "Destino", "Prometido", "Motivo"]}
            data={[
              ["48.211", "Joinville, SC", "11h30", "Endereço incompleto"],
              ["48.219", "Blumenau, SC", "12h00", "Cliente ausente"],
              ["48.240", "Itajaí, SC", "12h45", "Veículo em manutenção"],
            ]}
          />
        </section>
        <section>
          <h2>Coleta das 14h20</h2>
          <DescriptionList
            direction="row"
            items={[
              { title: "Motorista", description: "Rui Prates" },
              { title: "Volumes", description: "17" },
              { title: "Doca", description: "B2" },
            ]}
          />
        </section>
      </Layout>
    </Page>
  );
}
```

## 3. Tema: crie a sua marca

Você não precisa alterar o Zeroz. Escolha um nome, coloque em `data-company` e carregue este arquivo **depois** do CSS do pacote:

```css
/* tema.css, usado com <html data-company="acme"> */
@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&display=swap");

:root[data-company="acme"] {
  /* Cor da marca: 7 tons, do mais escuro ao mais claro */
  --b-color-darkness: #0b3b36;
  --b-color-dark: #0d4f48;
  --b-color-medium: #0f5f56; /* hover */
  --b-color-base: #11756a; /* botões, links, seleção */
  --b-color-soft: #4fb8ab; /* links e foco no escuro */
  --b-color-light: #d3ece8;
  --b-color-lightness: #eef8f6; /* fundos suaves */

  /* Fonte: vale para todos os textos */
  --s-font-family: "IBM Plex Sans", system-ui, sans-serif;

  /* Tamanhos e pesos: só os que quiser mudar */
  --s-typography-heading-x-large: 600 1.75rem / 2.25rem var(--s-font-family);
  --s-typography-heading-large: 600 1.375rem / 1.75rem var(--s-font-family);
  --s-typography-heading-medium: 600 1.125rem / 1.5rem var(--s-font-family);

  /* Cantos */
  --s-border-radius-small: 2px;
  --s-border-radius-medium: 4px;
  --s-border-radius-large: 8px;

  /* Botões e cards planos (apague este bloco para manter o relevo) */
  --s-shadow-edge: 0 0 #0000;
  --s-shadow-bevel: 0 0 #0000;
  --s-shadow-action: 0 0 #0000;
  --s-shadow-card: 0 0 #0000;
}

/* Neutros: só no claro, para não afetar o tema escuro */
:root[data-company="acme"]:not([data-theme="dark"]) {
  --s-color-background-default: #fbfaf7;
  --s-color-fill-default-hover: #f4f2ec;
  --s-color-fill-default-light: #f2efe8;
  --s-color-border-default: #dedacf;
}
```

**Não copie estes valores como estão**, ou eles viram o novo padrão genérico. Use a estrutura e decida:

| Decisão | De onde tirar |
|---|---|
| Cor | Do que já existe: logotipo, embalagem, uniforme, fachada. Se a marca for mesmo roxa, mantenha e mude o resto |
| Neutros | Levemente puxados para a temperatura da marca. Cinza azulado é o padrão de quase todo mundo |
| Fonte | A da marca, se funcionar em 14 px, com algarismos legíveis e acentos completos |
| Cantos | Retos passam rigor; arredondados, informalidade. Escolha um caráter e mantenha |
| Sombra | Ou borda, ou sombra. As duas em tudo é ruído |

### Contraste mínimo

Confira cada par com um verificador WCAG antes de publicar:

| Par | Mínimo | Neste exemplo |
|---|---|---|
| Branco sobre `--b-color-base` | 4,5:1 | 5,56:1 |
| `--b-color-base` sobre o fundo claro | 4,5:1 | 5,33:1 |
| `--b-color-base` sobre `--b-color-lightness` | 4,5:1 | 5,14:1 |
| `--b-color-soft` sobre o fundo escuro `#0e1524` | 4,5:1 | 7,62:1 |

## 4. Se você usa IA para montar as telas

Ferramentas de IA voltam ao padrão quando falta informação. Dê o contexto que falta:

```text
Monte a tela [nome] com componentes de design-system-zeroz e tokens --s-*.

Quem usa: [pessoa, situação e aparelho. Ex.: conferente em pé na doca, com tablet]
Pergunta que a tela responde: [uma só]
Ação principal: [uma só, verbo + objeto]
Dados reais: [cole de 5 a 10 linhas verdadeiras, sem dados pessoais]

Regras:
- Siga docs/guia/02-componentes.md. Não invente componentes nem props.
- Não use: três cards iguais, emoji, ícone decorativo, Badge no que é normal,
  mais de um botão primário, texto que serviria para outro produto.
- Inclua os estados carregando, vazio e erro, com texto específico desta tela.
- No fim, liste o que você supôs e o que não conseguiu verificar.
```

Depois, revise você. A IA não sabe quais dados importam para quem usa.

## 5. Revisão antes de publicar

- [ ] Troquei o nome do produto pelo de um concorrente e os textos deixaram de fazer sentido
- [ ] `data-company` aponta para a minha marca, com fonte e cantos escolhidos
- [ ] A maior coisa da tela responde à pergunta principal
- [ ] Existe um só botão primário
- [ ] Tirei um `Card`, um ícone e um `Badge` e nada se perdeu
- [ ] Testei com dados feios: nome longo, zero itens, 500 itens, valor negativo
- [ ] Os estados vazio e de erro têm texto próprio
- [ ] Passei pela tela só com o teclado, no claro e no escuro
