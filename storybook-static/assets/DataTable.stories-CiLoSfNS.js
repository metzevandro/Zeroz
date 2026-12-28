import{r,j as e}from"./iframe-BeaHqg6y.js";import{E as xe}from"./EmptyState-UdAmxmCW.js";import{I as ye}from"./InputSearch-Cjvhn-M7.js";import{I as be}from"./Icon-k11gzZGK.js";import{S as se}from"./Skeleton-DG6AEbv1.js";import{C as me}from"./Checkbox-DKkyMF_1.js";import{P as ve}from"./Pagination-DDQBTd1d.js";import{B as pe}from"./Badge-BZvFbiTg.js";import{B as Y}from"./Button-DWMUftsZ.js";import{I as Ee}from"./InputSelect-CJ0EQFhH.js";import{M as Le,C as ke}from"./ModalSlots-CHiAnChl.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonIcon-DrbLLoR4.js";import"./Loading-DaPSUwzf.js";import"./useIsClient-DW8-oA7T.js";import"./useFocusTrap-Cnx-GCdd.js";const Ce=({skeleton:t,onSearch:a,rowsSelected:s=0,textRowsSelected:o,children:i})=>{const l=s>0,c=`${s} ${o??""}`.trim(),p=r.useRef(""),h=d=>{p.current=d,d===""&&a("")},m=d=>{d.key==="Enter"&&a(p.current)};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`data-table-header-rows-selected ${l?"fade-in":"fade-out"}`,style:{visibility:l?"visible":"hidden",display:l?"":"none"},children:[e.jsx("p",{className:"textRowsSelected",style:{height:"40px",alignItems:"center",display:"flex"},children:c},c),e.jsx("div",{className:"data-table-header-rows-selected-buttons",children:i})]}),e.jsx("div",{className:`data-table-header ${l?"fade-out":"fade-in"}`,style:{visibility:l?"hidden":"visible",display:l?"none":""},children:e.jsx(ye,{isSkeleton:t,placeholder:"Procurar",onDebouncedChange:h,debounceMs:0,onKeyDown:m})})]})};function we(t){return{asc:"arrow_downward",desc:"arrow_upward",default:"swap_vert"}[t]}function je(t){const a=["default","asc","desc"],s=(a.indexOf(t)+1)%a.length;return a[s]}const Ie={asc:"ascending",desc:"descending",default:"none"},Re=({skeleton:t,headers:a,sortStates:s,columnWidths:o,withCheckbox:i,allSelected:l,someSelected:c,onSort:p,onSelectAll:h,sortable:m})=>e.jsxs("div",{style:{display:"flex",flex:"1"},role:"row",children:[i&&e.jsx("div",{className:"data-table-body-header-checkbox",role:"columnheader",children:t?e.jsx(se,{height:"24px",width:"24px"}):e.jsx(me,{indeterminate:c,"aria-label":"Selecionar todas as linhas",checked:l,onChange:h})}),a.map((d,n)=>{const f=["data-table-row-header",t&&"loading-skeleton",n===0&&"first",n===a.length-1&&"last",!m&&"no-sort"].filter(Boolean).join(" ");return e.jsx("div",{className:f,style:{minWidth:o[n]},role:"columnheader","aria-sort":m?Ie[s[n]??"default"]:void 0,tabIndex:m&&!t?0:void 0,onClick:()=>p(n),onKeyDown:S=>{!m||t||(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),p(n))},children:t?e.jsx(se,{height:"24px",width:"80px"}):e.jsxs(e.Fragment,{children:[d,e.jsx(be,{icon:we(s[n]),size:"sm"})]})},d)})]}),De=({children:t,skeleton:a,style:s})=>e.jsx("div",{className:"data-table-row-content",style:s,children:a?e.jsx(se,{height:"24px",width:"80px"}):t});function Ae(t,a){return Array.from({length:t},(s,o)=>({id:`skeleton-${o}`,...Object.fromEntries(a.map(i=>[i,Math.random().toString(36).substring(2,8)]))}))}function Me(t,a,s){const o=a.find(i=>typeof t[i]=="string"&&t[i]);return`Selecionar ${o?t[o]:`linha ${s+1}`}`}const Oe=({currentRows:t,selectedRows:a,skeleton:s,onRowSelection:o,columnWidths:i,withCheckbox:l,columnKeys:c,rowsPerPage:p,bodyRef:h,minHeight:m})=>{const d=s?Ae(p,c):t;return e.jsx("div",{ref:h,className:"data-table-body-content",style:{flexDirection:"column",minHeight:m},role:"rowgroup",children:d.map((n,f)=>{const S=s?`skeleton-${f}`:n.id;return e.jsx("div",{className:"data-table-body-content-row",role:"row","aria-selected":l?a.includes(S):void 0,children:e.jsxs("div",{style:{display:"flex",flex:"1"},children:[l&&e.jsx("div",{className:"data-table-body-content-checkbox",role:"cell",children:s?e.jsx(se,{height:"24px",width:"24px"}):e.jsx(me,{"aria-label":Me(n,c,f),disabled:s,checked:a.includes(S),onChange:g=>o(S,g)})}),c.map((g,w)=>e.jsx("div",{className:"data-table-body-content-row",role:"cell",children:e.jsx(De,{skeleton:s,style:{minWidth:i[w]},children:n[g]})},g))]})},S)})})},Te=({currentPage:t,totalPages:a,disabledLeft:s,disabledRight:o,skeleton:i,onClickLeft:l,onClickRight:c})=>{const p=`Mostrando ${a===0?0:t} de ${a}`;return e.jsx("div",{className:"data-table-footer",children:e.jsx(ve,{label:p,variant:"leftLabel",onClickLeft:l,onClickRight:c,disabledLeft:s,disabledRight:o,skeleton:i})})},We=50,ze=r.useLayoutEffect,Ne=t=>typeof t=="string"||typeof t=="number"?String(t):"";function Ve(t){const a=document.createElement("div");a.style.cssText="position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none";const s=t.map(i=>{const l=document.createElement("span");return l.textContent=i,a.appendChild(l),l});document.body.appendChild(a);const o=new Map(t.map((i,l)=>[i,s[l].getBoundingClientRect().width]));return document.body.removeChild(a),o}function _e(t,a){const s=JSON.stringify(t.map(c=>[c.minWidth??0,c.label,...new Set(a.map(p=>Ne(p[c.key])))])),o=r.useMemo(()=>JSON.parse(s),[s]),[i,l]=r.useState(()=>o.map(([c])=>c));return ze(()=>{const c=o.flatMap(([,...h])=>h),p=Ve([...new Set(c)]);l(o.map(([h,...m])=>{const d=m.reduce((n,f)=>Math.max(n,p.get(f)??0),0);return Math.max(d+We,h)}))},[o]),i}const Pe=56;function qe(t,a){const s=r.useRef(null),[o,i]=r.useState(Pe),l=t.join();return r.useEffect(()=>{const c=s.current;if(!c||!a)return;const p=()=>{const m=Array.from(c.children,d=>parseFloat(getComputedStyle(d).height)).filter(d=>d>0);m.length>0&&i(Math.min(...m))},h=new ResizeObserver(p);return Array.from(c.children).forEach(m=>h.observe(m)),()=>h.disconnect()},[l,a]),{bodyRef:s,minRowHeight:o}}function Be(){const t=r.useRef(null),[a,s]=r.useState(!1);return r.useEffect(()=>{const o=t.current;if(!o)return;const i=()=>{s(o.scrollWidth>o.clientWidth)},l=new ResizeObserver(i);return l.observe(o),i(),()=>l.disconnect()},[]),r.useEffect(()=>{const o=t.current;o&&s(o.scrollWidth>o.clientWidth)}),{ref:t,isOverflowed:a}}function Fe({data:t,rowsPerPage:a,columns:s,skeleton:o,onSelectedRowsChange:i,onUpdateSelectedRows:l,onSort:c,onSearch:p,page:h,totalItems:m,onPageChange:d}){const n=h!==void 0&&m!==void 0&&d!==void 0,[f,S]=r.useState(1),[g,w]=r.useState(4),[y,j]=r.useState([]),[L,T]=r.useState(()=>new Array(s.length).fill("default")),ne=!!c,N=r.useRef(new Map),X=r.useRef(0),Z=r.useRef(i);r.useEffect(()=>{Z.current=i},[i]);const ee=r.useRef(l);r.useEffect(()=>{ee.current=l},[l]);const k=n?h:f,W=t.map((u,x)=>{if(u.id!==void 0&&u.id!==null)return{...u,id:String(u.id)};const b=JSON.stringify(u);return N.current.has(b)||N.current.set(b,`__synthetic-${X.current++}`),{...u,id:N.current.get(b)}});r.useEffect(()=>{n||(w(4),S(1)),!o&&j(u=>{const x=new Set(W.map(R=>R.id)),b=u.filter(R=>x.has(R));return b.length===u.length?u:b})},[t,o,n]);const I=n?Math.max(1,Math.ceil((m??0)/a)):Math.ceil(W.length/a);r.useEffect(()=>{n||k===g&&g<I&&w(u=>Math.min(u+4,I))},[k,g,I,n]),r.useEffect(()=>{Z.current?.(y)},[y]),r.useEffect(()=>{ee.current?.(u=>j(u))},[]);const oe=r.useCallback(u=>{n?d?.(1):S(1),p?.(u)},[p,n,d]),re=r.useCallback(u=>{if(!c)return;const x=je(L[u]??"default");T(s.map((b,R)=>R===u?x:"default")),c({columnIndex:u,direction:x}),n?d?.(1):S(1)},[c,L,s,n,d]),C=n?W:W.slice(0,g*a),le=n?C:C.slice((k-1)*a,k*a),te=C.length>0&&C.every(u=>y.includes(u.id)),ie=C.some(u=>y.includes(u.id))&&!te,ce=r.useCallback(u=>{j(u?C.map(x=>x.id):[])},[C]),de=r.useCallback((u,x)=>{j(b=>x?[...b,u]:b.filter(R=>R!==u))},[]),ae=r.useCallback(()=>{n?d?.(Math.max(k-1,1)):S(u=>Math.max(u-1,1))},[n,d,k]),ue=r.useCallback(()=>{n?d?.(Math.min(k+1,I)):S(u=>Math.min(u+1,Math.min(I,g)))},[n,d,k,I,g]);return{currentPage:k,currentRows:le,visibleData:C,totalPages:I,loadedPages:g,isControlled:n,selectedRows:y,sortStates:L,allSelected:te,someSelected:ie,handleSearch:oe,handleSort:re,handleSelectAll:ce,handleRowSelection:de,handlePageLeft:ae,handlePageRight:ue,sortable:ne}}const D=({columns:t,data:a,skeleton:s,isSkeleton:o,ariaLabel:i,rowsPerPage:l=4,withCheckbox:c=!1,headerSelectedChildren:p,textRowsSelected:h,onSelectedRowsChange:m,onUpdateSelectedRows:d,onSort:n,onSearch:f,page:S,totalItems:g,onPageChange:w})=>{const y=o??s,{currentPage:j,currentRows:L,totalPages:T,loadedPages:ne,isControlled:N,selectedRows:X,sortStates:Z,allSelected:ee,someSelected:k,handleSearch:W,handleSort:I,handleSelectAll:oe,handleRowSelection:re,handlePageLeft:C,handlePageRight:le,sortable:te}=Fe({data:a,rowsPerPage:l,columns:t,skeleton:y,onSelectedRowsChange:m,onUpdateSelectedRows:d,onSort:n,onSearch:f,page:S,totalItems:g,onPageChange:w}),ie=t.map(A=>A.key),ce=t.map(A=>A.label),de=a.map((A,ge)=>({...A,id:A.id??String(ge)})),ae=_e(t,de),{ref:ue,isOverflowed:u}=Be(),x=y&&a.length===0,b=y&&a.length>0,R=L.length===0&&!y,{bodyRef:Se,minRowHeight:fe}=qe(L.map(A=>A.id),!x&&L.length===l);return e.jsxs("div",{className:"zz-data-table",children:[f?e.jsx(Ce,{skeleton:x,onSearch:W,rowsSelected:X.length,textRowsSelected:h,children:p}):null,e.jsxs("div",{ref:ue,className:`data-table-body ${u?"overflowed":""}`,role:"table","aria-label":i??(u?"Tabela com rolagem horizontal":void 0),tabIndex:u?0:void 0,"aria-busy":y||void 0,style:{opacity:b?.5:1,pointerEvents:b?"none":void 0,transition:"opacity 0.15s ease"},children:[e.jsx("div",{className:"data-table-body-header",role:"rowgroup",children:e.jsx(Re,{skeleton:x,headers:ce,sortStates:Z,columnWidths:ae,withCheckbox:c,allSelected:ee,someSelected:k,onSort:I,onSelectAll:oe,sortable:te})}),R?e.jsx("div",{className:"data-table-body-empty",role:"row",children:e.jsx("div",{role:"cell",children:e.jsx(xe,{title:"Nenhum resultado encontrado",description:"Tente ajustar os termos de pesquisa para encontrar o que procura.",icon:"search_off"})})}):e.jsx(Oe,{withCheckbox:c,columnWidths:ae,columnKeys:ie,currentRows:L,selectedRows:X,skeleton:x,onRowSelection:re,rowsPerPage:l,bodyRef:Se,minHeight:T>1?l*fe:void 0})]}),e.jsx(Te,{currentPage:j,totalPages:T,skeleton:x,onClickLeft:C,onClickRight:le,disabledLeft:j===1||L.length===0,disabledRight:N?j===T||L.length===0:j===Math.min(T,ne)||L.length===0})]})};D.displayName="DataTable";const z=[{key:"name",label:"Nome",minWidth:160},{key:"email",label:"E-mail",minWidth:220},{key:"role",label:"Cargo",minWidth:140},{key:"department",label:"Área",minWidth:140},{key:"status",label:"Status",minWidth:100}],E=t=>e.jsx(pe,{label:t,type:"light",variant:t==="Ativo"?"primary":"default"}),O=[{name:"Ana Souza",email:"ana@empresa.com",role:"Engenheira",department:"Produto",status:E("Ativo")},{name:"Bruno Lima",email:"bruno@empresa.com",role:"Designer",department:"Design",status:E("Ativo")},{name:"Carla Mendes",email:"carla@empresa.com",role:"PO",department:"Produto",status:E("Inativo")},{name:"Diego Faria",email:"diego@empresa.com",role:"Engenheiro",department:"Plataforma",status:E("Ativo")},{name:"Elena Castro",email:"elena@empresa.com",role:"Data Scientist",department:"Dados",status:E("Ativo")},{name:"Felipe Rocha",email:"felipe@empresa.com",role:"SRE",department:"Plataforma",status:E("Inativo")},{name:"Gabi Torres",email:"gabi@empresa.com",role:"UX Writer",department:"Design",status:E("Ativo")},{name:"Hugo Martins",email:"hugo@empresa.com",role:"Engenheiro",department:"Backend",status:E("Ativo")},{name:"Íris Nunes",email:"iris@empresa.com",role:"QA",department:"Qualidade",status:E("Ativo")},{name:"João Pires",email:"joao@empresa.com",role:"DevOps",department:"Plataforma",status:E("Inativo")},{name:"Karen Alves",email:"karen@empresa.com",role:"Engenheira",department:"Frontend",status:E("Ativo")},{name:"Lucas Barros",email:"lucas@empresa.com",role:"Product Analyst",department:"Produto",status:E("Ativo")}],it={title:"Components/DataTable",component:D,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
Tabela de dados com paginação, seleção de linhas e suporte a busca e ordenação **server-side**.

### Modelo de busca e ordenação

O componente **não filtra nem ordena os dados internamente**.
Ele emite \`onSearch(query)\` e \`onSort({ columnIndex, direction })\` para que o
consumidor aplique essas operações via API ou estado local.

\`\`\`tsx
const [query, setQuery] = useState("");
const [sort, setSort] = useState<SortState | null>(null);

// Aplique query e sort na sua chamada de API
const { data, isLoading } = useMyApi({ query, sort });

<DataTable
  columns={columns}
  data={data}
  skeleton={isLoading}
  onSearch={setQuery}
  onSort={setSort}
/>
\`\`\`
        `}}},argTypes:{columns:{control:!1,description:"Definição das colunas. Cada item possui `key` (campo no objeto de dados), `label` (cabeçalho) e `minWidth` opcional."},data:{control:!1,description:"Array de objetos com campos correspondentes às `key`s das colunas."},skeleton:{control:"boolean",description:"Exibe o estado de carregamento skeleton."},rowsPerPage:{control:{type:"number",min:1,max:20},description:"Número de linhas por página."},withCheckbox:{control:"boolean",description:"Exibe checkboxes para seleção de linhas."},textRowsSelected:{control:"text",description:"Sufixo do contador de linhas selecionadas."},onSearch:{control:!1,description:"Callback disparado ao digitar na busca. A filtragem é responsabilidade do consumidor."},onSort:{control:!1,description:"Callback disparado ao clicar em um cabeçalho de coluna. A ordenação é responsabilidade do consumidor."},onSelectedRowsChange:{control:!1,description:"Callback disparado quando a seleção de linhas muda."},onUpdateSelectedRows:{control:!1,description:"Expõe uma função para atualizar a seleção externamente."},headerSelectedChildren:{control:!1,description:"ReactNode exibido na barra de ações quando há linhas selecionadas."}},args:{columns:z,data:O,skeleton:!1,rowsPerPage:5,withCheckbox:!1,textRowsSelected:"itens selecionados"}},V={},_={args:{skeleton:!0,data:[]}},P={args:{data:[],skeleton:!1}},q={render:t=>{const[a,s]=r.useState(""),[o,i]=r.useState(!1),l=O.filter(p=>Object.values(p).some(h=>String(h).toLowerCase().includes(a.toLowerCase()))),c=p=>{i(!0),setTimeout(()=>{s(p),i(!1)},600)};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("p",{style:{fontSize:12,color:"var(--s-color-content-default)"},children:["Query atual: ",e.jsxs("strong",{children:['"',a,'"']})," — ",l.length," ","resultado(s)"]}),e.jsx(D,{...t,data:l,skeleton:o,onSearch:c})]})}},B={render:t=>{const[a,s]=r.useState(null),[o,i]=r.useState(!1),l=(()=>{if(!a||a.direction==="default")return O;const h=z[a.columnIndex]?.key;return h?[...O].sort((m,d)=>{const n=String(m[h]),f=String(d[h]);return a.direction==="asc"?n.localeCompare(f):f.localeCompare(n)}):O})(),c=h=>{i(!0),setTimeout(()=>{s(h),i(!1)},400)},p={asc:"crescente",desc:"decrescente",default:"padrão"};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx("p",{style:{fontSize:12,color:"var(--s-color-content-default)"},children:a?`Ordenando por coluna ${a.columnIndex} (${z[a.columnIndex]?.label}) — ${p[a.direction]}`:"Clique em um cabeçalho de coluna para ordenar"}),e.jsx(D,{...t,data:l,skeleton:o,onSort:c})]})}},F={render:t=>{const[a,s]=r.useState(""),[o,i]=r.useState(null),[l,c]=r.useState(!1),p=(()=>{let m=O.filter(d=>Object.values(d).some(n=>String(n).toLowerCase().includes(a.toLowerCase())));if(o&&o.direction!=="default"){const d=z[o.columnIndex]?.key;d&&(m=[...m].sort((n,f)=>{const S=String(n[d]),g=String(f[d]);return o.direction==="asc"?S.localeCompare(g):g.localeCompare(S)}))}return m})(),h=m=>{c(!0),setTimeout(()=>{m(),c(!1)},500)};return e.jsx(D,{...t,data:p,skeleton:l,onSearch:m=>h(()=>s(m)),onSort:m=>h(()=>i(m))})}},H={args:{withCheckbox:!0,textRowsSelected:"itens selecionados",headerSelectedChildren:e.jsxs(e.Fragment,{children:[e.jsx(Y,{size:"md",variant:"secondary",onClick:()=>alert("Exportar selecionados"),children:"Exportar"}),e.jsx(Y,{size:"md",variant:"primary",onClick:()=>alert("Excluir selecionados"),children:"Excluir"})]})},render:t=>{const[a,s]=r.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("p",{style:{fontSize:12,color:"var(--s-color-content-default)"},children:["IDs selecionados:"," ",e.jsxs("strong",{children:["[",a.join(", ")||"nenhum","]"]})]}),e.jsx(D,{...t,onSelectedRowsChange:s})]})}},$={args:{rowsPerPage:8}},U={render:()=>{const[t,a]=r.useState(""),[s,o]=r.useState(null),[i,l]=r.useState([]),[c,p]=r.useState(!1),h=r.useRef(null),m=(()=>{let n=O.filter(f=>Object.values(f).some(S=>String(S).toLowerCase().includes(t.toLowerCase())));if(s&&s.direction!=="default"){const f=z[s.columnIndex]?.key;f&&(n=[...n].sort((S,g)=>{const w=String(S[f]),y=String(g[f]);return s.direction==="asc"?w.localeCompare(y):y.localeCompare(w)}))}return n})(),d=n=>{p(!0),setTimeout(()=>{n(),p(!1)},500)};return e.jsxs(e.Fragment,{children:[e.jsx(D,{columns:z,data:m,skeleton:c,rowsPerPage:4,withCheckbox:!0,textRowsSelected:"itens selecionados",onSearch:n=>d(()=>a(n)),onSort:n=>d(()=>o(n)),onSelectedRowsChange:l,onUpdateSelectedRows:n=>{h.current=n},headerSelectedChildren:e.jsxs(e.Fragment,{children:[e.jsx(Y,{size:"md",variant:"secondary",onClick:()=>alert("Exportar"),children:"Exportar"}),e.jsx(Y,{size:"md",variant:"primary",onClick:()=>alert("Excluir"),children:"Excluir"})]})}),i.length>0&&e.jsxs("p",{style:{fontSize:12,color:"var(--s-color-content-default)"},children:["Selecionados: ",e.jsxs("strong",{children:["[",i.join(", "),"]"]})]})]})}},He=[{key:"order",label:"Pedido",minWidth:150},{key:"stops",label:"Paradas",minWidth:220},{key:"driver",label:"Motorista",minWidth:140},{key:"vehicle",label:"Veículo",minWidth:130},{key:"status",label:"Situação",minWidth:220},{key:"reason",label:"Motivo do atraso",minWidth:220},{key:"notes",label:"Observação",minWidth:220}],$e=["Joinville","Araquari","Barra Velha","Itajaí","Blumenau"],M=(t,a)=>({id:String(t),order:`48.${t}`,stops:e.jsx("div",{children:$e.slice(0,a).map(s=>e.jsx("p",{children:s},s))}),driver:"Rui Prates",vehicle:"Furgão 12",status:e.jsx(pe,{label:"Atrasada",type:"light",variant:"warning"}),reason:e.jsx(Ee,{"aria-label":`Motivo do atraso do pedido 48.${t}`,options:["Cliente ausente","Endereço incompleto"],onChange:()=>{}}),notes:"Portão lateral"}),he=[M(211,1),M(212,5),M(213,5),M(214,5),M(215,5)],v={name:"Rolagem — colunas mais largas que o espaço",args:{ariaLabel:"Entregas atrasadas",columns:He,data:[1,2,3,4,5].map(t=>M(210+t,1)),rowsPerPage:5},render:t=>e.jsx("div",{style:{maxWidth:"700px"},children:e.jsx(D,{...t})})},Q={...v,name:"Altura — linhas de alturas diferentes",args:{...v.args,data:he}},J={...v,name:"Altura — um item só",args:{...v.args,data:[M(211,1)]}},K={...v,name:"Altura — última página incompleta",args:{...v.args,data:[1,2,3,4,5,6].map(t=>M(210+t,1))}},G={...v,name:"Contexto real — dentro de um Modal",args:{...v.args,data:he},render:t=>{const[a,s]=r.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx(Y,{onClick:()=>s(!0),children:"Ver entregas atrasadas"}),e.jsx(Le,{isOpen:a,onClose:()=>s(!1),dismissible:!0,title:"Entregas atrasadas",description:"Informe o motivo de cada atraso.",content:e.jsx(ke,{children:e.jsx(D,{...t})})})]})}},ct=["Default","Loading","Empty","WithServerSideSearch","WithServerSideSort","WithSearchAndSort","WithCheckboxAndBulkActions","DenseTable","FullExample","HorizontalScroll","RowsWithDifferentHeights","SingleRow","IncompleteLastPage","InsideModal"];V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:"{}",...V.parameters?.docs?.source},description:{story:`Estado padrão com dados estáticos.\r
Navegue pelas páginas usando os controles de paginação.`,...V.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    skeleton: true,
    data: []
  }
}`,..._.parameters?.docs?.source},description:{story:"Estado de carregamento — exibe linhas skeleton enquanto os dados chegam.",..._.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    data: [],
    skeleton: false
  }
}`,...P.parameters?.docs?.source},description:{story:"Tabela sem dados após busca sem resultados.",...P.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [query, setQuery] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const filtered = ALL_ROWS.filter(row => Object.values(row).some(val => String(val).toLowerCase().includes(query.toLowerCase())));
    const handleSearch = (value: string) => {
      setIsLoading(true);
      setTimeout(() => {
        setQuery(value);
        setIsLoading(false);
      }, 600);
    };
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 8
    }}>\r
        <p style={{
        fontSize: 12,
        color: "var(--s-color-content-default)"
      }}>\r
          Query atual: <strong>"{query}"</strong> — {filtered.length}{" "}\r
          resultado(s)\r
        </p>\r
        <DataTable {...args} data={filtered} skeleton={isLoading} onSearch={handleSearch} />\r
      </div>;
  }
}`,...q.parameters?.docs?.source},description:{story:"Demonstração do `onSearch` server-side.\r\nO componente emite o valor digitado; a filtragem é feita localmente\r\nneste exemplo para simular uma resposta de API.",...q.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [sortState, setSortState] = useState<SortState | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const sorted = (() => {
      if (!sortState || sortState.direction === "default") return ALL_ROWS;
      const key = DEFAULT_COLUMNS[sortState.columnIndex]?.key;
      if (!key) return ALL_ROWS;
      return [...ALL_ROWS].sort((a, b) => {
        const aVal = String(a[key as keyof typeof a]);
        const bVal = String(b[key as keyof typeof b]);
        return sortState.direction === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      });
    })();
    const handleSort = (sort: SortState) => {
      setIsLoading(true);
      setTimeout(() => {
        setSortState(sort);
        setIsLoading(false);
      }, 400);
    };
    const directionLabel: Record<string, string> = {
      asc: "crescente",
      desc: "decrescente",
      default: "padrão"
    };
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 8
    }}>\r
        <p style={{
        fontSize: 12,
        color: "var(--s-color-content-default)"
      }}>\r
          {sortState ? \`Ordenando por coluna \${sortState.columnIndex} (\${DEFAULT_COLUMNS[sortState.columnIndex]?.label}) — \${directionLabel[sortState.direction]}\` : "Clique em um cabeçalho de coluna para ordenar"}\r
        </p>\r
        <DataTable {...args} data={sorted} skeleton={isLoading} onSort={handleSort} />\r
      </div>;
  }
}`,...B.parameters?.docs?.source},description:{story:"Demonstração do `onSort` server-side.\r\nO componente emite `{ columnIndex, direction }`;\r\na ordenação é aplicada localmente para simular uma resposta de API.",...B.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [query, setQuery] = useState("");
    const [sortState, setSortState] = useState<SortState | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const processedData = (() => {
      let result = ALL_ROWS.filter(row => Object.values(row).some(val => String(val).toLowerCase().includes(query.toLowerCase())));
      if (sortState && sortState.direction !== "default") {
        const key = DEFAULT_COLUMNS[sortState.columnIndex]?.key;
        if (key) {
          result = [...result].sort((a, b) => {
            const aVal = String(a[key as keyof typeof a]);
            const bVal = String(b[key as keyof typeof b]);
            return sortState.direction === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
          });
        }
      }
      return result;
    })();
    const simulateApiCall = (fn: () => void) => {
      setIsLoading(true);
      setTimeout(() => {
        fn();
        setIsLoading(false);
      }, 500);
    };
    return <DataTable {...args} data={processedData} skeleton={isLoading} onSearch={value => simulateApiCall(() => setQuery(value))} onSort={sort => simulateApiCall(() => setSortState(sort))} />;
  }
}`,...F.parameters?.docs?.source},description:{story:"Busca e sort server-side combinados — o cenário mais comum em produção.",...F.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    withCheckbox: true,
    textRowsSelected: "itens selecionados",
    headerSelectedChildren: <>\r
        <Button size="md" variant="secondary" onClick={() => alert("Exportar selecionados")}>\r
          Exportar\r
        </Button>\r
        <Button size="md" variant="primary" onClick={() => alert("Excluir selecionados")}>\r
          Excluir\r
        </Button>\r
      </>
  },
  render: args => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 8
    }}>\r
        <p style={{
        fontSize: 12,
        color: "var(--s-color-content-default)"
      }}>\r
          IDs selecionados:{" "}\r
          <strong>[{selectedIds.join(", ") || "nenhum"}]</strong>\r
        </p>\r
        <DataTable {...args} onSelectedRowsChange={setSelectedIds} />\r
      </div>;
  }
}`,...H.parameters?.docs?.source},description:{story:"Seleção de linhas habilitada com ações em bulk no header.",...H.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    rowsPerPage: 8
  }
}`,...$.parameters?.docs?.source},description:{story:"Tabela com maior número de linhas por página para visualização densa.",...$.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [query, setQuery] = useState("");
    const [sortState, setSortState] = useState<SortState | null>(null);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const updaterRef = useRef<((ids: string[]) => void) | null>(null);
    const processedData = (() => {
      let result = ALL_ROWS.filter(row => Object.values(row).some(val => String(val).toLowerCase().includes(query.toLowerCase())));
      if (sortState && sortState.direction !== "default") {
        const key = DEFAULT_COLUMNS[sortState.columnIndex]?.key;
        if (key) {
          result = [...result].sort((a, b) => {
            const aVal = String(a[key as keyof typeof a]);
            const bVal = String(b[key as keyof typeof b]);
            return sortState.direction === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
          });
        }
      }
      return result;
    })();
    const simulate = (fn: () => void) => {
      setIsLoading(true);
      setTimeout(() => {
        fn();
        setIsLoading(false);
      }, 500);
    };
    return <>\r
        <DataTable columns={DEFAULT_COLUMNS} data={processedData} skeleton={isLoading} rowsPerPage={4} withCheckbox textRowsSelected="itens selecionados" onSearch={value => simulate(() => setQuery(value))} onSort={sort => simulate(() => setSortState(sort))} onSelectedRowsChange={setSelectedIds} onUpdateSelectedRows={updater => {
        updaterRef.current = updater;
      }} headerSelectedChildren={<>\r
              <Button size="md" variant="secondary" onClick={() => alert("Exportar")}>\r
                Exportar\r
              </Button>\r
              <Button size="md" variant="primary" onClick={() => alert("Excluir")}>\r
                Excluir\r
              </Button>\r
            </>} />\r
\r
        {selectedIds.length > 0 && <p style={{
        fontSize: 12,
        color: "var(--s-color-content-default)"
      }}>\r
            Selecionados: <strong>[{selectedIds.join(", ")}]</strong>\r
          </p>}\r
      </>;
  }
}`,...U.parameters?.docs?.source},description:{story:`Combinação completa: search, sort, checkbox, bulk actions e controle externo.\r
Representa o cenário mais completo de uso em produção.`,...U.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Rolagem — colunas mais largas que o espaço",
  args: {
    ariaLabel: "Entregas atrasadas",
    columns: DELIVERY_COLUMNS,
    data: [1, 2, 3, 4, 5].map(n => getDelivery(210 + n, 1)),
    rowsPerPage: 5
  },
  render: args => <div style={{
    maxWidth: "700px"
  }}>\r
      <DataTable {...args} />\r
    </div>
}`,...v.parameters?.docs?.source},description:{story:"Colunas mais largas que o espaço: a barra de rolagem fica visível e a área recebe foco.",...v.parameters?.docs?.description}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  ...HorizontalScroll,
  name: "Altura — linhas de alturas diferentes",
  args: {
    ...HorizontalScroll.args,
    data: TALL_DELIVERIES
  }
}`,...Q.parameters?.docs?.source},description:{story:"Linhas com alturas diferentes: a tabela cresce até mostrar todas.",...Q.parameters?.docs?.description}}};J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...HorizontalScroll,
  name: "Altura — um item só",
  args: {
    ...HorizontalScroll.args,
    data: [getDelivery(211, 1)]
  }
}`,...J.parameters?.docs?.source},description:{story:"Página única com um item: não sobra espaço em branco.",...J.parameters?.docs?.description}}};K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...HorizontalScroll,
  name: "Altura — última página incompleta",
  args: {
    ...HorizontalScroll.args,
    data: [1, 2, 3, 4, 5, 6].map(n => getDelivery(210 + n, 1))
  }
}`,...K.parameters?.docs?.source},description:{story:"Mais de uma página: a última, incompleta, reserva espaço para a paginação não pular.",...K.parameters?.docs?.description}}};G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...HorizontalScroll,
  name: "Contexto real — dentro de um Modal",
  args: {
    ...HorizontalScroll.args,
    data: TALL_DELIVERIES
  },
  render: args => {
    const [isOpen, setIsOpen] = useState(false);
    return <>\r
        <Button onClick={() => setIsOpen(true)}>Ver entregas atrasadas</Button>\r
        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} dismissible title="Entregas atrasadas" description="Informe o motivo de cada atraso." content={<ContentModal>\r
              <DataTable {...args} />\r
            </ContentModal>} />\r
      </>;
  }
}`,...G.parameters?.docs?.source},description:{story:"Dentro de um `Modal`, com linhas altas e colunas largas.",...G.parameters?.docs?.description}}};export{V as Default,$ as DenseTable,P as Empty,U as FullExample,v as HorizontalScroll,K as IncompleteLastPage,G as InsideModal,_ as Loading,Q as RowsWithDifferentHeights,J as SingleRow,H as WithCheckboxAndBulkActions,F as WithSearchAndSort,q as WithServerSideSearch,B as WithServerSideSort,ct as __namedExportsOrder,it as default};
