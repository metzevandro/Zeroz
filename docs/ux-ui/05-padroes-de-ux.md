# 05 · Padrões de UX

Como combinar os componentes para resolver situações recorrentes. Cada padrão diz **quando usar**, **como montar** e **o que evitar**.

## 1. Hierarquia de ações

- **Uma** ação primária (`Button variant="primary"`) por contexto (página, modal, card).
- Ações de apoio (Cancelar, Voltar) → `secondary`.
- Confirmações positivas → `success`. Cuidado/destruição → `warning` (até existir `danger`, ver [08 · UX-01](08-auditoria-inicial.md)).
- Ordem em rodapés de modal/formulário: **secundária à esquerda, primária à direita**, alinhadas à direita (`FooterModal`).
- Rótulo = **verbo + objeto**: "Salvar alterações", "Excluir projeto". Evite "OK", "Sim", "Enviar" soltos.
- Ação indisponível: prefira explicar o motivo (texto de apoio ou `Tooltip` **mais** texto acessível) a só desabilitar.

## 2. Formulários

| Regra | Detalhe |
|---|---|
| Layout | Uma coluna; `--s-spacing-small` entre campos; agrupe com títulos |
| Label | Sempre visível e acima do campo; placeholder é só exemplo |
| Obrigatoriedade | Marque o que é **obrigatório** ou o que é **opcional** — seja consistente na tela toda |
| Validação | No `blur` e no envio; remova o erro ao corrigir. Não valide a cada tecla antes do primeiro blur |
| Mensagem de erro | `error` + `textError`: _o que houve + como corrigir_. Ex.: "Informe um e-mail válido, como nome@empresa.com" |
| Erros no envio | Mover foco ao 1º campo inválido; resumo no topo para formulários longos |
| Envio | Botão primário com `isLoading`; mantenha dados preenchidos em caso de falha |
| Salvar | Formulários de edição longos → `Savebar` aparece quando há alterações pendentes (e some ao salvar/descartar) |
| Seleção | 2–5 opções visíveis → `RadioButton`; várias → `Checkbox`; ligar/desligar com efeito imediato → `Switch`; lista longa → `InputSelect` |
| Datas/horas | `DatePicker`/`InputTime` mostram formato esperado em pt-BR (dd/mm/aaaa, 24 h) |
| Busca | `InputSearch` com resultado anunciado (ver 03, status) |
| Upload | `FileUploader`/`ImageUploader`: mostre tipos/tamanho aceitos **antes**, progresso e erro por arquivo |

## 3. Feedback ao usuário

Escolha pelo **peso** da mensagem:

| Situação | Componente | Anúncio |
|---|---|---|
| Resultado de ação rápida (salvou, copiou) | `Notification type="float"` `variant="success"` | `role="status"` |
| Aviso persistente na página/seção | `Notification type="inline"` | `role="status"` |
| Erro que bloqueia | `Notification inline` perto do problema (ou `textError`) | `role="alert"` |
| Confirmação que exige decisão | `Modal` | foco move para o modal |
| Contagem/estado de item | `Badge`, `Tag` | texto acessível |

Regras
- Toast **não** é o único lugar de uma informação crítica (some).
- Mensagem de sucesso é breve ("Alterações salvas"); erro explica causa e saída.
- Máximo de 1–2 toasts visíveis; sem empilhar.

## 4. Carregamento e estados vazios

| Situação | Use | Observação |
|---|---|---|
| Carga inicial de página/lista/tabela com layout conhecido | `Skeleton` (ou `isSkeleton`) | Mesmo tamanho do conteúdo final (evita salto de layout) |
| Ação do usuário em andamento | `isLoading` no botão | Não desmonta o botão |
| Processo com duração/etapas conhecidas | `Progress` / `ProgressIndicator` | Mostre % ou etapa atual |
| Espera curta e indefinida | `Loading` com `message` | Texto acessível |
| Lista/tabela sem itens | `EmptyState` | Ícone + título + explicação + **ação** |
| Erro de carga | `EmptyState`/`Notification` + "Tentar novamente" | Nunca tela em branco |

Três tipos de vazio: **primeiro uso** (convide a criar), **sem resultados** (sugira limpar filtros), **erro** (ofereça tentar de novo).

## 4.1 Ações destrutivas

1. Rótulo explícito: "Excluir projeto" (não "Confirmar").
2. `Modal` de confirmação **nomeando o que será perdido** e se é irreversível.
3. Botão destrutivo (`warning`/futuro `danger`) à direita; **foco inicial no botão seguro** (Cancelar).
4. Prefira **desfazer** (toast com ação) quando tecnicamente viável.

## 5. Navegação

- **`AppShell`** como raiz; **`Header`** (identidade, perfil) + **`Sidebar`** (seções principais) + **`Breadcrumb`** (localização em hierarquias ≥ 3 níveis).
- Item atual sempre marcado (`aria-current="page"` + destaque visual não apenas por cor).
- **`Tabs`** alternam visões do **mesmo** objeto; não use para navegar entre páginas.
- **`Pagination`** acompanha `DataTable`/listas longas; informe "Exibindo X–Y de Z".
- Links (`Link`) navegam; botões (`Button`) executam ações. Nunca troque.

## 6. Qual sobreposição usar

| Necessidade | Componente |
|---|---|
| Decisão/tarefa curta que bloqueia o fundo | `Modal` |
| Detalhe/edição contextual mantendo a página visível | `Aside` |
| Ações ou opções de um item | `Dropdown` / `CardDropdown` |
| Dica curta, **complementar** | `Tooltip` |

Regras: uma sobreposição por vez; sem Modal dentro de Modal; `Tooltip` jamais contém ação nem informação essencial.

## 7. Tabelas e listas

- `DataTable` para dados comparáveis com ordenação/paginação; `TableList`/`DescriptionList` para leitura simples.
- Cabeçalho claro, coluna de ação à direita, números alinhados à direita.
- Estados: carregando (`Skeleton`), vazio (`EmptyState`), erro.
- Em telas pequenas, priorize colunas e permita rolagem horizontal com indicação; nunca esconda a ação principal.

## 8. Responsividade

- Mobile-first; `Layout` empilha colunas em ≤ 768 px.
- `Sidebar` recolhe em mobile; ações essenciais continuam alcançáveis.
- Alvos de toque ≥ 44 px; evite `ButtonIcon size="sm"` em mobile.
- Nunca esconda funcionalidade em mobile; reorganize.

## 9. Microcopy (pt-BR)

| Faça | Evite |
|---|---|
| Voz ativa, direta, "você" | Voz passiva, jargão ("Erro 500", "Exceção") |
| Diga o que fazer: "Tente novamente em alguns minutos" | Culpar: "Você digitou errado" |
| Verbo + objeto nos botões | "Clique aqui", "OK" |
| Frases curtas, sentença com inicial maiúscula | CAIXA ALTA, pontuação exagerada!!! |
| Datas dd/mm/aaaa, moeda `R$ 1.234,56`, 24 h | Formatos ambíguos |
| Termos consistentes (sempre "Excluir", não alterne com "Remover/Apagar") | Sinônimos no mesmo fluxo |
| Inclusivo e neutro quando possível | Metáforas culturais, gírias |

Modelos
- **Erro de campo:** "{O que houve}. {Como corrigir}."
- **Sucesso:** "{Objeto} {particípio}." → "Projeto salvo."
- **Vazio:** "{Nada aqui ainda}. {Convite à ação}."
- **Confirmação destrutiva:** título "Excluir {objeto}?", corpo "{Consequência}. Esta ação não pode ser desfeita.", botões "Cancelar" / "Excluir {objeto}".

## 10. Checklist de revisão de uma tela

- [ ] Um `h1`; hierarquia de títulos sem saltos; landmarks (`header`, `nav`, `main`)
- [ ] Uma ação primária visível
- [ ] Todos os estados considerados: carregando, vazio, erro, sucesso, offline
- [ ] Fluxo completo por teclado; foco visível e ordem lógica
- [ ] Mensagens com causa + solução; nada só por cor
- [ ] Funciona em 320 px, 200% de zoom, claro e escuro
- [ ] Só componentes/tokens do DS (sem estilos soltos)
