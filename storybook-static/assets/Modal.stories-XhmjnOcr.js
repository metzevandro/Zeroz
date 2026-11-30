import{j as e,r as C,e as k}from"./iframe-CAssQX6-.js";/* empty css               */import{u as B}from"./useFocusTrap-DPYMZinA.js";import{B as w}from"./ButtonIcon-CaUekCJ8.js";import{B as r}from"./Button-D7sc9Hua.js";import{I as N}from"./Input-CCecfhVF.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-T2mZzykL.js";import"./Skeleton-CJ_5SNmF.js";import"./Loading-X96qE125.js";function S({title:o,description:a,dismissible:t,onClose:s,titleId:d,descriptionId:l,closeLabel:c}){return e.jsxs("div",{className:"modal-header",children:[e.jsxs("div",{className:"modal-title",children:[e.jsx("div",{id:d,children:o}),t&&e.jsx(w,{variant:"primary",size:"md",icon:"close",appearance:"plain",onClick:s,type:"button","aria-label":c})]}),e.jsx("div",{id:l,className:"modal-description",children:a})]})}function M(o,a){return a?`${o} visible`:o}const D=({title:o,description:a,content:t,footer:s,hideModal:d,isOpen:l,dismissible:c=!1,closeLabel:F="Fechar"})=>{const g=C.useId(),y=`${g}-title`,j=`${g}-description`,z=B({active:l,onEscape:c?d:void 0}),A=e.jsxs(e.Fragment,{children:[e.jsxs("div",{ref:z,className:M("modal-root",l),role:"dialog","aria-modal":"true","aria-labelledby":y,"aria-describedby":j,tabIndex:-1,children:[e.jsx(S,{title:o,description:a,dismissible:c,onClose:d,titleId:y,descriptionId:j,closeLabel:F}),t,s]}),e.jsx("div",{className:M("modal-ghost",l),"aria-hidden":"true",onClick:c?d:void 0})]});return k.createPortal(A,document.body)},b=({children:o})=>e.jsx("div",{className:"modal-content",children:o}),i=({children:o})=>e.jsx("div",{className:"modal-footer",children:o}),K={title:"Components/Modal",component:D,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:`
O **Modal** é um diálogo de overlay com header, corpo e rodapé opcionais.

Use os subcomponentes slot para garantir layout interno consistente:

| Subcomponente   | Descrição                                               |
|-----------------|---------------------------------------------------------|
| \`ContentModal\` | Envolve o conteúdo do corpo com padding padrão          |
| \`FooterModal\`  | Envolve os botões de ação no rodapé                     |

Quando \`dismissible\` é \`true\`, um botão de fechar aparece no header
e clicar no overlay também dispara \`hideModal\`.

> O Modal é **stateless** — o controle de visibilidade é sempre externo
> via \`isOpen\` + \`hideModal\`.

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
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10081"}},argTypes:{title:{control:"text",description:"Título exibido no header do modal.",table:{type:{summary:"string"}}},description:{control:"text",description:"Texto de suporte exibido abaixo do título.",table:{type:{summary:"string"}}},dismissible:{control:"boolean",description:"Exibe o botão de fechar e permite clicar no overlay para fechar o modal.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},isOpen:{control:"boolean",description:"Controla a visibilidade do modal.",table:{type:{summary:"boolean"}}},hideModal:{action:"hideModal",description:"Callback disparado quando o modal deve fechar.",table:{type:{summary:"() => void"}}},content:{control:!1,description:"Corpo do modal — use `<ContentModal>` para padding consistente.",table:{type:{summary:"React.ReactNode"}}},footer:{control:!1,description:"Rodapé do modal — use `<FooterModal>` para layout consistente.",table:{type:{summary:"React.ReactNode"}}}},decorators:[o=>e.jsx("div",{style:{minHeight:"160px",display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx(o,{})})]},n=({label:o="Abrir modal",...a})=>{const[t,s]=C.useState(!1);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{width:"fit-content"},children:e.jsx(r,{variant:"primary",size:"md",onClick:()=>s(!0),children:o})}),e.jsx(D,{...a,isOpen:t,hideModal:()=>s(!1)})]})},m={name:"Default",render:()=>e.jsx(n,{title:"Confirmar exclusão",description:"Esta ação é permanente e não pode ser desfeita.",dismissible:!0,content:e.jsx(b,{children:e.jsxs("p",{children:["Tem certeza que deseja excluir o ",e.jsx("strong",{children:"Projeto Alpha"}),"?"]})}),footer:e.jsx(i,{children:e.jsxs("div",{style:{display:"flex",width:"fit-content",gap:"var(--s-spacing-xx-small)"},children:[e.jsx(r,{variant:"warning",size:"md",children:"Excluir"}),e.jsx(r,{variant:"secondary",size:"md",children:"Cancelar"})]})})})},p={name:"Dismissible — pode fechar",render:()=>e.jsx(n,{label:"Abrir (dispensável)",title:"Atalhos de teclado",description:"Use estes atalhos para navegar mais rápido.",dismissible:!0,content:e.jsx(b,{children:e.jsxs("ul",{style:{paddingLeft:"var(--s-spacing-medium)",display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"⌘ K"})," — Abrir paleta de comandos"]})}),e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"⌘ /"})," — Alternar sidebar"]})}),e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"Esc"})," — Fechar modal"]})})]})})})},x={name:"Dismissible — não pode fechar",render:()=>e.jsx(n,{label:"Abrir (não dispensável)",title:"Sessão expirada",description:"Sua sessão expirou. Faça login novamente para continuar.",footer:e.jsx(i,{children:e.jsx("div",{style:{width:"fit-content"},children:e.jsx(r,{variant:"primary",size:"md",children:"Fazer login"})})})})},u={name:"Composição — somente header",render:()=>e.jsx(n,{title:"Manutenção programada",description:"O sistema estará indisponível no domingo das 02:00 às 04:00 UTC.",dismissible:!0,footer:e.jsx(i,{children:e.jsx("div",{style:{width:"fit-content"},children:e.jsx(r,{variant:"primary",size:"md",children:"Entendido"})})})})},h={name:"Composição — sem rodapé",render:()=>e.jsx(n,{title:"Atalhos de teclado",description:"Use estes atalhos para navegar mais rápido.",dismissible:!0,content:e.jsx(b,{children:e.jsxs("ul",{style:{paddingLeft:"var(--s-spacing-medium)",display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"⌘ K"})," — Abrir paleta de comandos"]})}),e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"⌘ /"})," — Alternar sidebar"]})}),e.jsx("li",{children:e.jsxs("small",{children:[e.jsx("kbd",{children:"Esc"})," — Fechar modal"]})})]})})})},v={name:"Composição — ação única",render:()=>e.jsx(n,{title:"Importação concluída",description:"428 registros foram importados com sucesso.",dismissible:!0,footer:e.jsx(i,{children:e.jsx("div",{style:{width:"fit-content"},children:e.jsx(r,{variant:"primary",size:"md",children:"Entendido"})})})})},E={name:"Contexto real — confirmação de exclusão",render:()=>e.jsx(n,{label:"Excluir registro",title:"Excluir registro",description:"Esta ação não pode ser desfeita. O registro será removido permanentemente.",content:e.jsx(b,{children:e.jsxs("p",{children:["Tem certeza que deseja excluir ",e.jsx("strong",{children:"Jane Doe"}),"? Todos os dados associados também serão removidos."]})}),footer:e.jsx(i,{children:e.jsxs("div",{style:{display:"flex",width:"fit-content",gap:"var(--s-spacing-xx-small)"},children:[e.jsx(r,{variant:"warning",size:"md",children:"Excluir permanentemente"}),e.jsx(r,{variant:"secondary",size:"md",children:"Cancelar"})]})})})},f={name:"Contexto real — formulário inline",render:()=>e.jsx(n,{label:"Novo usuário",title:"Novo usuário",description:"Preencha as informações para adicionar um novo membro.",dismissible:!0,content:e.jsx(b,{children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[{label:"Nome completo",placeholder:"Ex: Jane Doe"},{label:"E-mail",placeholder:"Ex: jane@exemplo.com"},{label:"Cargo",placeholder:"Ex: Product Designer"}].map(({label:o,placeholder:a})=>e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:e.jsx(N,{label:o,placeholder:a})},o))})}),footer:e.jsx(i,{children:e.jsxs("div",{style:{display:"flex",width:"fit-content",gap:"var(--s-spacing-xx-small)"},children:[e.jsx(r,{variant:"primary",size:"md",children:"Criar usuário"}),e.jsx(r,{variant:"secondary",size:"md",children:"Cancelar"})]})})})},Q=["Default","Dismissible","NonDismissible","HeaderOnly","NoFooter","SingleAction","DeleteConfirmation","FormModal"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
            <Button variant="warning" size="md">\r
              Excluir\r
            </Button>\r
            <Button variant="secondary" size="md">\r
              Cancelar\r
            </Button>\r
          </div>\r
        </FooterModal>} />
}`,...m.parameters?.docs?.source},description:{story:`Modal dispensável com conteúdo e ações no rodapé.\r
Clique no botão para abrir — feche pelo X, pelo overlay ou por "Cancelar".`,...m.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source},description:{story:"Modal dispensável — `dismissible: true`.\r\nO botão X é visível e clicar no overlay fecha o modal.\r\nUse para modais informativos onde fechar é sempre permitido.",...p.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source},description:{story:"Modal não-dispensável — `dismissible: false` (padrão).\r\nO botão X está oculto e clicar no overlay não fecha o modal.\r\nUse para confirmações obrigatórias que exigem uma ação explícita.",...x.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source},description:{story:`Modal somente com header — título e descrição, sem corpo nem rodapé.\r
Adequado para avisos breves que não requerem ação específica.`,...u.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source},description:{story:`Modal sem rodapé — apenas header e corpo.\r
Use para conteúdo informativo onde nenhuma ação é necessária.`,...h.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source},description:{story:`Modal com ação única no rodapé.\r
Use quando há apenas uma resposta possível (ex: "Entendido", "Ok").`,...v.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
            <Button variant="warning" size="md">\r
              Excluir permanentemente\r
            </Button>\r
            <Button variant="secondary" size="md">\r
              Cancelar\r
            </Button>\r
          </div>\r
        </FooterModal>} />
}`,...E.parameters?.docs?.source},description:{story:"Modal de confirmação de exclusão — padrão mais comum para ações destrutivas.\r\n`dismissible: false` força uma escolha explícita: cancelar ou confirmar.",...E.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source},description:{story:"Modal de formulário inline — coleta dados sem sair do contexto atual.\r\n`dismissible: true` permite fechar sem salvar.",...f.parameters?.docs?.description}}};export{m as Default,E as DeleteConfirmation,p as Dismissible,f as FormModal,u as HeaderOnly,h as NoFooter,x as NonDismissible,v as SingleAction,Q as __namedExportsOrder,K as default};
