import{j as e,r as C,e as S}from"./iframe-CJspgs7G.js";import{u as O}from"./useFocusTrap-DY5bey63.js";import{u as I}from"./useIsClient-IKbaC6-W.js";import{B as q}from"./ButtonIcon-D-CtvU6o.js";import{B as n}from"./Button-RscTDiPt.js";import{I as T}from"./Input-CNgqRO4N.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-BFb1Kemo.js";import"./Skeleton-BYHGc--h.js";import"./Loading-BOhOTjg4.js";function U({title:r,description:o,dismissible:d,onClose:s,titleId:c,descriptionId:i,closeLabel:a}){return e.jsxs("div",{className:"modal-header",children:[e.jsxs("div",{className:"modal-title",children:[e.jsx("div",{id:c,children:r}),d&&e.jsx(q,{variant:"primary",size:"md",icon:"close",appearance:"plain",onClick:s,type:"button","aria-label":a})]}),e.jsx("div",{id:i,className:"modal-description",children:o})]})}const R=48;function P(r,o){const[d,s]=C.useState(!1);return C.useEffect(()=>{const c=r.current;if(!o||!c)return;const i=()=>{const t=Array.from(c.children).reduce((p,x)=>p+x.scrollHeight,0);s(t>window.innerHeight-R)};i(),window.addEventListener("resize",i);let a;return typeof ResizeObserver<"u"&&(a=new ResizeObserver(i),Array.from(c.children).forEach(t=>{a?.observe(t),Array.from(t.children).forEach(p=>a?.observe(p))})),()=>{window.removeEventListener("resize",i),a?.disconnect()}},[o,r]),d}function k(r,o){return o?`${r} visible`:r}const w=({title:r,description:o,content:d,footer:s,onClose:c,hideModal:i,isOpen:a,dismissible:t=!1,closeLabel:p="Fechar"})=>{const x=c??i??(()=>{}),D=C.useId(),F=`${D}-title`,z=`${D}-description`,M=I(),A=O({active:a&&M,onEscape:t?x:void 0}),B=P(A,a&&M);if(!M)return null;const N=e.jsxs(e.Fragment,{children:[e.jsxs("div",{ref:A,className:`${k("zz-modal-root",a)}${B?" is-scrollable":""}`,role:"dialog","aria-modal":"true","aria-labelledby":F,"aria-describedby":z,tabIndex:-1,children:[e.jsx(U,{title:r,description:o,dismissible:t,onClose:x,titleId:F,descriptionId:z,closeLabel:p}),d,s]}),e.jsx("div",{className:k("zz-modal-ghost",a),"aria-hidden":"true",onClick:t?x:void 0})]});return S.createPortal(N,document.body)},j=({children:r})=>e.jsx("div",{className:"modal-content",children:r}),m=({children:r})=>e.jsx("div",{className:"modal-footer",children:r}),Z={title:"Components/Modal",component:w,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:`
O **Modal** é um diálogo de overlay com header, corpo e rodapé opcionais.

Use os subcomponentes slot para garantir layout interno consistente:

| Subcomponente   | Descrição                                               |
|-----------------|---------------------------------------------------------|
| \`ContentModal\` | Envolve o conteúdo do corpo com padding padrão          |
| \`FooterModal\`  | Envolve os botões de ação no rodapé                     |

Quando \`dismissible\` é \`true\`, um botão de fechar aparece no header
e clicar no overlay também dispara \`onClose\`.

> O Modal é **stateless** — o controle de visibilidade é sempre externo
> via \`isOpen\` + \`onClose\`.

### Quando usar
- Confirmar ações destrutivas (excluir, descartar)
- Coletar input sem sair do contexto atual
- Exibir informações que exigem reconhecimento do usuário

### Quando não usar
- Para ações não destrutivas que podem ser feitas inline — prefira \`Aside\`
- Para notificações passivas — prefira um toast ou alerta inline

### Boas práticas
- Forneça um \`title\` claro e uma \`description\` concisa
- Use \`dismissible\` para modais informativos; omita para confirmações obrigatórias
- Limite o rodapé a 2 ações — ação primária à esquerda, cancelar à direita
- Nunca aninhe modais
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10081"}},argTypes:{title:{control:"text",description:"Título exibido no header do modal.",table:{type:{summary:"string"}}},description:{control:"text",description:"Texto de suporte exibido abaixo do título.",table:{type:{summary:"string"}}},dismissible:{control:"boolean",description:"Exibe o botão de fechar e permite clicar no overlay para fechar o modal.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},isOpen:{control:"boolean",description:"Controla a visibilidade do modal.",table:{type:{summary:"boolean"}}},onClose:{action:"onClose",description:"Callback disparado quando o modal deve fechar.",table:{type:{summary:"() => void"}}},content:{control:!1,description:"Corpo do modal — use `<ContentModal>` para padding consistente.",table:{type:{summary:"React.ReactNode"}}},footer:{control:!1,description:"Rodapé do modal — use `<FooterModal>` para layout consistente.",table:{type:{summary:"React.ReactNode"}}}},decorators:[r=>e.jsx("div",{style:{minHeight:"160px",display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx(r,{})})]},l=({label:r="Abrir modal",...o})=>{const[d,s]=C.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{width:"fit-content"},children:e.jsx(n,{variant:"primary",size:"md",onClick:()=>s(!0),children:r})}),e.jsx(w,{...o,isOpen:d,onClose:()=>s(!1)})]})},u={name:"Default",render:()=>e.jsx(l,{title:"Confirmar exclusão",description:"Esta ação é permanente e não pode ser desfeita.",dismissible:!0,content:e.jsx(j,{children:e.jsxs("p",{children:["Tem certeza que deseja excluir o ",e.jsx("strong",{children:"Projeto Alpha"}),"?"]})}),footer:e.jsx(m,{children:e.jsxs("div",{style:{display:"flex",width:"fit-content",gap:"var(--s-spacing-xx-small)"},children:[e.jsx(n,{variant:"danger",size:"md",children:"Excluir"}),e.jsx(n,{variant:"secondary",size:"md",children:"Cancelar"})]})})})},f={name:"Dismissible — pode fechar",render:()=>e.jsx(l,{label:"Abrir (dispensável)",title:"Atalhos de teclado",description:"Use estes atalhos para navegar mais rápido.",dismissible:!0,content:e.jsx(j,{children:e.jsxs("ul",{style:{paddingLeft:"var(--s-spacing-medium)",display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"⌘ K"})," — Abrir paleta de comandos"]})}),e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"⌘ /"})," — Alternar sidebar"]})}),e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"Esc"})," — Fechar modal"]})})]})})})},h={name:"Dismissible — não pode fechar",render:()=>e.jsx(l,{label:"Abrir (não dispensável)",title:"Sessão expirada",description:"Sua sessão expirou. Faça login novamente para continuar.",footer:e.jsx(m,{children:e.jsx("div",{style:{width:"fit-content"},children:e.jsx(n,{variant:"primary",size:"md",children:"Fazer login"})})})})},v={name:"Composição — somente header",render:()=>e.jsx(l,{title:"Manutenção programada",description:"O sistema estará indisponível no domingo das 02:00 às 04:00 UTC.",dismissible:!0,footer:e.jsx(m,{children:e.jsx("div",{style:{width:"fit-content"},children:e.jsx(n,{variant:"primary",size:"md",children:"Entendido"})})})})},E={name:"Composição — sem rodapé",render:()=>e.jsx(l,{title:"Atalhos de teclado",description:"Use estes atalhos para navegar mais rápido.",dismissible:!0,content:e.jsx(j,{children:e.jsxs("ul",{style:{paddingLeft:"var(--s-spacing-medium)",display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"⌘ K"})," — Abrir paleta de comandos"]})}),e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"⌘ /"})," — Alternar sidebar"]})}),e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"Esc"})," — Fechar modal"]})})]})})})},b={name:"Composição — ação única",render:()=>e.jsx(l,{title:"Importação concluída",description:"428 registros foram importados com sucesso.",dismissible:!0,footer:e.jsx(m,{children:e.jsx("div",{style:{width:"fit-content"},children:e.jsx(n,{variant:"primary",size:"md",children:"Entendido"})})})})},g={name:"Contexto real — confirmação de exclusão",render:()=>e.jsx(l,{label:"Excluir registro",title:"Excluir registro",description:"Esta ação não pode ser desfeita. O registro será removido permanentemente.",content:e.jsx(j,{children:e.jsxs("p",{children:["Tem certeza que deseja excluir ",e.jsx("strong",{children:"Jane Doe"}),"? Todos os dados associados também serão removidos."]})}),footer:e.jsx(m,{children:e.jsxs("div",{style:{display:"flex",width:"fit-content",gap:"var(--s-spacing-xx-small)"},children:[e.jsx(n,{variant:"danger",size:"md",children:"Excluir permanentemente"}),e.jsx(n,{variant:"secondary",size:"md",children:"Cancelar"})]})})})},y={name:"Contexto real — formulário inline",render:()=>e.jsx(l,{label:"Novo usuário",title:"Novo usuário",description:"Preencha as informações para adicionar um novo membro.",dismissible:!0,content:e.jsx(j,{children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[{label:"Nome completo",placeholder:"Ex: Jane Doe"},{label:"E-mail",placeholder:"Ex: jane@exemplo.com"},{label:"Cargo",placeholder:"Ex: Product Designer"}].map(({label:r,placeholder:o})=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:e.jsx(T,{label:r,placeholder:o})},r))})}),footer:e.jsx(m,{children:e.jsxs("div",{style:{display:"flex",width:"fit-content",gap:"var(--s-spacing-xx-small)"},children:[e.jsx(n,{variant:"primary",size:"md",children:"Criar usuário"}),e.jsx(n,{variant:"secondary",size:"md",children:"Cancelar"})]})})})},W=["Default","Dismissible","NonDismissible","HeaderOnly","NoFooter","SingleAction","DeleteConfirmation","FormModal"];u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Default",
  render: () => <ModalDemo title="Confirmar exclusão" description="Esta ação é permanente e não pode ser desfeita." dismissible content={<ContentModal>\r
          <p>\r
            Tem certeza que deseja excluir o <strong>Projeto Alpha</strong>?\r
          </p>\r
        </ContentModal>} footer={<FooterModal>\r
          <div style={{
      display: "flex",
      width: "fit-content",
      gap: "var(--s-spacing-xx-small)"
    }}>\r
            <Button variant="danger" size="md">\r
              Excluir\r
            </Button>\r
            <Button variant="secondary" size="md">\r
              Cancelar\r
            </Button>\r
          </div>\r
        </FooterModal>} />
}`,...u.parameters?.docs?.source},description:{story:`Modal dispensável com conteúdo e ações no rodapé.\r
Clique no botão para abrir — feche pelo X, pelo overlay ou por "Cancelar".`,...u.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Dismissible — pode fechar",
  render: () => <ModalDemo label="Abrir (dispensável)" title="Atalhos de teclado" description="Use estes atalhos para navegar mais rápido." dismissible content={<ContentModal>\r
          <ul style={{
      paddingLeft: "var(--s-spacing-medium)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-nano)"
    }}>\r
            <li>\r
              <small>\r
                <kbd>⌘ K</kbd> — Abrir paleta de comandos\r
              </small>\r
            </li>\r
            <li>\r
              <small>\r
                <kbd>⌘ /</kbd> — Alternar sidebar\r
              </small>\r
            </li>\r
            <li>\r
              <small>\r
                <kbd>Esc</kbd> — Fechar modal\r
              </small>\r
            </li>\r
          </ul>\r
        </ContentModal>} />
}`,...f.parameters?.docs?.source},description:{story:"Modal dispensável — `dismissible: true`.\r\nO botão X é visível e clicar no overlay fecha o modal.\r\nUse para modais informativos onde fechar é sempre permitido.",...f.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Dismissible — não pode fechar",
  render: () => <ModalDemo label="Abrir (não dispensável)" title="Sessão expirada" description="Sua sessão expirou. Faça login novamente para continuar." footer={<FooterModal>\r
          <div style={{
      width: "fit-content"
    }}>\r
            <Button variant="primary" size="md">\r
              Fazer login\r
            </Button>\r
          </div>\r
        </FooterModal>} />
}`,...h.parameters?.docs?.source},description:{story:"Modal não-dispensável — `dismissible: false` (padrão).\r\nO botão X está oculto e clicar no overlay não fecha o modal.\r\nUse para confirmações obrigatórias que exigem uma ação explícita.",...h.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Composição — somente header",
  render: () => <ModalDemo title="Manutenção programada" description="O sistema estará indisponível no domingo das 02:00 às 04:00 UTC." dismissible footer={<FooterModal>\r
          <div style={{
      width: "fit-content"
    }}>\r
            <Button variant="primary" size="md">\r
              Entendido\r
            </Button>\r
          </div>\r
        </FooterModal>} />
}`,...v.parameters?.docs?.source},description:{story:`Modal somente com header — título e descrição, sem corpo nem rodapé.\r
Adequado para avisos breves que não requerem ação específica.`,...v.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Composição — sem rodapé",
  render: () => <ModalDemo title="Atalhos de teclado" description="Use estes atalhos para navegar mais rápido." dismissible content={<ContentModal>\r
          <ul style={{
      paddingLeft: "var(--s-spacing-medium)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-nano)"
    }}>\r
            <li>\r
              <small>\r
                <kbd>⌘ K</kbd> — Abrir paleta de comandos\r
              </small>\r
            </li>\r
            <li>\r
              <small>\r
                <kbd>⌘ /</kbd> — Alternar sidebar\r
              </small>\r
            </li>\r
            <li>\r
              <small>\r
                <kbd>Esc</kbd> — Fechar modal\r
              </small>\r
            </li>\r
          </ul>\r
        </ContentModal>} />
}`,...E.parameters?.docs?.source},description:{story:`Modal sem rodapé — apenas header e corpo.\r
Use para conteúdo informativo onde nenhuma ação é necessária.`,...E.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Composição — ação única",
  render: () => <ModalDemo title="Importação concluída" description="428 registros foram importados com sucesso." dismissible footer={<FooterModal>\r
          <div style={{
      width: "fit-content"
    }}>\r
            <Button variant="primary" size="md">\r
              Entendido\r
            </Button>\r
          </div>\r
        </FooterModal>} />
}`,...b.parameters?.docs?.source},description:{story:`Modal com ação única no rodapé.\r
Use quando há apenas uma resposta possível (ex: "Entendido", "Ok").`,...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — confirmação de exclusão",
  render: () => <ModalDemo label="Excluir registro" title="Excluir registro" description="Esta ação não pode ser desfeita. O registro será removido permanentemente." content={<ContentModal>\r
          <p>\r
            Tem certeza que deseja excluir <strong>Jane Doe</strong>? Todos os\r
            dados associados também serão removidos.\r
          </p>\r
        </ContentModal>} footer={<FooterModal>\r
          <div style={{
      display: "flex",
      width: "fit-content",
      gap: "var(--s-spacing-xx-small)"
    }}>\r
            <Button variant="danger" size="md">\r
              Excluir permanentemente\r
            </Button>\r
            <Button variant="secondary" size="md">\r
              Cancelar\r
            </Button>\r
          </div>\r
        </FooterModal>} />
}`,...g.parameters?.docs?.source},description:{story:"Modal de confirmação de exclusão — padrão mais comum para ações destrutivas.\r\n`dismissible: false` força uma escolha explícita: cancelar ou confirmar.",...g.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — formulário inline",
  render: () => <ModalDemo label="Novo usuário" title="Novo usuário" description="Preencha as informações para adicionar um novo membro." dismissible content={<ContentModal>\r
          <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
            {[{
        label: "Nome completo",
        placeholder: "Ex: Jane Doe"
      }, {
        label: "E-mail",
        placeholder: "Ex: jane@exemplo.com"
      }, {
        label: "Cargo",
        placeholder: "Ex: Product Designer"
      }].map(({
        label,
        placeholder
      }) => <div key={label} style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--s-spacing-nano)"
      }}>\r
                <Input label={label} placeholder={placeholder} />\r
              </div>)}\r
          </div>\r
        </ContentModal>} footer={<FooterModal>\r
          <div style={{
      display: "flex",
      width: "fit-content",
      gap: "var(--s-spacing-xx-small)"
    }}>\r
            <Button variant="primary" size="md">\r
              Criar usuário\r
            </Button>\r
            <Button variant="secondary" size="md">\r
              Cancelar\r
            </Button>\r
          </div>\r
        </FooterModal>} />
}`,...y.parameters?.docs?.source},description:{story:"Modal de formulário inline — coleta dados sem sair do contexto atual.\r\n`dismissible: true` permite fechar sem salvar.",...y.parameters?.docs?.description}}};export{u as Default,g as DeleteConfirmation,f as Dismissible,y as FormModal,v as HeaderOnly,E as NoFooter,h as NonDismissible,b as SingleAction,W as __namedExportsOrder,Z as default};
