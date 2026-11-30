import{r as n,j as e}from"./iframe-CAssQX6-.js";/* empty css               */import{E as ue}from"./EmptyState-Bj34mWyo.js";import{I as me}from"./InputSearch-BINNC6jn.js";import{I as pe}from"./Icon-T2mZzykL.js";import{S as Y}from"./Skeleton-CJ_5SNmF.js";import{C as ie}from"./Checkbox-CvBjBeZw.js";import{P as he}from"./Pagination-DBrTSLO2.js";import{B as Se}from"./Badge-CFHgPBDq.js";import{B as Z}from"./Button-D7sc9Hua.js";import"./preload-helper-PPVm8Dsz.js";import"./ButtonIcon-CaUekCJ8.js";import"./Loading-X96qE125.js";const fe=({skeleton:s,onSearch:t,rowsSelected:o=0,textRowsSelected:r,children:l})=>{const i=o>0,m=`${o} ${r??""}`.trim(),p=n.useRef(""),h=d=>{p.current=d,d===""&&t("")},u=d=>{d.key==="Enter"&&t(p.current)};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:`data-table-header-rows-selected ${i?"fade-in":"fade-out"}`,style:{visibility:i?"visible":"hidden",display:i?"":"none"},children:[e.jsx("p",{className:"textRowsSelected",style:{height:"40px",alignItems:"center",display:"flex"},children:m},m),e.jsx("div",{className:"data-table-header-rows-selected-buttons",children:l})]}),e.jsx("div",{className:`data-table-header ${i?"fade-out":"fade-in"}`,style:{visibility:i?"hidden":"visible",display:i?"none":""},children:e.jsx(me,{isSkeleton:s,placeholder:"Procurar",onDebouncedChange:h,debounceMs:0,onKeyDown:u})})]})};function ge(s){return{asc:"arrow_downward",desc:"arrow_upward",default:"swap_vert"}[s]}const xe={asc:"ascending",desc:"descending",default:"none"},ye=({skeleton:s,headers:t,sortStates:o,columnWidths:r,withCheckbox:l,allSelected:i,someSelected:m,onSort:p,onSelectAll:h,sortable:u})=>e.jsxs("div",{style:{display:"flex",flex:"1"},role:"row",children:[l&&e.jsx("div",{className:"data-table-body-header-checkbox",role:"columnheader",children:s?e.jsx(Y,{height:"24px",width:"24px"}):e.jsx(ie,{indeterminate:m,modelValue:i,onUpdate:h})}),t.map((d,a)=>{const f=["data-table-row-header",s&&"loading-skeleton",a===0&&"first",a===t.length-1&&"last",!u&&"no-sort"].filter(Boolean).join(" ");return e.jsx("div",{className:f,style:{minWidth:r[a]},role:"columnheader","aria-sort":u?xe[o[a]??"default"]:void 0,tabIndex:u&&!s?0:void 0,onClick:()=>p(a),onKeyDown:S=>{!u||s||(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),p(a))},children:s?e.jsx(Y,{height:"24px",width:"80px"}):e.jsxs(e.Fragment,{children:[d,e.jsx(pe,{icon:ge(o[a]),size:"sm"})]})},d)})]}),be=({children:s,skeleton:t,style:o})=>e.jsx("div",{className:"data-table-row-content",style:o,children:t?e.jsx(Y,{height:"24px",width:"80px"}):s});function ve(s,t){return Array.from({length:s},(o,r)=>({id:`skeleton-${r}`,...Object.fromEntries(t.map(l=>[l,Math.random().toString(36).substring(2,8)]))}))}const ke=({currentRows:s,selectedRows:t,skeleton:o,onRowSelection:r,columnWidths:l,withCheckbox:i,columnKeys:m,rowHeight:p,onRowHeightChange:h})=>{const u=o?ve(5,m):s,d=n.useRef(null),a=n.useRef(!1);return n.useEffect(()=>{if(o||a.current)return;const f=d.current;if(!f)return;let S=0,g=0,b=!1;const x=()=>{if(b)return;const L=f.getBoundingClientRect().height;L>0&&(a.current=!0,h(L))},k=()=>{S=requestAnimationFrame(()=>{g=requestAnimationFrame(x)})};return document.fonts?.ready?document.fonts.ready.then(k):k(),()=>{b=!0,cancelAnimationFrame(S),cancelAnimationFrame(g)}},[o,u]),e.jsx("div",{className:"data-table-body-content",style:{flexDirection:"column"},role:"rowgroup",children:u.map((f,S)=>{const g=o?`skeleton-${S}`:f.id;return e.jsx("div",{className:"data-table-body-content-row",role:"row","aria-selected":i?t.includes(g):void 0,ref:S===0?d:void 0,children:e.jsxs("div",{style:{display:"flex",flex:"1"},children:[i&&e.jsx("div",{className:"data-table-body-content-checkbox",role:"cell",children:o?e.jsx(Y,{height:"24px",width:"24px"}):e.jsx(ie,{disabled:o,modelValue:t.includes(g),onUpdate:b=>r(g,b)})}),m.map((b,x)=>e.jsx("div",{className:"data-table-body-content-row",role:"cell",children:e.jsx(be,{skeleton:o,style:{minWidth:l[x]},children:f[b]})},b))]})},g)})})},Ee=({currentPage:s,totalPages:t,disabledLeft:o,disabledRight:r,skeleton:l,onClickLeft:i,onClickRight:m})=>{const p=`Mostrando ${t===0?0:s} de ${t}`;return e.jsx("div",{className:"data-table-footer",children:e.jsx(he,{label:p,variant:"leftLabel",onClickLeft:i,onClickRight:m,disabledLeft:o,disabledRight:r,skeleton:l})})};function Ce(s,t){const o=n.useCallback(r=>{const l=document.createElement("span");l.textContent=r,document.body.appendChild(l);const i=l.getBoundingClientRect().width;return document.body.removeChild(l),i},[]);return n.useMemo(()=>s.map(r=>{const l=t.map(h=>String(h[r.key]??"")),i=o(r.label),m=Math.max(0,...l.map(o)),p=Math.max(i,m)+50;return Math.max(p,r.minWidth??0)}),[s,t,o])}function Le(){const s=n.useRef(null),[t,o]=n.useState(!1);return n.useEffect(()=>{const r=s.current;if(!r)return;const l=()=>{o(r.scrollWidth>r.clientWidth)},i=new ResizeObserver(l);return i.observe(r),l(),()=>i.unobserve(r)},[]),{ref:s,isOverflowed:t}}function we({data:s,rowsPerPage:t,columns:o,skeleton:r,onSelectedRowsChange:l,onUpdateSelectedRows:i,onSort:m,onSearch:p,page:h,totalItems:u,onPageChange:d}){const a=h!==void 0&&u!==void 0&&d!==void 0,[f,S]=n.useState(1),[g,b]=n.useState(4),[x,k]=n.useState([]),[L,W]=n.useState(()=>new Array(o.length).fill("default")),ee=!!m,M=n.useRef(new Map),H=n.useRef(0),K=n.useRef(l);n.useEffect(()=>{K.current=l},[l]);const G=n.useRef(i);n.useEffect(()=>{G.current=i},[i]);const C=a?h:f,A=s.map((c,v)=>{if(c.id!==void 0&&c.id!==null)return{...c,id:String(c.id)};const y=JSON.stringify(c);return M.current.has(y)||M.current.set(y,`__synthetic-${H.current++}`),{...c,id:M.current.get(y)}});n.useEffect(()=>{a||(b(4),S(1)),!r&&k(c=>{const v=new Set(A.map(R=>R.id)),y=c.filter(R=>v.has(R));return y.length===c.length?c:y})},[s,r,a]);const j=a?Math.max(1,Math.ceil((u??0)/t)):Math.ceil(A.length/t);n.useEffect(()=>{a||C===g&&g<j&&b(c=>Math.min(c+4,j))},[C,g,j,a]),n.useEffect(()=>{K.current?.(x)},[x]),n.useEffect(()=>{G.current?.(c=>k(c))},[]);const te=n.useCallback(c=>{a?d?.(1):S(1),p?.(c)},[p,a,d]),ae=n.useCallback(c=>{W(v=>{const y=[...v],R=y[c],N=["default","asc","desc"],V=N[(N.indexOf(R)+1)%N.length];return y[c]=V,m?.({columnIndex:c,direction:V}),y}),a?d?.(1):S(1)},[m,a,d]),w=a?A:A.slice(0,g*t),se=a?w:w.slice((C-1)*t,C*t),J=w.length>0&&w.every(c=>x.includes(c.id)),ne=w.some(c=>x.includes(c.id))&&!J,oe=n.useCallback(c=>{k(c?w.map(v=>v.id):[])},[w]),re=n.useCallback((c,v)=>{k(y=>v?[...y,c]:y.filter(R=>R!==c))},[]),X=n.useCallback(()=>{a?d?.(Math.max(C-1,1)):S(c=>Math.max(c-1,1))},[a,d,C]),le=n.useCallback(()=>{a?d?.(Math.min(C+1,j)):S(c=>Math.min(c+1,Math.min(j,g)))},[a,d,C,j,g]);return{currentPage:C,currentRows:se,visibleData:w,totalPages:j,loadedPages:g,isControlled:a,selectedRows:x,sortStates:L,allSelected:J,someSelected:ne,handleSearch:te,handleSort:ae,handleSelectAll:oe,handleRowSelection:re,handlePageLeft:X,handlePageRight:le,sortable:ee}}const I=({columns:s,data:t,skeleton:o,isSkeleton:r,ariaLabel:l,rowsPerPage:i=4,withCheckbox:m=!1,headerSelectedChildren:p,textRowsSelected:h,onSelectedRowsChange:u,onUpdateSelectedRows:d,onSort:a,onSearch:f,page:S,totalItems:g,onPageChange:b})=>{const x=r??o,{currentPage:k,currentRows:L,totalPages:W,loadedPages:ee,isControlled:M,selectedRows:H,sortStates:K,allSelected:G,someSelected:C,handleSearch:A,handleSort:j,handleSelectAll:te,handleRowSelection:ae,handlePageLeft:w,handlePageRight:se,sortable:J}=we({data:t,rowsPerPage:i,columns:s,skeleton:x,onSelectedRowsChange:u,onUpdateSelectedRows:d,onSort:a,onSearch:f,page:S,totalItems:g,onPageChange:b}),ne=s.map(T=>T.key),oe=s.map(T=>T.label),re=t.map((T,de)=>({...T,id:T.id??String(de)})),X=Ce(s,re),{ref:le,isOverflowed:c}=Le(),v=x&&t.length===0,y=x&&t.length>0,R=L.length===0&&!x,N=56.6,[V,ce]=n.useState(N);return e.jsxs("div",{className:"data-table",children:[f?e.jsx(fe,{skeleton:v,onSearch:A,rowsSelected:H.length,textRowsSelected:h,children:p}):null,e.jsxs("div",{ref:le,className:`data-table-body ${c?"overflowed":""}`,role:"table","aria-label":l,"aria-busy":x||void 0,style:{height:i*V+42,opacity:y?.5:1,pointerEvents:y?"none":void 0,transition:"opacity 0.15s ease"},children:[e.jsx("div",{className:"data-table-body-header",role:"rowgroup",children:e.jsx(ye,{skeleton:v,headers:oe,sortStates:K,columnWidths:X,withCheckbox:m,allSelected:G,someSelected:C,onSort:j,onSelectAll:te,sortable:J})}),R?e.jsx("div",{className:"data-table-body-empty",children:e.jsx(ue,{title:"Nenhum resultado encontrado",description:"Tente ajustar os termos de pesquisa para encontrar o que procura.",icon:"search_off"})}):e.jsx(ke,{withCheckbox:m,columnWidths:X,columnKeys:ne,currentRows:L,selectedRows:H,skeleton:v,onRowSelection:ae,rowHeight:V,onRowHeightChange:ce})]}),e.jsx(Ee,{currentPage:k,totalPages:W,skeleton:v,onClickLeft:w,onClickRight:se,disabledLeft:k===1||L.length===0,disabledRight:M?k===W||L.length===0:k===Math.min(W,ee)||L.length===0})]})};I.displayName="DataTable";const O=[{key:"name",label:"Nome",minWidth:160},{key:"email",label:"E-mail",minWidth:220},{key:"role",label:"Cargo",minWidth:140},{key:"department",label:"Área",minWidth:140},{key:"status",label:"Status",minWidth:100}],E=s=>e.jsx(Se,{label:s,type:"light",variant:s==="Ativo"?"primary":"default"}),D=[{name:"Ana Souza",email:"ana@empresa.com",role:"Engenheira",department:"Produto",status:E("Ativo")},{name:"Bruno Lima",email:"bruno@empresa.com",role:"Designer",department:"Design",status:E("Ativo")},{name:"Carla Mendes",email:"carla@empresa.com",role:"PO",department:"Produto",status:E("Inativo")},{name:"Diego Faria",email:"diego@empresa.com",role:"Engenheiro",department:"Plataforma",status:E("Ativo")},{name:"Elena Castro",email:"elena@empresa.com",role:"Data Scientist",department:"Dados",status:E("Ativo")},{name:"Felipe Rocha",email:"felipe@empresa.com",role:"SRE",department:"Plataforma",status:E("Inativo")},{name:"Gabi Torres",email:"gabi@empresa.com",role:"UX Writer",department:"Design",status:E("Ativo")},{name:"Hugo Martins",email:"hugo@empresa.com",role:"Engenheiro",department:"Backend",status:E("Ativo")},{name:"Íris Nunes",email:"iris@empresa.com",role:"QA",department:"Qualidade",status:E("Ativo")},{name:"João Pires",email:"joao@empresa.com",role:"DevOps",department:"Plataforma",status:E("Inativo")},{name:"Karen Alves",email:"karen@empresa.com",role:"Engenheira",department:"Frontend",status:E("Ativo")},{name:"Lucas Barros",email:"lucas@empresa.com",role:"Product Analyst",department:"Produto",status:E("Ativo")}],_e={title:"Components/DataTable",component:I,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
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
        `}}},argTypes:{columns:{control:!1,description:"Definição das colunas. Cada item possui `key` (campo no objeto de dados), `label` (cabeçalho) e `minWidth` opcional."},data:{control:!1,description:"Array de objetos com campos correspondentes às `key`s das colunas."},skeleton:{control:"boolean",description:"Exibe o estado de carregamento skeleton."},rowsPerPage:{control:{type:"number",min:1,max:20},description:"Número de linhas por página."},withCheckbox:{control:"boolean",description:"Exibe checkboxes para seleção de linhas."},textRowsSelected:{control:"text",description:"Sufixo do contador de linhas selecionadas."},onSearch:{control:!1,description:"Callback disparado ao digitar na busca. A filtragem é responsabilidade do consumidor."},onSort:{control:!1,description:"Callback disparado ao clicar em um cabeçalho de coluna. A ordenação é responsabilidade do consumidor."},onSelectedRowsChange:{control:!1,description:"Callback disparado quando a seleção de linhas muda."},onUpdateSelectedRows:{control:!1,description:"Expõe uma função para atualizar a seleção externamente."},headerSelectedChildren:{control:!1,description:"ReactNode exibido na barra de ações quando há linhas selecionadas."}},args:{columns:O,data:D,skeleton:!1,rowsPerPage:5,withCheckbox:!1,textRowsSelected:"itens selecionados"}},q={},F={args:{skeleton:!0,data:[]}},_={args:{data:[],skeleton:!1}},B={render:s=>{const[t,o]=n.useState(""),[r,l]=n.useState(!1),i=D.filter(p=>Object.values(p).some(h=>String(h).toLowerCase().includes(t.toLowerCase()))),m=p=>{l(!0),setTimeout(()=>{o(p),l(!1)},600)};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("p",{style:{fontSize:12,color:"#666"},children:["Query atual: ",e.jsxs("strong",{children:['"',t,'"']})," — ",i.length," ","resultado(s)"]}),e.jsx(I,{...s,data:i,skeleton:r,onSearch:m})]})}},z={render:s=>{const[t,o]=n.useState(null),[r,l]=n.useState(!1),i=(()=>{if(!t||t.direction==="default")return D;const h=O[t.columnIndex]?.key;return h?[...D].sort((u,d)=>{const a=String(u[h]),f=String(d[h]);return t.direction==="asc"?a.localeCompare(f):f.localeCompare(a)}):D})(),m=h=>{l(!0),setTimeout(()=>{o(h),l(!1)},400)},p={asc:"crescente",desc:"decrescente",default:"padrão"};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsx("p",{style:{fontSize:12,color:"#666"},children:t?`Ordenando por coluna ${t.columnIndex} (${O[t.columnIndex]?.label}) — ${p[t.direction]}`:"Clique em um cabeçalho de coluna para ordenar"}),e.jsx(I,{...s,data:i,skeleton:r,onSort:m})]})}},P={render:s=>{const[t,o]=n.useState(""),[r,l]=n.useState(null),[i,m]=n.useState(!1),p=(()=>{let u=D.filter(d=>Object.values(d).some(a=>String(a).toLowerCase().includes(t.toLowerCase())));if(r&&r.direction!=="default"){const d=O[r.columnIndex]?.key;d&&(u=[...u].sort((a,f)=>{const S=String(a[d]),g=String(f[d]);return r.direction==="asc"?S.localeCompare(g):g.localeCompare(S)}))}return u})(),h=u=>{m(!0),setTimeout(()=>{u(),m(!1)},500)};return e.jsx(I,{...s,data:p,skeleton:i,onSearch:u=>h(()=>o(u)),onSort:u=>h(()=>l(u))})}},U={args:{withCheckbox:!0,textRowsSelected:"itens selecionados",headerSelectedChildren:e.jsxs(e.Fragment,{children:[e.jsx(Z,{size:"md",variant:"secondary",onClick:()=>alert("Exportar selecionados"),children:"Exportar"}),e.jsx(Z,{size:"md",variant:"primary",onClick:()=>alert("Excluir selecionados"),children:"Excluir"})]})},render:s=>{const[t,o]=n.useState([]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("p",{style:{fontSize:12,color:"#666"},children:["IDs selecionados:"," ",e.jsxs("strong",{children:["[",t.join(", ")||"nenhum","]"]})]}),e.jsx(I,{...s,onSelectedRowsChange:o})]})}},$={args:{rowsPerPage:8}},Q={render:()=>{const[s,t]=n.useState(""),[o,r]=n.useState(null),[l,i]=n.useState([]),[m,p]=n.useState(!1),h=n.useRef(null),u=(()=>{let a=D.filter(f=>Object.values(f).some(S=>String(S).toLowerCase().includes(s.toLowerCase())));if(o&&o.direction!=="default"){const f=O[o.columnIndex]?.key;f&&(a=[...a].sort((S,g)=>{const b=String(S[f]),x=String(g[f]);return o.direction==="asc"?b.localeCompare(x):x.localeCompare(b)}))}return a})(),d=a=>{p(!0),setTimeout(()=>{a(),p(!1)},500)};return e.jsxs(e.Fragment,{children:[e.jsx(I,{columns:O,data:u,skeleton:m,rowsPerPage:4,withCheckbox:!0,textRowsSelected:"itens selecionados",onSearch:a=>d(()=>t(a)),onSort:a=>d(()=>r(a)),onSelectedRowsChange:i,onUpdateSelectedRows:a=>{h.current=a},headerSelectedChildren:e.jsxs(e.Fragment,{children:[e.jsx(Z,{size:"md",variant:"secondary",onClick:()=>alert("Exportar"),children:"Exportar"}),e.jsx(Z,{size:"md",variant:"primary",onClick:()=>alert("Excluir"),children:"Excluir"})]})}),l.length>0&&e.jsxs("p",{style:{fontSize:12,color:"#666"},children:["Selecionados: ",e.jsxs("strong",{children:["[",l.join(", "),"]"]})]})]})}},Be=["Default","Loading","Empty","WithServerSideSearch","WithServerSideSort","WithSearchAndSort","WithCheckboxAndBulkActions","DenseTable","FullExample"];q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:"{}",...q.parameters?.docs?.source},description:{story:`Estado padrão com dados estáticos.\r
Navegue pelas páginas usando os controles de paginação.`,...q.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    skeleton: true,
    data: []
  }
}`,...F.parameters?.docs?.source},description:{story:"Estado de carregamento — exibe linhas skeleton enquanto os dados chegam.",...F.parameters?.docs?.description}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    data: [],
    skeleton: false
  }
}`,..._.parameters?.docs?.source},description:{story:"Tabela sem dados após busca sem resultados.",..._.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
        color: "#666"
      }}>\r
          Query atual: <strong>"{query}"</strong> — {filtered.length}{" "}\r
          resultado(s)\r
        </p>\r
        <DataTable {...args} data={filtered} skeleton={isLoading} onSearch={handleSearch} />\r
      </div>;
  }
}`,...B.parameters?.docs?.source},description:{story:"Demonstração do `onSearch` server-side.\r\nO componente emite o valor digitado; a filtragem é feita localmente\r\nneste exemplo para simular uma resposta de API.",...B.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
        color: "#666"
      }}>\r
          {sortState ? \`Ordenando por coluna \${sortState.columnIndex} (\${DEFAULT_COLUMNS[sortState.columnIndex]?.label}) — \${directionLabel[sortState.direction]}\` : "Clique em um cabeçalho de coluna para ordenar"}\r
        </p>\r
        <DataTable {...args} data={sorted} skeleton={isLoading} onSort={handleSort} />\r
      </div>;
  }
}`,...z.parameters?.docs?.source},description:{story:"Demonstração do `onSort` server-side.\r\nO componente emite `{ columnIndex, direction }`;\r\na ordenação é aplicada localmente para simular uma resposta de API.",...z.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source},description:{story:"Busca e sort server-side combinados — o cenário mais comum em produção.",...P.parameters?.docs?.description}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
        color: "#666"
      }}>\r
          IDs selecionados:{" "}\r
          <strong>[{selectedIds.join(", ") || "nenhum"}]</strong>\r
        </p>\r
        <DataTable {...args} onSelectedRowsChange={setSelectedIds} />\r
      </div>;
  }
}`,...U.parameters?.docs?.source},description:{story:"Seleção de linhas habilitada com ações em bulk no header.",...U.parameters?.docs?.description}}};$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    rowsPerPage: 8
  }
}`,...$.parameters?.docs?.source},description:{story:"Tabela com maior número de linhas por página para visualização densa.",...$.parameters?.docs?.description}}};Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
        color: "#666"
      }}>\r
            Selecionados: <strong>[{selectedIds.join(", ")}]</strong>\r
          </p>}\r
      </>;
  }
}`,...Q.parameters?.docs?.source},description:{story:`Combinação completa: search, sort, checkbox, bulk actions e controle externo.\r
Representa o cenário mais completo de uso em produção.`,...Q.parameters?.docs?.description}}};export{q as Default,$ as DenseTable,_ as Empty,Q as FullExample,F as Loading,U as WithCheckboxAndBulkActions,P as WithSearchAndSort,B as WithServerSideSearch,z as WithServerSideSort,Be as __namedExportsOrder,_e as default};
