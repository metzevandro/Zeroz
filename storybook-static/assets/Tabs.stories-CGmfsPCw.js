import{r as c,j as a}from"./iframe-CAssQX6-.js";/* empty css               */import{B as R}from"./Badge-CFHgPBDq.js";import"./preload-helper-PPVm8Dsz.js";function T({count:e}){const[p,r]=c.useState(0),[F,w]=c.useState({left:0,width:0}),m=c.useRef(null),u=c.useCallback(d=>{const o=m.current;if(!o)return;const n=o.children[d];if(!n)return;const s=o.getBoundingClientRect(),l=n.getBoundingClientRect();w({left:l.left-s.left+o.scrollLeft,width:l.width})},[]),b=c.useCallback(d=>{const o=m.current;if(!o)return;const n=o.children[d];if(!n)return;const s=n.getBoundingClientRect(),l=o.getBoundingClientRect(),D=s.left-l.left-(o.clientWidth-s.width)/2;o.scrollTo({left:o.scrollLeft+D,behavior:"smooth"})},[]),C=c.useCallback(d=>{r(d),u(d),b(d)},[u,b]);return c.useLayoutEffect(()=>{u(p)},[e]),{activeTab:p,indicatorStyle:F,tabItemGroupRef:m,setActiveTab:C}}function P({content:e}){return a.jsx("div",{className:"tab-root",children:a.jsx("div",{children:e})})}const i=({tabs:e,widthFull:p=!1})=>{const{activeTab:r,indicatorStyle:F,tabItemGroupRef:w,setActiveTab:m}=T({count:e.length}),u=c.useId(),b=n=>`${u}-tab-${n}`,C=`${u}-panel`,d=n=>{if(!["ArrowRight","ArrowLeft","Home","End"].includes(n.key)||e.length===0)return;n.preventDefault();let l=r;n.key==="ArrowRight"&&(l=(r+1)%e.length),n.key==="ArrowLeft"&&(l=(r-1+e.length)%e.length),n.key==="Home"&&(l=0),n.key==="End"&&(l=e.length-1),m(l),w.current?.querySelectorAll('[role="tab"]')[l]?.focus()},o=p?{width:`${100/e.length}%`}:void 0;return a.jsxs("div",{className:"tab-root",children:[a.jsxs("div",{className:"tab-item-group",ref:w,role:"tablist",onKeyDown:d,children:[e.map((n,s)=>a.jsx("button",{id:b(s),type:"button",tabIndex:s===r?0:-1,"aria-controls":C,style:o,className:`tab-item ${s===r?"tab-item-active":""}`,onClick:()=>m(s),role:"tab","aria-selected":s===r,children:n.label},s)),a.jsx("div",{className:"tab-indicator","aria-hidden":"true",style:{left:F.left,width:F.width}})]}),a.jsx("div",{className:"tab-content",role:"tabpanel",id:C,"aria-labelledby":b(r),children:e[r]&&a.jsx(P,{content:e[r].content})})]})},L={title:"Components/Tabs",component:i,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
O **Tabs** renderiza uma faixa horizontal de abas com indicador deslizante animado
e um painel de conteúdo para a aba ativa.

O indicador desliza suavemente entre as abas via transições CSS em um elemento
absolutamente posicionado cujas propriedades \`left\` e \`width\` são derivadas
do \`getBoundingClientRect()\` do botão ativo.

Quando a faixa transborda horizontalmente, a aba ativa é automaticamente
centralizada na área visível via scroll suave.

### Props
| Prop         | Tipo          | Padrão    | Descrição                                                          |
|--------------|---------------|-----------|--------------------------------------------------------------------|
| \`tabs\`      | \`TabItem[]\`  | —         | Array de definições de aba. Cada entrada produz um botão e painel  |
| \`widthFull\` | \`boolean\`   | \`false\`  | Estica cada botão para preencher uma fração igual da largura       |

### TabItem
| Campo      | Tipo               | Descrição                                    |
|------------|--------------------|----------------------------------------------|
| \`label\`   | \`string\`          | Texto exibido no botão da aba                |
| \`content\` | \`React.ReactNode\` | Conteúdo renderizado quando a aba está ativa |

### Quando usar
- Alternar entre visualizações relacionadas dentro do mesmo contexto
- Conteúdo denso que pertence à mesma página mas não pode ser exibido de uma vez

### Boas práticas
- Mantenha os labels curtos (1–2 palavras) para evitar overflow em telas pequenas
- Use \`widthFull\` quando há 2–4 abas e deseja que preencham a largura uniformemente
- Evite mais de 6–7 abas — prefira um dropdown ou navegação lateral
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10080"}},argTypes:{widthFull:{control:"boolean",description:"Quando `true`, estica cada botão de aba para preencher uma fração igual da largura disponível.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},tabs:{control:!1,description:"Array de objetos `{ label, content }` que definem cada aba e seu painel de conteúdo. Use `render` nas stories — JSX em `args` causa erros de serialização no Storybook.",table:{type:{summary:"TabItem[]"}}}}},t=({title:e,description:p})=>a.jsxs("div",{style:{padding:"var(--s-spacing-x-small) 0"},children:[a.jsx("p",{style:{font:"var(--s-typography-paragraph-strong)"},children:e}),p&&a.jsx("p",{style:{font:"var(--s-typography-paragraph-regular)"},children:p})]}),g={name:"Default",render:()=>a.jsx(i,{tabs:[{label:"Visão geral",content:a.jsx(t,{title:"Visão geral",description:"Resumo consolidado das informações do registro."})},{label:"Detalhes",content:a.jsx(t,{title:"Detalhes",description:"Informações completas e campos detalhados."})},{label:"Histórico",content:a.jsx(t,{title:"Histórico",description:"Registro cronológico de todas as alterações."})}]})},x={name:"Largura total (widthFull)",render:()=>a.jsx(i,{widthFull:!0,tabs:[{label:"Visão geral",content:a.jsx(t,{title:"Visão geral",description:"Resumo consolidado das informações do registro."})},{label:"Detalhes",content:a.jsx(t,{title:"Detalhes",description:"Informações completas e campos detalhados."})},{label:"Histórico",content:a.jsx(t,{title:"Histórico",description:"Registro cronológico de todas as alterações."})}]})},v={name:"Comparativo — largura automática vs. total",render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-large)"},children:[a.jsxs("div",{children:[a.jsx("small",{style:{display:"block",marginBottom:"var(--s-spacing-nano)"},children:"widthFull: false (padrão)"}),a.jsx(i,{tabs:[{label:"Aba 1",content:a.jsx(t,{title:"Aba 1"})},{label:"Aba 2",content:a.jsx(t,{title:"Aba 2"})},{label:"Aba 3",content:a.jsx(t,{title:"Aba 3"})}]})]}),a.jsxs("div",{children:[a.jsx("small",{style:{display:"block",marginBottom:"var(--s-spacing-nano)"},children:"widthFull: true"}),a.jsx(i,{widthFull:!0,tabs:[{label:"Aba 1",content:a.jsx(t,{title:"Aba 1"})},{label:"Aba 2",content:a.jsx(t,{title:"Aba 2"})},{label:"Aba 3",content:a.jsx(t,{title:"Aba 3"})}]})]})]})},f={name:"Duas abas",render:()=>a.jsx(i,{widthFull:!0,tabs:[{label:"Ativos",content:a.jsx(t,{title:"Ativos",description:"Registros ativos no sistema."})},{label:"Arquivados",content:a.jsx(t,{title:"Arquivados",description:"Registros arquivados e inativados."})}]})},h={name:"Muitas abas (scrollável)",render:()=>a.jsx(i,{tabs:["Dashboard","Análises","Usuários","Faturamento","Configurações","Integrações","Logs","Suporte"].map(e=>({label:e,content:a.jsx(t,{title:e,description:`Conteúdo da aba ${e}.`})}))})},y={name:"Conteúdo rico no painel",render:()=>a.jsx(i,{tabs:[{label:"Resumo",content:a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",padding:"var(--s-spacing-x-small) 0"},children:[a.jsxs("div",{style:{display:"flex",gap:"var(--s-spacing-nano)"},children:[a.jsx(R,{label:"Ativo",type:"light",variant:"success"}),a.jsx(R,{label:"Pro",type:"default",variant:"primary"})]}),a.jsx("p",{style:{font:"var(--s-typography-paragraph-regular)"},children:"Conta criada em Janeiro de 2024. Plano Pro com renovação mensal."})]})},{label:"Membros",content:a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",padding:"var(--s-spacing-x-small) 0"},children:["Ana Souza","Carlos Lima","Jane Doe"].map(e=>a.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center"},children:[a.jsx("small",{children:e}),a.jsx(R,{label:"Editor",type:"light",variant:"default"})]},e))})},{label:"Atividade",content:a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)",padding:"var(--s-spacing-x-small) 0"},children:["Registro atualizado por Ana Souza — hoje às 14:32","Novo membro adicionado — ontem às 09:15","Plano alterado para Pro — 15/03/2025"].map(e=>a.jsx("small",{children:e},e))})}]})},E={name:"Layout mobile (≤ 490px)",globals:{viewport:{value:"mobile5",isRotated:!1}},render:()=>a.jsx(i,{widthFull:!0,tabs:[{label:"Visão geral",content:a.jsx(t,{title:"Visão geral",description:"Resumo das informações."})},{label:"Detalhes",content:a.jsx(t,{title:"Detalhes",description:"Informações detalhadas."})},{label:"Histórico",content:a.jsx(t,{title:"Histórico",description:"Registro de alterações."})}]})},j={name:"Edge case — labels longos",render:()=>a.jsx(i,{tabs:[{label:"Informações gerais",content:a.jsx(t,{title:"Informações gerais"})},{label:"Configurações avançadas",content:a.jsx(t,{title:"Configurações avançadas"})},{label:"Histórico de alterações",content:a.jsx(t,{title:"Histórico de alterações"})}]})},A={name:"Edge case — aba única",render:()=>a.jsx(i,{tabs:[{label:"Visão geral",content:a.jsx(t,{title:"Visão geral",description:"Apenas uma aba disponível."})}]})},H=["Default","WidthFull","WidthComparison","TwoTabs","ManyTabs","RichContent","MobileLayout","LongLabels","SingleTab"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Default",
  render: () => <Tabs tabs={[{
    label: "Visão geral",
    content: <Panel title="Visão geral" description="Resumo consolidado das informações do registro." />
  }, {
    label: "Detalhes",
    content: <Panel title="Detalhes" description="Informações completas e campos detalhados." />
  }, {
    label: "Histórico",
    content: <Panel title="Histórico" description="Registro cronológico de todas as alterações." />
  }]} />
}`,...g.parameters?.docs?.source},description:{story:`Três abas padrão com conteúdo de painel.\r
Clique nas abas para ver o indicador deslizar e o conteúdo trocar.`,...g.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Largura total (widthFull)",
  render: () => <Tabs widthFull tabs={[{
    label: "Visão geral",
    content: <Panel title="Visão geral" description="Resumo consolidado das informações do registro." />
  }, {
    label: "Detalhes",
    content: <Panel title="Detalhes" description="Informações completas e campos detalhados." />
  }, {
    label: "Histórico",
    content: <Panel title="Histórico" description="Registro cronológico de todas as alterações." />
  }]} />
}`,...x.parameters?.docs?.source},description:{story:`Abas em largura total — cada botão preenche uma fração igual da largura.\r
Recomendado para 2–4 abas em containers com largura definida.`,...x.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Comparativo — largura automática vs. total",
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "var(--s-spacing-large)"
  }}>\r
      <div>\r
        <small style={{
        display: "block",
        marginBottom: "var(--s-spacing-nano)"
      }}>\r
          widthFull: false (padrão)\r
        </small>\r
        <Tabs tabs={[{
        label: "Aba 1",
        content: <Panel title="Aba 1" />
      }, {
        label: "Aba 2",
        content: <Panel title="Aba 2" />
      }, {
        label: "Aba 3",
        content: <Panel title="Aba 3" />
      }]} />\r
      </div>\r
      <div>\r
        <small style={{
        display: "block",
        marginBottom: "var(--s-spacing-nano)"
      }}>\r
          widthFull: true\r
        </small>\r
        <Tabs widthFull tabs={[{
        label: "Aba 1",
        content: <Panel title="Aba 1" />
      }, {
        label: "Aba 2",
        content: <Panel title="Aba 2" />
      }, {
        label: "Aba 3",
        content: <Panel title="Aba 3" />
      }]} />\r
      </div>\r
    </div>
}`,...v.parameters?.docs?.source},description:{story:"Comparativo lado a lado de largura automática vs. largura total.",...v.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Duas abas",
  render: () => <Tabs widthFull tabs={[{
    label: "Ativos",
    content: <Panel title="Ativos" description="Registros ativos no sistema." />
  }, {
    label: "Arquivados",
    content: <Panel title="Arquivados" description="Registros arquivados e inativados." />
  }]} />
}`,...f.parameters?.docs?.source},description:{story:'Duas abas com `widthFull` — padrão comum para alternância binária\r\ncomo "Ativos / Arquivados" ou "Entrada / Saída".',...f.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Muitas abas (scrollável)",
  render: () => <Tabs tabs={["Dashboard", "Análises", "Usuários", "Faturamento", "Configurações", "Integrações", "Logs", "Suporte"].map(label => ({
    label,
    content: <Panel title={label} description={\`Conteúdo da aba \${label}.\`} />
  }))} />
}`,...h.parameters?.docs?.source},description:{story:`Muitas abas — demonstra o scroll horizontal automático e o\r
comportamento de centralização da aba ativa quando a faixa transborda.\r
Clique em abas longe da vista para ver o auto-scroll.`,...h.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Conteúdo rico no painel",
  render: () => <Tabs tabs={[{
    label: "Resumo",
    content: <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)",
      padding: "var(--s-spacing-x-small) 0"
    }}>\r
              <div style={{
        display: "flex",
        gap: "var(--s-spacing-nano)"
      }}>\r
                <Badge label="Ativo" type="light" variant="success" />\r
                <Badge label="Pro" type="default" variant="primary" />\r
              </div>\r
              <p style={{
        font: "var(--s-typography-paragraph-regular)"
      }}>\r
                Conta criada em Janeiro de 2024. Plano Pro com renovação mensal.\r
              </p>\r
            </div>
  }, {
    label: "Membros",
    content: <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)",
      padding: "var(--s-spacing-x-small) 0"
    }}>\r
              {["Ana Souza", "Carlos Lima", "Jane Doe"].map(name => <div key={name} style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>\r
                  <small>{name}</small>\r
                  <Badge label="Editor" type="light" variant="default" />\r
                </div>)}\r
            </div>
  }, {
    label: "Atividade",
    content: <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-nano)",
      padding: "var(--s-spacing-x-small) 0"
    }}>\r
              {["Registro atualizado por Ana Souza — hoje às 14:32", "Novo membro adicionado — ontem às 09:15", "Plano alterado para Pro — 15/03/2025"].map(event => <small key={event}>{event}</small>)}\r
            </div>
  }]} />
}`,...y.parameters?.docs?.source},description:{story:"Conteúdo do painel como ReactNode livre — demonstra que `content`\r\naceita qualquer elemento React, incluindo Badges, listas e componentes compostos.",...y.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Layout mobile (≤ 490px)",
  globals: {
    viewport: {
      value: "mobile5",
      isRotated: false
    }
  },
  render: () => <Tabs widthFull tabs={[{
    label: "Visão geral",
    content: <Panel title="Visão geral" description="Resumo das informações." />
  }, {
    label: "Detalhes",
    content: <Panel title="Detalhes" description="Informações detalhadas." />
  }, {
    label: "Histórico",
    content: <Panel title="Histórico" description="Registro de alterações." />
  }]} />
}`,...E.parameters?.docs?.source},description:{story:`Layout mobile (≤ 490px) — padding das abas é reduzido automaticamente\r
via media query para acomodar labels em viewports estreitos.`,...E.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Edge case — labels longos",
  render: () => <Tabs tabs={[{
    label: "Informações gerais",
    content: <Panel title="Informações gerais" />
  }, {
    label: "Configurações avançadas",
    content: <Panel title="Configurações avançadas" />
  }, {
    label: "Histórico de alterações",
    content: <Panel title="Histórico de alterações" />
  }]} />
}`,...j.parameters?.docs?.source},description:{story:"Labels longos — valida o comportamento de `text-wrap: nowrap` e\r\noverflow horizontal quando os labels excedem o espaço disponível.",...j.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Edge case — aba única",
  render: () => <Tabs tabs={[{
    label: "Visão geral",
    content: <Panel title="Visão geral" description="Apenas uma aba disponível." />
  }]} />
}`,...A.parameters?.docs?.source},description:{story:`Aba única — edge case sem valor de navegação.\r
O indicador ocupa toda a largura do único botão.`,...A.parameters?.docs?.description}}};export{g as Default,j as LongLabels,h as ManyTabs,E as MobileLayout,y as RichContent,A as SingleTab,f as TwoTabs,v as WidthComparison,x as WidthFull,H as __namedExportsOrder,L as default};
