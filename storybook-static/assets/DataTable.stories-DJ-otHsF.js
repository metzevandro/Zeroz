import{r as o,j as e}from"./iframe-CJspgs7G.js";import{E as ue}from"./EmptyState-DYVBr6BP.js";import{I as me}from"./InputSearch-C2RrmkS8.js";import{I as pe}from"./Icon-BFb1Kemo.js";import{S as G}from"./Skeleton-BYHGc--h.js";import{C as le}from"./Checkbox-9f6QFeMd.js";import{P as fe}from"./Pagination-CUTsFuwo.js";import{B as he}from"./Badge-C9Sqx8YN.js";import{B as X}from"./Button-RscTDiPt.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonIcon-D-CtvU6o.js";import"./Loading-BOhOTjg4.js";const Se=({skeleton:a,onSearch:t,rowsSelected:n=0,textRowsSelected:r,children:i})=>{const l=n>0,c=`${n} ${r??""}`.trim(),p=o.useRef(""),f=d=>{p.current=d,d===""&&t("")},m=d=>{d.key==="Enter"&&t(p.current)};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`data-table-header-rows-selected ${l?"fade-in":"fade-out"}`,style:{visibility:l?"visible":"hidden",display:l?"":"none"},children:[e.jsx("p",{className:"textRowsSelected",style:{height:"40px",alignItems:"center",display:"flex"},children:c},c),e.jsx("div",{className:"data-table-header-rows-selected-buttons",children:i})]}),e.jsx("div",{className:`data-table-header ${l?"fade-out":"fade-in"}`,style:{visibility:l?"hidden":"visible",display:l?"none":""},children:e.jsx(me,{isSkeleton:a,placeholder:"Procurar",onDebouncedChange:f,debounceMs:0,onKeyDown:m})})]})};function ge(a){return{asc:"arrow_downward",desc:"arrow_upward",default:"swap_vert"}[a]}function xe(a){const t=["default","asc","desc"],n=(t.indexOf(a)+1)%t.length;return t[n]}const ye={asc:"ascending",desc:"descending",default:"none"},be=({skeleton:a,headers:t,sortStates:n,columnWidths:r,withCheckbox:i,allSelected:l,someSelected:c,onSort:p,onSelectAll:f,sortable:m})=>e.jsxs("div",{style:{display:"flex",flex:"1"},role:"row",children:[i&&e.jsx("div",{className:"data-table-body-header-checkbox",role:"columnheader",children:a?e.jsx(G,{height:"24px",width:"24px"}):e.jsx(le,{indeterminate:c,"aria-label":"Selecionar todas as linhas",checked:l,onChange:f})}),t.map((d,s)=>{const h=["data-table-row-header",a&&"loading-skeleton",s===0&&"first",s===t.length-1&&"last",!m&&"no-sort"].filter(Boolean).join(" ");return e.jsx("div",{className:h,style:{minWidth:r[s]},role:"columnheader","aria-sort":m?ye[n[s]??"default"]:void 0,tabIndex:m&&!a?0:void 0,onClick:()=>p(s),onKeyDown:S=>{!m||a||(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),p(s))},children:a?e.jsx(G,{height:"24px",width:"80px"}):e.jsxs(e.Fragment,{children:[d,e.jsx(pe,{icon:ge(n[s]),size:"sm"})]})},d)})]}),ve=({children:a,skeleton:t,style:n})=>e.jsx("div",{className:"data-table-row-content",style:n,children:t?e.jsx(G,{height:"24px",width:"80px"}):a});function ke(a,t){return Array.from({length:a},(n,r)=>({id:`skeleton-${r}`,...Object.fromEntries(t.map(i=>[i,Math.random().toString(36).substring(2,8)]))}))}function Ee(a,t,n){const r=t.find(i=>typeof a[i]=="string"&&a[i]);return`Selecionar ${r?a[r]:`linha ${n+1}`}`}const Le=({currentRows:a,selectedRows:t,skeleton:n,onRowSelection:r,columnWidths:i,withCheckbox:l,columnKeys:c,rowHeight:p,onRowHeightChange:f})=>{const m=n?ke(5,c):a,d=o.useRef(null),s=o.useRef(!1);return o.useEffect(()=>{if(n||s.current)return;const h=d.current;if(!h)return;let S=0,g=0,y=!1;const x=()=>{if(y)return;const E=h.getBoundingClientRect().height;E>0&&(s.current=!0,f(E))},k=()=>{S=requestAnimationFrame(()=>{g=requestAnimationFrame(x)})};return document.fonts?.ready?document.fonts.ready.then(k):k(),()=>{y=!0,cancelAnimationFrame(S),cancelAnimationFrame(g)}},[n,m]),e.jsx("div",{className:"data-table-body-content",style:{flexDirection:"column"},role:"rowgroup",children:m.map((h,S)=>{const g=n?`skeleton-${S}`:h.id;return e.jsx("div",{className:"data-table-body-content-row",role:"row","aria-selected":l?t.includes(g):void 0,ref:S===0?d:void 0,children:e.jsxs("div",{style:{display:"flex",flex:"1"},children:[l&&e.jsx("div",{className:"data-table-body-content-checkbox",role:"cell",children:n?e.jsx(G,{height:"24px",width:"24px"}):e.jsx(le,{"aria-label":Ee(h,c,S),disabled:n,checked:t.includes(g),onChange:y=>r(g,y)})}),c.map((y,x)=>e.jsx("div",{className:"data-table-body-content-row",role:"cell",children:e.jsx(ve,{skeleton:n,style:{minWidth:i[x]},children:h[y]})},y))]})},g)})})},Ce=({currentPage:a,totalPages:t,disabledLeft:n,disabledRight:r,skeleton:i,onClickLeft:l,onClickRight:c})=>{const p=`Mostrando ${t===0?0:a} de ${t}`;return e.jsx("div",{className:"data-table-footer",children:e.jsx(fe,{label:p,variant:"leftLabel",onClickLeft:l,onClickRight:c,disabledLeft:n,disabledRight:r,skeleton:i})})},we=50,je=o.useLayoutEffect,Re=a=>typeof a=="string"||typeof a=="number"?String(a):"";function De(a){const t=document.createElement("div");t.style.cssText="position:absolute;visibility:hidden;white-space:nowrap;pointer-events:none";const n=a.map(i=>{const l=document.createElement("span");return l.textContent=i,t.appendChild(l),l});document.body.appendChild(t);const r=new Map(a.map((i,l)=>[i,n[l].getBoundingClientRect().width]));return document.body.removeChild(t),r}function Ie(a,t){const n=JSON.stringify(a.map(c=>[c.minWidth??0,c.label,...new Set(t.map(p=>Re(p[c.key])))])),r=o.useMemo(()=>JSON.parse(n),[n]),[i,l]=o.useState(()=>r.map(([c])=>c));return je(()=>{const c=r.flatMap(([,...f])=>f),p=De([...new Set(c)]);l(r.map(([f,...m])=>{const d=m.reduce((s,h)=>Math.max(s,p.get(h)??0),0);return Math.max(d+we,f)}))},[r]),i}function Ae(){const a=o.useRef(null),[t,n]=o.useState(!1);return o.useEffect(()=>{const r=a.current;if(!r)return;const i=()=>{n(r.scrollWidth>r.clientWidth)},l=new ResizeObserver(i);return l.observe(r),i(),()=>l.unobserve(r)},[]),{ref:a,isOverflowed:t}}function Te({data:a,rowsPerPage:t,columns:n,skeleton:r,onSelectedRowsChange:i,onUpdateSelectedRows:l,onSort:c,onSearch:p,page:f,totalItems:m,onPageChange:d}){const s=f!==void 0&&m!==void 0&&d!==void 0,[h,S]=o.useState(1),[g,y]=o.useState(4),[x,k]=o.useState([]),[E,M]=o.useState(()=>new Array(n.length).fill("default")),Y=!!c,N=o.useRef(new Map),U=o.useRef(0),Q=o.useRef(i);o.useEffect(()=>{Q.current=i},[i]);const H=o.useRef(l);o.useEffect(()=>{H.current=l},[l]);const C=s?f:h,A=a.map((u,b)=>{if(u.id!==void 0&&u.id!==null)return{...u,id:String(u.id)};const v=JSON.stringify(u);return N.current.has(v)||N.current.set(v,`__synthetic-${U.current++}`),{...u,id:N.current.get(v)}});o.useEffect(()=>{s||(y(4),S(1)),!r&&k(u=>{const b=new Set(A.map(R=>R.id)),v=u.filter(R=>b.has(R));return v.length===u.length?u:v})},[a,r,s]);const j=s?Math.max(1,Math.ceil((m??0)/t)):Math.ceil(A.length/t);o.useEffect(()=>{s||C===g&&g<j&&y(u=>Math.min(u+4,j))},[C,g,j,s]),o.useEffect(()=>{Q.current?.(x)},[x]),o.useEffect(()=>{H.current?.(u=>k(u))},[]);const Z=o.useCallback(u=>{s?d?.(1):S(1),p?.(u)},[p,s,d]),ee=o.useCallback(u=>{if(!c)return;const b=xe(E[u]??"default");M(n.map((v,R)=>R===u?b:"default")),c({columnIndex:u,direction:b}),s?d?.(1):S(1)},[c,E,n,s,d]),w=s?A:A.slice(0,g*t),te=s?w:w.slice((C-1)*t,C*t),J=w.length>0&&w.every(u=>x.includes(u.id)),ae=w.some(u=>x.includes(u.id))&&!J,se=o.useCallback(u=>{k(u?w.map(b=>b.id):[])},[w]),ne=o.useCallback((u,b)=>{k(v=>b?[...v,u]:v.filter(R=>R!==u))},[]),K=o.useCallback(()=>{s?d?.(Math.max(C-1,1)):S(u=>Math.max(u-1,1))},[s,d,C]),oe=o.useCallback(()=>{s?d?.(Math.min(C+1,j)):S(u=>Math.min(u+1,Math.min(j,g)))},[s,d,C,j,g]);return{currentPage:C,currentRows:te,visibleData:w,totalPages:j,loadedPages:g,isControlled:s,selectedRows:x,sortStates:E,allSelected:J,someSelected:ae,handleSearch:Z,handleSort:ee,handleSelectAll:se,handleRowSelection:ne,handlePageLeft:K,handlePageRight:oe,sortable:Y}}const I=({columns:a,data:t,skeleton:n,isSkeleton:r,ariaLabel:i,rowsPerPage:l=4,withCheckbox:c=!1,headerSelectedChildren:p,textRowsSelected:f,onSelectedRowsChange:m,onUpdateSelectedRows:d,onSort:s,onSearch:h,page:S,totalItems:g,onPageChange:y})=>{const x=r??n,{currentPage:k,currentRows:E,totalPages:M,loadedPages:Y,isControlled:N,selectedRows:U,sortStates:Q,allSelected:H,someSelected:C,handleSearch:A,handleSort:j,handleSelectAll:Z,handleRowSelection:ee,handlePageLeft:w,handlePageRight:te,sortable:J}=Te({data:t,rowsPerPage:l,columns:a,skeleton:x,onSelectedRowsChange:m,onUpdateSelectedRows:d,onSort:s,onSearch:h,page:S,totalItems:g,onPageChange:y}),ae=a.map(T=>T.key),se=a.map(T=>T.label),ne=t.map((T,de)=>({...T,id:T.id??String(de)})),K=Ie(a,ne),{ref:oe,isOverflowed:u}=Ae(),b=x&&t.length===0,v=x&&t.length>0,R=E.length===0&&!x,ie=56.6,[re,ce]=o.useState(ie);return e.jsxs("div",{className:"zz-data-table",children:[h?e.jsx(Se,{skeleton:b,onSearch:A,rowsSelected:U.length,textRowsSelected:f,children:p}):null,e.jsxs("div",{ref:oe,className:`data-table-body ${u?"overflowed":""}`,role:"table","aria-label":i,"aria-busy":x||void 0,style:{height:l*re+42,opacity:v?.5:1,pointerEvents:v?"none":void 0,transition:"opacity 0.15s ease"},children:[e.jsx("div",{className:"data-table-body-header",role:"rowgroup",children:e.jsx(be,{skeleton:b,headers:se,sortStates:Q,columnWidths:K,withCheckbox:c,allSelected:H,someSelected:C,onSort:j,onSelectAll:Z,sortable:J})}),R?e.jsx("div",{className:"data-table-body-empty",role:"row",children:e.jsx("div",{role:"cell",children:e.jsx(ue,{title:"Nenhum resultado encontrado",description:"Tente ajustar os termos de pesquisa para encontrar o que procura.",icon:"search_off"})})}):e.jsx(Le,{withCheckbox:c,columnWidths:K,columnKeys:ae,currentRows:E,selectedRows:U,skeleton:b,onRowSelection:ee,rowHeight:re,onRowHeightChange:ce})]}),e.jsx(Ce,{currentPage:k,totalPages:M,skeleton:b,onClickLeft:w,onClickRight:te,disabledLeft:k===1||E.length===0,disabledRight:N?k===M||E.length===0:k===Math.min(M,Y)||E.length===0})]})};I.displayName="DataTable";const O=[{key:"name",label:"Nome",minWidth:160},{key:"email",label:"E-mail",minWidth:220},{key:"role",label:"Cargo",minWidth:140},{key:"department",label:"Área",minWidth:140},{key:"status",label:"Status",minWidth:100}],L=a=>e.jsx(he,{label:a,type:"light",variant:a==="Ativo"?"primary":"default"}),D=[{name:"Ana Souza",email:"ana@empresa.com",role:"Engenheira",department:"Produto",status:L("Ativo")},{name:"Bruno Lima",email:"bruno@empresa.com",role:"Designer",department:"Design",status:L("Ativo")},{name:"Carla Mendes",email:"carla@empresa.com",role:"PO",department:"Produto",status:L("Inativo")},{name:"Diego Faria",email:"diego@empresa.com",role:"Engenheiro",department:"Plataforma",status:L("Ativo")},{name:"Elena Castro",email:"elena@empresa.com",role:"Data Scientist",department:"Dados",status:L("Ativo")},{name:"Felipe Rocha",email:"felipe@empresa.com",role:"SRE",department:"Plataforma",status:L("Inativo")},{name:"Gabi Torres",email:"gabi@empresa.com",role:"UX Writer",department:"Design",status:L("Ativo")},{name:"Hugo Martins",email:"hugo@empresa.com",role:"Engenheiro",department:"Backend",status:L("Ativo")},{name:"Íris Nunes",email:"iris@empresa.com",role:"QA",department:"Qualidade",status:L("Ativo")},{name:"João Pires",email:"joao@empresa.com",role:"DevOps",department:"Plataforma",status:L("Inativo")},{name:"Karen Alves",email:"karen@empresa.com",role:"Engenheira",department:"Frontend",status:L("Ativo")},{name:"Lucas Barros",email:"lucas@empresa.com",role:"Product Analyst",department:"Produto",status:L("Ativo")}],Ue={title:"Components/DataTable",component:I,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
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
        `}}},argTypes:{columns:{control:!1,description:"Definição das colunas. Cada item possui `key` (campo no objeto de dados), `label` (cabeçalho) e `minWidth` opcional."},data:{control:!1,description:"Array de objetos com campos correspondentes às `key`s das colunas."},skeleton:{control:"boolean",description:"Exibe o estado de carregamento skeleton."},rowsPerPage:{control:{type:"number",min:1,max:20},description:"Número de linhas por página."},withCheckbox:{control:"boolean",description:"Exibe checkboxes para seleção de linhas."},textRowsSelected:{control:"text",description:"Sufixo do contador de linhas selecionadas."},onSearch:{control:!1,description:"Callback disparado ao digitar na busca. A filtragem é responsabilidade do consumidor."},onSort:{control:!1,description:"Callback disparado ao clicar em um cabeçalho de coluna. A ordenação é responsabilidade do consumidor."},onSelectedRowsChange:{control:!1,description:"Callback disparado quando a seleção de linhas muda."},onUpdateSelectedRows:{control:!1,description:"Expõe uma função para atualizar a seleção externamente."},headerSelectedChildren:{control:!1,description:"ReactNode exibido na barra de ações quando há linhas selecionadas."}},args:{columns:O,data:D,skeleton:!1,rowsPerPage:5,withCheckbox:!1,textRowsSelected:"itens selecionados"}},W={},_={args:{skeleton:!0,data:[]}},q={args:{data:[],skeleton:!1}},F={render:a=>{const[t,n]=o.useState(""),[r,i]=o.useState(!1),l=D.filter(p=>Object.values(p).some(f=>String(f).toLowerCase().includes(t.toLowerCase()))),c=p=>{i(!0),setTimeout(()=>{n(p),i(!1)},600)};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("p",{style:{fontSize:12,color:"var(--s-color-content-default)"},children:["Query atual: ",e.jsxs("strong",{children:['"',t,'"']})," — ",l.length," ","resultado(s)"]}),e.jsx(I,{...a,data:l,skeleton:r,onSearch:c})]})}},V={render:a=>{const[t,n]=o.useState(null),[r,i]=o.useState(!1),l=(()=>{if(!t||t.direction==="default")return D;const f=O[t.columnIndex]?.key;return f?[...D].sort((m,d)=>{const s=String(m[f]),h=String(d[f]);return t.direction==="asc"?s.localeCompare(h):h.localeCompare(s)}):D})(),c=f=>{i(!0),setTimeout(()=>{n(f),i(!1)},400)},p={asc:"crescente",desc:"decrescente",default:"padrão"};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx("p",{style:{fontSize:12,color:"var(--s-color-content-default)"},children:t?`Ordenando por coluna ${t.columnIndex} (${O[t.columnIndex]?.label}) — ${p[t.direction]}`:"Clique em um cabeçalho de coluna para ordenar"}),e.jsx(I,{...a,data:l,skeleton:r,onSort:c})]})}},B={render:a=>{const[t,n]=o.useState(""),[r,i]=o.useState(null),[l,c]=o.useState(!1),p=(()=>{let m=D.filter(d=>Object.values(d).some(s=>String(s).toLowerCase().includes(t.toLowerCase())));if(r&&r.direction!=="default"){const d=O[r.columnIndex]?.key;d&&(m=[...m].sort((s,h)=>{const S=String(s[d]),g=String(h[d]);return r.direction==="asc"?S.localeCompare(g):g.localeCompare(S)}))}return m})(),f=m=>{c(!0),setTimeout(()=>{m(),c(!1)},500)};return e.jsx(I,{...a,data:p,skeleton:l,onSearch:m=>f(()=>n(m)),onSort:m=>f(()=>i(m))})}},z={args:{withCheckbox:!0,textRowsSelected:"itens selecionados",headerSelectedChildren:e.jsxs(e.Fragment,{children:[e.jsx(X,{size:"md",variant:"secondary",onClick:()=>alert("Exportar selecionados"),children:"Exportar"}),e.jsx(X,{size:"md",variant:"primary",onClick:()=>alert("Excluir selecionados"),children:"Excluir"})]})},render:a=>{const[t,n]=o.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("p",{style:{fontSize:12,color:"var(--s-color-content-default)"},children:["IDs selecionados:"," ",e.jsxs("strong",{children:["[",t.join(", ")||"nenhum","]"]})]}),e.jsx(I,{...a,onSelectedRowsChange:n})]})}},P={args:{rowsPerPage:8}},$={render:()=>{const[a,t]=o.useState(""),[n,r]=o.useState(null),[i,l]=o.useState([]),[c,p]=o.useState(!1),f=o.useRef(null),m=(()=>{let s=D.filter(h=>Object.values(h).some(S=>String(S).toLowerCase().includes(a.toLowerCase())));if(n&&n.direction!=="default"){const h=O[n.columnIndex]?.key;h&&(s=[...s].sort((S,g)=>{const y=String(S[h]),x=String(g[h]);return n.direction==="asc"?y.localeCompare(x):x.localeCompare(y)}))}return s})(),d=s=>{p(!0),setTimeout(()=>{s(),p(!1)},500)};return e.jsxs(e.Fragment,{children:[e.jsx(I,{columns:O,data:m,skeleton:c,rowsPerPage:4,withCheckbox:!0,textRowsSelected:"itens selecionados",onSearch:s=>d(()=>t(s)),onSort:s=>d(()=>r(s)),onSelectedRowsChange:l,onUpdateSelectedRows:s=>{f.current=s},headerSelectedChildren:e.jsxs(e.Fragment,{children:[e.jsx(X,{size:"md",variant:"secondary",onClick:()=>alert("Exportar"),children:"Exportar"}),e.jsx(X,{size:"md",variant:"primary",onClick:()=>alert("Excluir"),children:"Excluir"})]})}),i.length>0&&e.jsxs("p",{style:{fontSize:12,color:"var(--s-color-content-default)"},children:["Selecionados: ",e.jsxs("strong",{children:["[",i.join(", "),"]"]})]})]})}},Qe=["Default","Loading","Empty","WithServerSideSearch","WithServerSideSort","WithSearchAndSort","WithCheckboxAndBulkActions","DenseTable","FullExample"];W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:"{}",...W.parameters?.docs?.source},description:{story:`Estado padrão com dados estáticos.\r
Navegue pelas páginas usando os controles de paginação.`,...W.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    skeleton: true,
    data: []
  }
}`,..._.parameters?.docs?.source},description:{story:"Estado de carregamento — exibe linhas skeleton enquanto os dados chegam.",..._.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    data: [],
    skeleton: false
  }
}`,...q.parameters?.docs?.source},description:{story:"Tabela sem dados após busca sem resultados.",...q.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source},description:{story:"Demonstração do `onSearch` server-side.\r\nO componente emite o valor digitado; a filtragem é feita localmente\r\nneste exemplo para simular uma resposta de API.",...F.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source},description:{story:"Demonstração do `onSort` server-side.\r\nO componente emite `{ columnIndex, direction }`;\r\na ordenação é aplicada localmente para simular uma resposta de API.",...V.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:"Busca e sort server-side combinados — o cenário mais comum em produção.",...B.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source},description:{story:"Seleção de linhas habilitada com ações em bulk no header.",...z.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    rowsPerPage: 8
  }
}`,...P.parameters?.docs?.source},description:{story:"Tabela com maior número de linhas por página para visualização densa.",...P.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`Combinação completa: search, sort, checkbox, bulk actions e controle externo.\r
Representa o cenário mais completo de uso em produção.`,...$.parameters?.docs?.description}}};export{W as Default,P as DenseTable,q as Empty,$ as FullExample,_ as Loading,z as WithCheckboxAndBulkActions,B as WithSearchAndSort,F as WithServerSideSearch,V as WithServerSideSort,Qe as __namedExportsOrder,Ue as default};
