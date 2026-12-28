import{r as p,j as e,k as z}from"./iframe-BeaHqg6y.js";import{B as L}from"./ButtonIcon-DrbLLoR4.js";import{I as V}from"./Icon-k11gzZGK.js";import{B as u}from"./Button-DWMUftsZ.js";import{u as M}from"./useIsClient-DW8-oA7T.js";import"./preload-helper-PPVm8Dsz.js";import"./Skeleton-DG6AEbv1.js";import"./Loading-DaPSUwzf.js";function q(i,a,r,n){return["zz-notification",i,a,"open",r&&"dismissible",n&&"exiting"].filter(Boolean).join(" ")}const _=5e3,A=({icon:i,title:a,description:r,variant:n,type:m,isOpen:s=!1,isExiting:t=!1,dismissible:c=!1,withAction:d=!1,disableButton:o=!1,buttonLabel:l,onClickButton:D,onClose:C,closeLabel:B="Fechar notificação"})=>{const[F,j]=p.useState(!1),N=p.useRef(C);N.current=C;const k=m==="float"&&s&&!t&&!c;if(p.useEffect(()=>{if(!k)return;j(!1);const O=setTimeout(()=>{j(!0),N.current?.()},_);return()=>clearTimeout(O)},[k]),m==="inline"&&!s)return null;if(m==="float"&&(F||!s&&!t))return e.jsx("div",{"aria-hidden":!0,className:"zz-notification float notification-hidden"});const U=d||!!r;return e.jsxs("div",{className:q(n,m,c,t),role:n==="warning"||n==="danger"?"alert":"status",children:[e.jsxs("div",{className:`notification-title ${n}`,children:[e.jsx(V,{icon:i,size:"md"}),e.jsx("div",{className:"title",children:a}),c&&e.jsx(L,{variant:"on-color",size:"sm",icon:"close",appearance:"plain",onClick:C,type:"button","aria-label":B})]}),U&&e.jsxs("div",{className:"notification-content",children:[r&&e.jsx("div",{className:"description",children:r}),d&&e.jsx("div",{className:"notification-with-action",children:e.jsx(u,{size:"md",type:"button",variant:n==="info"?"secondary":n,disabled:o,onClick:D,children:l})})]})]})},P=400;function w({notifications:i}){const a=M(),[r,n]=p.useState([]),m=p.useRef(i);m.current=i,p.useEffect(()=>{n(t=>{const c=new Set(t.map(l=>l.id)),d=new Set(i.map(l=>l.id)),o=t.filter(l=>d.has(l.id)||l.isExiting);for(const l of i)c.has(l.id)||o.push({id:l.id,isVisible:!1,isExiting:!1});return o})},[i]),p.useEffect(()=>{const t=r.filter(d=>!d.isVisible&&!d.isExiting);if(t.length===0)return;const c=setTimeout(()=>{n(d=>d.map(o=>t.some(l=>l.id===o.id)?{...o,isVisible:!0}:o))},16);return()=>clearTimeout(c)},[r]);const s=p.useCallback(t=>{n(c=>c.map(d=>d.id===t?{...d,isExiting:!0,isVisible:!1}:d)),setTimeout(()=>{n(c=>c.filter(d=>d.id!==t)),m.current.find(c=>c.id===t)?.onClose?.()},P)},[]);return a?z.createPortal(e.jsx("div",{className:"zz-notification-container",children:r.map(({id:t,isVisible:c,isExiting:d})=>{const o=m.current.find(l=>l.id===t);return o?e.jsx(A,{type:"float",isOpen:c,isExiting:d,variant:o.variant,title:o.title,description:o.description,icon:o.icon,dismissible:o.dismissible,withAction:o.withAction,buttonLabel:o.buttonLabel,disableButton:o.disableButton,onClickButton:o.onClickButton,closeLabel:o.closeLabel,onClose:()=>s(t)},t):null})}),document.body):null}const Y={title:"Components/Notification",component:A,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
O **Notification** exibe uma mensagem contextual com ícone, título, descrição opcional,
ação opcional e botão de fechar.

Suporta dois modos de exibição:

| type       | comportamento                                                                     |
|------------|-----------------------------------------------------------------------------------|
| \`"inline"\` | Renderiza no fluxo do documento — sem container necessário                        |
| \`"float"\`  | Toast sobreposto — **sempre use dentro de \`<NotificationContainer>\`**            |

### Float — sempre use NotificationContainer
O \`NotificationContainer\` é um portal fixo que gerencia empilhamento,
animações de entrada/saída e reordenação suave quando um toast é dispensado.

\`\`\`tsx
const [toasts, setToasts] = useState<NotificationEntry[]>([]);

const adicionar = () =>
  setToasts((prev) => [...prev, { id: crypto.randomUUID(), variant: "success", ... }]);

const remover = (id: string) =>
  setToasts((prev) => prev.filter((t) => t.id !== id));

<Button onClick={adicionar}>Notificar</Button>

<NotificationContainer
  notifications={toasts.map((t) => ({ ...t, onClose: () => remover(t.id) }))}
/>
\`\`\`

### Variantes
| variant      | ícone sugerido    | uso                                       |
|--------------|-------------------|-------------------------------------------|
| \`primary\`   | \`info\`           | Informações neutras, atualizações         |
| \`secondary\` | \`campaign\`       | Avisos de sistema, manutenção             |
| \`success\`   | \`check_circle\`   | Operação concluída com êxito              |
| \`warning\`   | \`warning\`        | Erros, expiração de sessão, atenção       |

### Dismissible vs auto-dismiss
- **\`dismissible: true\`** — exibe botão X; o toast permanece até ser fechado manualmente
- **\`dismissible: false\`** — sem botão X; o toast desaparece automaticamente após ~5s
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=942-8970"}},argTypes:{title:{control:"text",description:"Texto do título exibido no cabeçalho colorido.",table:{type:{summary:"string"}}},description:{control:"text",description:"Texto descritivo exibido abaixo do cabeçalho. Opcional.",table:{type:{summary:"string"}}},icon:{control:"text",description:"Nome do ícone Material Symbol exibido no cabeçalho.",table:{type:{summary:"string"}}},variant:{control:"select",options:["primary","secondary","warning","danger","info","success"],description:"Intenção semântica de cor do cabeçalho.",table:{type:{summary:'"primary" | "secondary" | "warning" | "success" | "danger" | "info"'}}},type:{control:"radio",options:["float","inline"],description:"`inline` = fluxo do documento. `float` = toast sobreposto (requer `NotificationContainer`).",table:{type:{summary:'"float" | "inline"'}}},isOpen:{control:"boolean",description:"Controla a visibilidade da notificação.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},dismissible:{control:"boolean",description:"Exibe o botão de fechar. Quando `false`, o float desaparece automaticamente após ~5s.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},withAction:{control:"boolean",description:"Exibe um botão de ação dentro do corpo da notificação.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},buttonLabel:{control:"text",description:"Label do botão de ação. Requer `withAction: true`.",table:{type:{summary:"string"}}},disableButton:{control:"boolean",description:"Desativa o botão de ação.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},onClose:{action:"onClose",description:"Callback disparado ao clicar no botão de fechar.",table:{type:{summary:"() => void"}}},onClickButton:{action:"onClickButton",description:"Callback disparado ao clicar no botão de ação.",table:{type:{summary:"() => void"}}}},decorators:[i=>e.jsx("div",{style:{maxWidth:"400px"},children:e.jsx(i,{})})]},f={name:"Inline — success",args:{isOpen:!0,type:"inline",variant:"success",icon:"check_circle",title:"Alterações salvas",description:"Seu perfil foi atualizado com sucesso.",dismissible:!0}},x={name:"Inline — warning",args:{isOpen:!0,type:"inline",variant:"warning",icon:"warning",title:"Sessão expirando",description:"Você será desconectado em 5 minutos.",withAction:!0,buttonLabel:"Manter sessão",dismissible:!0}},v={name:"Inline — danger",args:{isOpen:!0,type:"inline",variant:"danger",icon:"error",title:"Pagamento recusado",description:"Confira os dados do cartão e tente de novo.",withAction:!0,buttonLabel:"Tentar de novo",dismissible:!0}},y={name:"Inline — info",args:{isOpen:!0,type:"inline",variant:"info",icon:"info",title:"Manutenção programada",description:"O sistema fica fora do ar no domingo, das 2h às 4h.",withAction:!0,buttonLabel:"Ver detalhes",dismissible:!0}},b={name:"Inline — primary",args:{isOpen:!0,type:"inline",variant:"primary",icon:"info",title:"Atualização disponível",description:"Uma nova versão está pronta para instalação.",dismissible:!0}},g={name:"Inline — secondary",args:{isOpen:!0,type:"inline",variant:"secondary",icon:"campaign",title:"Manutenção programada",description:"Sistema indisponível domingo das 02:00 às 04:00 UTC.",dismissible:!0}},R=[{variant:"primary",icon:"info",title:"Informação",description:"Texto de suporte informativo."},{variant:"secondary",icon:"campaign",title:"Aviso de sistema",description:"Texto de suporte secundário."},{variant:"warning",icon:"warning",title:"Atenção necessária",description:"Texto de suporte de alerta."},{variant:"success",icon:"check_circle",title:"Operação concluída",description:"Texto de suporte de sucesso."},{variant:"danger",icon:"error",title:"Falha na operação",description:"Texto de suporte de erro."},{variant:"info",icon:"info",title:"Novidade disponível",description:"Texto de suporte informativo."}],W=({variant:i,icon:a,title:r,description:n})=>e.jsx(A,{isOpen:!0,type:"inline",variant:i,icon:a,title:r,description:n,dismissible:!0}),E={name:"Inline — todas as variantes",render:()=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:R.map(i=>e.jsx(W,{...i},i.variant))})},S=[{variant:"success",icon:"check_circle",title:"Arquivo enviado",description:"relatorio_q3.pdf foi salvo.",dismissible:!0},{variant:"warning",icon:"warning",title:"Erro de validação",description:"Revise os campos destacados.",dismissible:!0},{variant:"primary",icon:"info",title:"Atualização disponível",description:"Nova versão pronta para instalar.",dismissible:!0},{variant:"secondary",icon:"campaign",title:"Manutenção hoje",description:"Sistema indisponível 02:00–04:00 UTC.",dismissible:!0},{variant:"success",icon:"cloud_done",title:"Sincronização completa",description:"Todas as alterações foram salvas.",dismissible:!0},{variant:"warning",icon:"schedule",title:"Prazo se aproximando",description:"Tarefa vence em 30 minutos.",dismissible:!0},{variant:"primary",icon:"person_add",title:"Novo membro",description:"Ana entrou no seu workspace.",dismissible:!0},{variant:"success",icon:"payment",title:"Pagamento recebido",description:"Fatura #1042 foi paga.",dismissible:!0}],h={name:"Float — toast único (dismissível)",render:()=>{const[i,a]=p.useState([]),r=n=>a(m=>m.filter(s=>s.id!==n));return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{width:"fit-content"},children:e.jsx(u,{variant:"primary",onClick:()=>a(n=>[...n,{...S[0],id:crypto.randomUUID()}]),children:"Exibir toast"})}),e.jsx(w,{notifications:i.map(n=>({...n,onClose:()=>r(n.id)}))})]})}},T={name:"Float — auto-dismiss (5s)",render:()=>{const[i,a]=p.useState([]),r=n=>a(m=>m.filter(s=>s.id!==n));return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{width:"fit-content"},children:e.jsx(u,{variant:"primary",onClick:()=>a(n=>[...n,{id:crypto.randomUUID(),variant:"primary",icon:"sync",title:"Sincronizando dados",description:"Este toast desaparece automaticamente.",dismissible:!1}]),children:"Disparar auto-dismiss"})}),e.jsx(w,{notifications:i.map(n=>({...n,onClose:()=>r(n.id)}))})]})}},I={name:"Float — stack com reordenação",render:()=>{const[i,a]=p.useState([]),r=s=>a(t=>t.filter(c=>c.id!==s)),n=()=>{const s=S[Math.floor(Math.random()*S.length)];a(t=>[...t,{...s,id:crypto.randomUUID()}])},m=()=>a(S.map(s=>({...s,id:crypto.randomUUID()})));return e.jsxs(e.Fragment,{children:[e.jsxs("div",{style:{display:"flex",gap:"var(--s-spacing-xx-small)",flexWrap:"wrap"},children:[e.jsx("div",{style:{width:"fit-content"},children:e.jsx(u,{variant:"primary",onClick:n,children:"Adicionar aleatório"})}),e.jsx("div",{style:{width:"fit-content"},children:e.jsx(u,{variant:"secondary",onClick:m,children:"Adicionar todos (8)"})}),e.jsx("div",{style:{width:"fit-content"},children:e.jsx(u,{variant:"secondary",onClick:()=>a([]),children:"Limpar todos"})})]}),e.jsx("small",{style:{display:"block",paddingTop:"var(--s-spacing-nano)"},children:"Adicione todos e dispense o 5º — os demais colapsam suavemente."}),e.jsx(w,{notifications:i.map(s=>({...s,onClose:()=>r(s.id)}))})]})}},ee=["InlineSuccess","InlineWarning","InlineDanger","InlineInfo","InlinePrimary","InlineSecondary","AllInlineVariants","FloatSingle","FloatAutoDismiss","FloatStacked"];f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Inline — success",
  args: {
    isOpen: true,
    type: "inline",
    variant: "success",
    icon: "check_circle",
    title: "Alterações salvas",
    description: "Seu perfil foi atualizado com sucesso.",
    dismissible: true
  }
}`,...f.parameters?.docs?.source},description:{story:"Notificação inline de sucesso — operação concluída com êxito.",...f.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Inline — warning",
  args: {
    isOpen: true,
    type: "inline",
    variant: "warning",
    icon: "warning",
    title: "Sessão expirando",
    description: "Você será desconectado em 5 minutos.",
    withAction: true,
    buttonLabel: "Manter sessão",
    dismissible: true
  }
}`,...x.parameters?.docs?.source},description:{story:`Notificação inline de atenção — com botão de ação.\r
Use para alertas que requerem resposta do usuário, como sessão expirando.`,...x.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Inline — danger",
  args: {
    isOpen: true,
    type: "inline",
    variant: "danger",
    icon: "error",
    title: "Pagamento recusado",
    description: "Confira os dados do cartão e tente de novo.",
    withAction: true,
    buttonLabel: "Tentar de novo",
    dismissible: true
  }
}`,...v.parameters?.docs?.source},description:{story:`Notificação inline de erro — anunciada na hora por leitores de tela.\r
Diga o que falhou e o que fazer.`,...v.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Inline — info",
  args: {
    isOpen: true,
    type: "inline",
    variant: "info",
    icon: "info",
    title: "Manutenção programada",
    description: "O sistema fica fora do ar no domingo, das 2h às 4h.",
    withAction: true,
    buttonLabel: "Ver detalhes",
    dismissible: true
  }
}`,...y.parameters?.docs?.source},description:{story:"Notificação inline informativa — não exige resposta.",...y.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Inline — primary",
  args: {
    isOpen: true,
    type: "inline",
    variant: "primary",
    icon: "info",
    title: "Atualização disponível",
    description: "Uma nova versão está pronta para instalação.",
    dismissible: true
  }
}`,...b.parameters?.docs?.source},description:{story:"Notificação inline primária — informações neutras ou atualizações disponíveis.",...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Inline — secondary",
  args: {
    isOpen: true,
    type: "inline",
    variant: "secondary",
    icon: "campaign",
    title: "Manutenção programada",
    description: "Sistema indisponível domingo das 02:00 às 04:00 UTC.",
    dismissible: true
  }
}`,...g.parameters?.docs?.source},description:{story:"Notificação inline secundária — avisos de sistema como manutenção programada.",...g.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Inline — todas as variantes",
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "var(--s-spacing-x-small)"
  }}>\r
      {inlineVariants.map(v => <InlineVariantItem key={v.variant} {...v} />)}\r
    </div>
}`,...E.parameters?.docs?.source},description:{story:"Todas as variantes inline empilhadas para validação visual rápida de tokens e tema.",...E.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Float — toast único (dismissível)",
  render: () => {
    const [toasts, setToasts] = useState<NotificationEntry[]>([]);
    const remover = (id: string) => setToasts(p => p.filter(t => t.id !== id));
    return <>\r
        <div style={{
        width: "fit-content"
      }}>\r
          <Button variant="primary" onClick={() => setToasts(p => [...p, {
          ...TEMPLATES[0],
          id: crypto.randomUUID()
        }])}>\r
            Exibir toast\r
          </Button>\r
        </div>\r
        <NotificationContainer notifications={toasts.map(t => ({
        ...t,
        onClose: () => remover(t.id)
      }))} />\r
      </>;
  }
}`,...h.parameters?.docs?.source},description:{story:`Toast único dispensável — entra com animação de mola e permanece até ser fechado.\r
Use o botão para disparar o toast.`,...h.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Float — auto-dismiss (5s)",
  render: () => {
    const [toasts, setToasts] = useState<NotificationEntry[]>([]);
    const remover = (id: string) => setToasts(p => p.filter(t => t.id !== id));
    return <>\r
        <div style={{
        width: "fit-content"
      }}>\r
          <Button variant="primary" onClick={() => setToasts(p => [...p, {
          id: crypto.randomUUID(),
          variant: "primary",
          icon: "sync",
          title: "Sincronizando dados",
          description: "Este toast desaparece automaticamente.",
          dismissible: false
        }])}>\r
            Disparar auto-dismiss\r
          </Button>\r
        </div>\r
        <NotificationContainer notifications={toasts.map(t => ({
        ...t,
        onClose: () => remover(t.id)
      }))} />\r
      </>;
  }
}`,...T.parameters?.docs?.source},description:{story:"Auto-dismiss — `dismissible: false`.\r\nO toast aparece sem botão de fechar e desaparece automaticamente após ~5s.",...T.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Float — stack com reordenação",
  render: () => {
    const [toasts, setToasts] = useState<NotificationEntry[]>([]);
    const remover = (id: string) => setToasts(p => p.filter(t => t.id !== id));
    const adicionarAleatorio = () => {
      const t = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)];
      setToasts(p => [...p, {
        ...t,
        id: crypto.randomUUID()
      }]);
    };
    const adicionarTodos = () => setToasts(TEMPLATES.map(t => ({
      ...t,
      id: crypto.randomUUID()
    })));
    return <>\r
        <div style={{
        display: "flex",
        gap: "var(--s-spacing-xx-small)",
        flexWrap: "wrap"
      }}>\r
          <div style={{
          width: "fit-content"
        }}>\r
            <Button variant="primary" onClick={adicionarAleatorio}>\r
              Adicionar aleatório\r
            </Button>\r
          </div>\r
          <div style={{
          width: "fit-content"
        }}>\r
            <Button variant="secondary" onClick={adicionarTodos}>\r
              Adicionar todos (8)\r
            </Button>\r
          </div>\r
          <div style={{
          width: "fit-content"
        }}>\r
            <Button variant="secondary" onClick={() => setToasts([])}>\r
              Limpar todos\r
            </Button>\r
          </div>\r
        </div>\r
        <small style={{
        display: "block",
        paddingTop: "var(--s-spacing-nano)"
      }}>\r
          Adicione todos e dispense o 5º — os demais colapsam suavemente.\r
        </small>\r
        <NotificationContainer notifications={toasts.map(t => ({
        ...t,
        onClose: () => remover(t.id)
      }))} />\r
      </>;
  }
}`,...I.parameters?.docs?.source},description:{story:"Stack de toasts com reordenação suave.\r\nAdicione múltiplos toasts e dispense qualquer um — os restantes colapsam\r\nsuavemente para preencher o espaço liberado via animação `max-height` + `transform`.",...I.parameters?.docs?.description}}};export{E as AllInlineVariants,T as FloatAutoDismiss,h as FloatSingle,I as FloatStacked,v as InlineDanger,y as InlineInfo,b as InlinePrimary,g as InlineSecondary,f as InlineSuccess,x as InlineWarning,ee as __namedExportsOrder,Y as default};
