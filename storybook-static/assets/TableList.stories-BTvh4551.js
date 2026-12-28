import{r as f,j as a,R as S}from"./iframe-adQB1mLF.js";import{B as t}from"./Badge-ChEtpU1Z.js";import{T as l}from"./Tooltip-BgYEFMBe.js";import{B as c}from"./ButtonIcon-BCwoaOje.js";import{P as A}from"./Pagination-DF14sepr.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Co4Sd6Nz.js";import"./Skeleton-gSZTHGNN.js";function j(){const e=f.useRef(null),[r,n]=f.useState(!1);return f.useEffect(()=>{const s=e.current;if(!s)return;const o=()=>n(s.scrollWidth>s.clientWidth);o();const i=new ResizeObserver(o);return i.observe(s),()=>i.disconnect()},[]),{containerRef:e,isOverflowed:r}}function D(e,r){return e.map((n,s)=>r.map(o=>o[s]))}function w({columns:e}){return a.jsx("div",{className:"table-container",children:e.map((r,n)=>a.jsx("div",{className:"th",children:r},n))})}function C({columns:e,size:r}){return a.jsx("div",{className:"table-container",children:e.map((n,s)=>a.jsx("div",{className:"table-column",children:n.map((o,i)=>a.jsx("div",{className:`td ${r} border`,children:o},i))},s))})}const E=({columns:e,data:r,size:n})=>{const{containerRef:s,isOverflowed:o}=j(),i=D(e,r);return a.jsx("div",{className:`zz-table-list-root ${o?"overflow-ativo":""}`,ref:s,role:o?"group":void 0,"aria-label":o?"Tabela com rolagem horizontal":void 0,tabIndex:o?0:void 0,children:a.jsxs("div",{className:"table",children:[a.jsx(w,{columns:e}),a.jsx(C,{columns:i,size:n})]})})},G={title:"Components/TableList",component:E,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
O **TableList** renderiza uma tabela de dados orientada a colunas com cabeçalhos,
densidade de linha configurável e detecção automática de scroll horizontal.

A tabela é internamente transposta — os dados são fornecidos no formato
linha × coluna, mas renderizados coluna × linha para fixar a primeira coluna
com \`position: sticky\`.

> A prop **\`data\`** é uma matriz 2D de \`React.ReactNode\` —
> cada célula aceita qualquer conteúdo React: texto, Badge, ButtonIcon, Link, etc.

### Densidade
| size   | padding da célula      | uso recomendado                      |
|--------|------------------------|--------------------------------------|
| \`"sm"\` | xx-small / small       | Dashboards densos, muitas linhas     |
| \`"md"\` | small (todos os lados) | Uso geral, leitura confortável       |

### Scroll horizontal
Quando o conteúdo da tabela excede a largura do container, a classe
\`overflow-ativo\` é aplicada automaticamente via \`ResizeObserver\` —
a primeira coluna fica com \`box-shadow\` lateral para indicar o scroll.

### Quando usar
- Exibir registros estruturados: usuários, pedidos, produtos, logs
- Qualquer dado tabular que se beneficia de alinhamento consistente por coluna

### Boas práticas
- Garanta que \`columns.length\` seja igual ao comprimento de cada linha em \`data\`
- Use \`size="sm"\` para dashboards com muitas linhas; \`size="md"\` para leitura geral
- Envolva conteúdo de célula complexo em componentes nomeados — evite JSX anônimo inline
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10082"}},argTypes:{size:{control:"radio",options:["sm","md"],description:"Densidade das células. `sm` = compacto. `md` = confortável.",table:{type:{summary:'"sm" | "md"'}}},columns:{control:"object",description:"Labels dos cabeçalhos das colunas.",table:{type:{summary:"string[]"}}},data:{control:!1,description:"Dados da tabela como matriz 2D de `React.ReactNode`. Cada array interno representa uma linha.",table:{type:{summary:"React.ReactNode[][]"}}}}},z=["Nome","Cargo","Departamento","Status"],y=[["Ana Souza","Engenheira","Produto","Ativo"],["Carlos Lima","Designer","Design","Ativo"],["Jane Doe","Gerente de Produto","Produto","Férias"],["Pedro Alves","Engenheiro","Plataforma","Ativo"],["Maria Clara","Analista de Dados","Analytics","Ativo"]],d={name:"Tamanho — md (padrão)",args:{columns:z,data:y,size:"md"}},m={name:"Tamanho — sm (compacto)",args:{columns:z,data:y,size:"sm"}},P=[["Ana Souza","Engenheira",a.jsx(t,{label:"Ativo",type:"light",variant:"success"})],["Carlos Lima","Designer",a.jsx(t,{label:"Férias",type:"light",variant:"warning"})],["Jane Doe","Gerente de Produto",a.jsx(t,{label:"Inativo",type:"light",variant:"default"})],["Pedro Alves","Engenheiro",a.jsx(t,{label:"Ativo",type:"light",variant:"success"})]],u={name:"Células com Badge",args:{columns:["Nome","Cargo","Status"],data:P,size:"sm"}},R=[["Ana Souza","Engenheira",a.jsx(t,{label:"Ativo",type:"light",variant:"success"}),a.jsxs("div",{style:{display:"flex",gap:"var(--s-spacing-nano)"},children:[a.jsx(l,{text:"Editar",direction:"top",children:a.jsx(c,{icon:"edit",appearance:"plain",variant:"secondary",size:"sm","aria-label":"Editar Ana Souza"})}),a.jsx(l,{text:"Excluir",direction:"top",children:a.jsx(c,{icon:"delete",appearance:"plain",variant:"danger",size:"sm","aria-label":"Excluir Ana Souza"})})]})],["Carlos Lima","Designer",a.jsx(t,{label:"Férias",type:"light",variant:"warning"}),a.jsxs("div",{style:{display:"flex",gap:"var(--s-spacing-nano)"},children:[a.jsx(l,{text:"Editar",direction:"top",children:a.jsx(c,{icon:"edit",appearance:"plain",variant:"secondary",size:"sm","aria-label":"Editar Carlos Lima"})}),a.jsx(l,{text:"Excluir",direction:"top",children:a.jsx(c,{icon:"delete",appearance:"plain",variant:"danger",size:"sm","aria-label":"Excluir Carlos Lima"})})]})],["Jane Doe","Gerente de Produto",a.jsx(t,{label:"Inativo",type:"light",variant:"default"}),a.jsxs("div",{style:{display:"flex",gap:"var(--s-spacing-nano)"},children:[a.jsx(l,{text:"Editar",direction:"top",children:a.jsx(c,{icon:"edit",appearance:"plain",variant:"secondary",size:"sm","aria-label":"Editar Jane Doe"})}),a.jsx(l,{text:"Excluir",direction:"top",children:a.jsx(c,{icon:"delete",appearance:"plain",variant:"danger",size:"sm","aria-label":"Excluir Jane Doe"})})]})]],p={name:"Células com ações",args:{columns:["Nome","Cargo","Status","Ações"],data:R,size:"sm"}},L=["Nome","Cargo","Departamento","Localização","Status","Admissão","E-mail"],B=[["Ana Souza","Engenheira","Produto","São Paulo, SP","Ativo","Jan 2022","ana@exemplo.com"],["Carlos Lima","Designer","Design","Rio de Janeiro, RJ","Ativo","Mar 2021","carlos@exemplo.com"],["Jane Doe","Gerente","Produto","Belo Horizonte, MG","Férias","Jun 2020","jane@exemplo.com"]],g={name:"Scroll horizontal (overflow)",decorators:[e=>a.jsx("div",{style:{width:"480px",overflow:"hidden"},children:a.jsx(e,{})})],args:{columns:L,data:B,size:"md"}},x={name:"Edge case — coluna única",args:{columns:["Nome"],data:[["Ana Souza"],["Carlos Lima"],["Jane Doe"]],size:"md"}},v={name:"Edge case — linha única",args:{columns:z,data:[["Ana Souza","Engenheira","Produto","Ativo"]],size:"md"}},h={name:"Contexto real — tabela de usuários com paginação",render:()=>{const[e,r]=S.useState(1),n=[["Ana Souza","Engenheira",a.jsx(t,{label:"Ativo",type:"light",variant:"success"})],["Carlos Lima","Designer",a.jsx(t,{label:"Ativo",type:"light",variant:"success"})],["Jane Doe","Gerente de Produto",a.jsx(t,{label:"Férias",type:"light",variant:"warning"})],["Maria Silva","QA",a.jsx(t,{label:"Ativo",type:"light",variant:"success"})],["Pedro Santos","Dev Backend",a.jsx(t,{label:"Ativo",type:"light",variant:"success"})],["Lucas Oliveira","UX Designer",a.jsx(t,{label:"Férias",type:"light",variant:"warning"})]],s=3,o=Math.ceil(n.length/s),i=n.slice((e-1)*s,e*s);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:0},children:[a.jsx(E,{columns:["Nome","Cargo","Status"],data:i,size:"sm"}),a.jsx(A,{variant:"leftLabel",label:`Página ${e} de ${o}`,disabledLeft:e===1,disabledRight:e===o,onClickLeft:()=>r(b=>Math.max(1,b-1)),onClickRight:()=>r(b=>Math.min(o,b+1))})]})}},I=["SizeMd","SizeSm","WithBadges","WithActions","HorizontalScroll","SingleColumn","SingleRow","UserTable"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Tamanho — md (padrão)",
  args: {
    columns: usuariosColumns,
    data: usuariosData,
    size: "md"
  }
}`,...d.parameters?.docs?.source},description:{story:`Densidade padrão — padding confortável para leitura geral.\r
Use na maioria dos contextos.`,...d.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Tamanho — sm (compacto)",
  args: {
    columns: usuariosColumns,
    data: usuariosData,
    size: "sm"
  }
}`,...m.parameters?.docs?.source},description:{story:`Densidade compacta — ideal para dashboards com muitas linhas\r
e espaço vertical limitado.`,...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Células com Badge",
  args: {
    columns: ["Nome", "Cargo", "Status"],
    data: badgeRows,
    size: "sm"
  }
}`,...u.parameters?.docs?.source},description:{story:"Células com Badge — cada célula de status renderiza um Badge.\r\nDemonstra que `data` aceita qualquer `ReactNode` por célula.",...u.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Células com ações",
  args: {
    columns: ["Nome", "Cargo", "Status", "Ações"],
    data: actionRows,
    size: "sm"
  }
}`,...p.parameters?.docs?.source},description:{story:`Células com ações — última coluna contém ButtonIcons com Tooltip.\r
Padrão mais comum em tabelas administrativas.`,...p.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Scroll horizontal (overflow)",
  decorators: [Story => <div style={{
    width: "480px",
    overflow: "hidden"
  }}>\r
        <Story />\r
      </div>],
  args: {
    columns: wideColumns,
    data: wideData,
    size: "md"
  }
}`,...g.parameters?.docs?.source},description:{story:"Scroll horizontal — container estreito força overflow.\r\nA primeira coluna fica fixada via `position: sticky` com sombra lateral\r\nquando `overflow-ativo` é aplicado pelo `useOverflowDetection`.",...g.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Edge case — coluna única",
  args: {
    columns: ["Nome"],
    data: [["Ana Souza"], ["Carlos Lima"], ["Jane Doe"]],
    size: "md"
  }
}`,...x.parameters?.docs?.source},description:{story:`Coluna única — edge case que valida o layout com apenas uma coluna.\r
A coluna é fixada à esquerda via sticky sem sombra (sem overflow).`,...x.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Edge case — linha única",
  args: {
    columns: usuariosColumns,
    data: [["Ana Souza", "Engenheira", "Produto", "Ativo"]],
    size: "md"
  }
}`,...v.parameters?.docs?.source},description:{story:"Linha única — valida que a borda superior da primeira linha aparece corretamente.",...v.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — tabela de usuários com paginação",
  render: () => {
    const [page, setPage] = React.useState(1);
    const rows: React.ReactNode[][] = [["Ana Souza", "Engenheira", <Badge label="Ativo" type="light" variant="success" />], ["Carlos Lima", "Designer", <Badge label="Ativo" type="light" variant="success" />], ["Jane Doe", "Gerente de Produto", <Badge label="Férias" type="light" variant="warning" />], ["Maria Silva", "QA", <Badge label="Ativo" type="light" variant="success" />], ["Pedro Santos", "Dev Backend", <Badge label="Ativo" type="light" variant="success" />], ["Lucas Oliveira", "UX Designer", <Badge label="Férias" type="light" variant="warning" />]];
    const itemsPerPage = 3;
    const total = Math.ceil(rows.length / itemsPerPage);
    const paginatedRows = rows.slice((page - 1) * itemsPerPage, page * itemsPerPage);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 0
    }}>\r
        <TableList columns={["Nome", "Cargo", "Status"]} data={paginatedRows} size="sm" />\r
\r
        <Pagination variant="leftLabel" label={\`Página \${page} de \${total}\`} disabledLeft={page === 1} disabledRight={page === total} onClickLeft={() => setPage(p => Math.max(1, p - 1))} onClickRight={() => setPage(p => Math.min(total, p + 1))} />\r
      </div>;
  }
}`,...h.parameters?.docs?.source},description:{story:`Tabela de usuários com Badge de status e paginação no rodapé.\r
Demonstra o padrão mais completo de uso em dashboards administrativos.`,...h.parameters?.docs?.description}}};export{g as HorizontalScroll,x as SingleColumn,v as SingleRow,d as SizeMd,m as SizeSm,h as UserTable,p as WithActions,u as WithBadges,I as __namedExportsOrder,G as default};
