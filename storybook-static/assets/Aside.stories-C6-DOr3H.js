import{j as e,r as D}from"./iframe-BeaHqg6y.js";import{B as n}from"./Button-DWMUftsZ.js";import{I as o}from"./Input-CVfcVMCt.js";import{u as q}from"./useFocusTrap-Cnx-GCdd.js";import{B as z}from"./ButtonIcon-DrbLLoR4.js";import{D as B}from"./DatePicker-2VF9y3UC.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-k11gzZGK.js";import"./Loading-DaPSUwzf.js";import"./Skeleton-DG6AEbv1.js";const I=({title:a,description:t,onClose:r,closeLabel:l})=>e.jsxs("div",{className:"aside-header",children:[e.jsxs("div",{className:"aside-title",children:[e.jsx("span",{children:a}),e.jsx(z,{appearance:"plain",variant:"primary",icon:"close",size:"md",onClick:r,type:"button","aria-label":l})]}),t&&e.jsx("p",{className:"aside-description",children:t})]});I.displayName="Aside.Header";const S=({isOpen:a,title:t,description:r,onClose:l,toggleAside:p,content:c,footer:C,closeLabel:N="Fechar painel"})=>{const F=l??p??(()=>{}),T=q({active:a,onEscape:F});return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:`zz-aside-overlay ${a?"open":"hidden"}`,onClick:F,"aria-hidden":"true"}),e.jsx("div",{ref:T,className:`zz-aside-root ${a?"open":""}`,role:"dialog","aria-modal":"true","aria-label":t,tabIndex:-1,children:e.jsxs("div",{className:"aside",children:[e.jsx(I,{title:t,description:r,onClose:F,closeLabel:N}),e.jsx("div",{className:"aside-children",children:c}),C&&e.jsx("div",{className:"aside-footer",children:C})]})})]})};S.displayName="Aside";const i=({children:a})=>e.jsx("div",{className:"aside-content",children:a});i.displayName="Aside.Content";const d=({children:a})=>e.jsx(e.Fragment,{children:a});d.displayName="Aside.Footer";const P=(a=!1)=>{const[t,r]=D.useState(a),l=D.useCallback(()=>r(!0),[]),p=D.useCallback(()=>r(!1),[]),c=D.useCallback(()=>r(C=>!C),[]);return{isOpen:t,openAside:l,closeAside:p,toggleAside:c}},G={title:"Components/Aside",component:S,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:'\nO **Aside** é um painel lateral deslizante (overlay) para exibir conteúdo complementar\nà tela atual — detalhes de um registro, formulários de criação, configurações e filtros —\nsem redirecionar o usuário para outra página.\n\n> ⚠️ Não use o Aside para fluxos de decisão destrutiva (ex: confirmação de exclusão).\n> Nesses casos, prefira um **Modal**.\n\n### Sub-componentes\n- `AsideContent` — slot para o corpo rolável; aplica espaçamento padrão do design system\n- `AsideFooter` — slot para as ações do rodapé; máximo recomendado de 2 botões\n\n### Hook\n`useAside(initialState?)` — gerencia o estado aberto/fechado.\nRetorna `isOpen`, `openAside`, `closeAside` e `toggleAside`.\n\n### Responsividade\nEm viewports `≤ 490px` o painel ocupa `96%` da largura da tela.\nEm viewports maiores, ocupa `50%`.\n\n### Acessibilidade\n- O painel usa `role="dialog"` e `aria-modal="true"`\n- O overlay usa `aria-hidden="true"`\n- O `title` é mapeado diretamente para `aria-label` do dialog — sempre forneça um título descritivo\n        '}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10008"}},argTypes:{title:{control:"text",description:"Título exibido no cabeçalho do painel. Também usado como `aria-label` para acessibilidade.",table:{category:"Conteúdo",type:{summary:"string"}}},description:{control:"text",description:"Subtítulo opcional exibido abaixo do título. Quando omitido, a linha de descrição não é renderizada.",table:{category:"Conteúdo",type:{summary:"string"}}},isOpen:{control:"boolean",description:"Controla a visibilidade do painel. Gerencie externamente via `useAside` ou `useState`.",table:{category:"Estado",defaultValue:{summary:"false"},type:{summary:"boolean"}}},onClose:{action:"onClose",description:"Callback chamado quando o usuário fecha o painel (botão de fechar ou clique no overlay).",table:{category:"Eventos",type:{summary:"() => void"}}},content:{control:!1,description:"Conteúdo principal rolável. Use `AsideContent` para aplicar o espaçamento padrão.",table:{category:"Slots",type:{summary:"React.ReactNode"}}},footer:{control:!1,description:"Área de ações do rodapé. Use `AsideFooter` para aplicar o estilo padrão.",table:{category:"Slots",type:{summary:"React.ReactNode"}}}},decorators:[a=>e.jsx("div",{style:{minHeight:"600px"},children:e.jsx(a,{})})]},s=({isOpen:a,onClose:t,title:r,...l})=>{const{isOpen:p,toggleAside:c}=P(!1);return e.jsxs(e.Fragment,{children:[e.jsx("div",{style:{padding:"24px",width:"fit-content"},children:e.jsx(n,{onClick:c,children:"Abrir painel"})}),e.jsx(S,{...l,isOpen:p,onClose:c,title:r??"Título do painel"})]})},m={name:"Default",render:a=>e.jsx(s,{...a}),args:{title:"Título do painel",description:"Uma breve descrição sobre o que este painel exibe."}},u={name:"Sem descrição",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsx("p",{style:{margin:0},children:"Este painel é renderizado sem descrição. O título sozinho fornece contexto suficiente para o usuário."})})}),args:{title:"Configurações de notificação"}},x={name:"Estado vazio (sem slots)",render:a=>e.jsx(s,{...a}),args:{title:"Carregando detalhes",description:"O conteúdo aparecerá aqui assim que os dados forem carregados."}},g={name:"Contextual — detalhes do registro",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[{label:"ID do pedido",value:"#ORD-20481"},{label:"Cliente",value:"Jane Doe"},{label:"Status",value:"Enviado"},{label:"Total",value:"R$ 129,90"},{label:"Forma de pagamento",value:"Visa •••• 4242"},{label:"Endereço de entrega",value:"Rua Principal, 123 – São Paulo, SP"},{label:"Criado em",value:"21 mar. 2025 – 14:32"},{label:"Última atualização",value:"22 mar. 2025 – 09:15"}].map(({label:t,value:r})=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2px"},children:[e.jsx("small",{style:{color:"var(--s-color-content-default)"},children:t}),e.jsx("p",{style:{margin:0},children:r})]},t))})})}),args:{title:"Detalhes do pedido",description:"Informações completas sobre o pedido selecionado."}},E={name:"Contextual — log de atividades (rolável)",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:Array.from({length:30},(t,r)=>e.jsxs("div",{style:{padding:"10px 0",borderBottom:"1px solid var(--s-color-border-default)",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[e.jsxs("p",{style:{margin:0},children:["Registro de atividade #",r+1]}),e.jsxs("p",{style:{color:"var(--s-color-content-default)",fontSize:"13px",margin:0},children:[r%28+1," mar. 2025"]})]},r))}),footer:e.jsxs(d,{children:[e.jsx(n,{variant:"primary",children:"Exportar tudo"}),e.jsx(n,{variant:"secondary",children:"Fechar"})]})}),args:{title:"Log de atividades",description:"Todos os eventos registrados para o item selecionado."}},f={name:"Criação — novo usuário",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(o,{placeholder:"Ex: Jane",label:"Nome",type:"text"}),e.jsx(o,{placeholder:"Ex: Doe",label:"Sobrenome",type:"text"}),e.jsx(o,{placeholder:"Ex: jane@exemplo.com",label:"E-mail",type:"email"}),e.jsx(o,{placeholder:"Ex: Product Designer",label:"Cargo",type:"text"})]})}),footer:e.jsxs(d,{children:[e.jsx(n,{variant:"primary",children:"Criar usuário"}),e.jsx(n,{variant:"secondary",children:"Cancelar"})]})}),args:{title:"Novo usuário",description:"Preencha as informações abaixo para adicionar um novo usuário."}},v={name:"Criação — convidar membro",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(o,{label:"E-mail",type:"email",placeholder:"Ex: jane@exemplo.com"}),e.jsx(o,{label:"Nome completo",type:"text",placeholder:"Ex: Jane Doe"}),e.jsx(o,{label:"Cargo",type:"text",placeholder:"Ex: Product Designer"})]})}),footer:e.jsxs(d,{children:[e.jsx(n,{variant:"primary",children:"Enviar convite"}),e.jsx(n,{variant:"secondary",children:"Cancelar"})]})}),args:{title:"Convidar membro",description:"Envie um convite para um novo membro ingressar no workspace."}},y={name:"Configurações — editar usuário",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(o,{placeholder:"Ex: Jane",label:"Nome",type:"text",defaultValue:"Jane"}),e.jsx(o,{placeholder:"Ex: Doe",label:"Sobrenome",type:"text",defaultValue:"Doe"}),e.jsx(o,{placeholder:"Ex: jane@exemplo.com",label:"E-mail",type:"email",defaultValue:"jane@example.com"}),e.jsx(o,{placeholder:"Ex: Product Designer",label:"Cargo",type:"text",defaultValue:"Product Designer"})]})}),footer:e.jsxs(d,{children:[e.jsx(n,{variant:"primary",children:"Salvar alterações"}),e.jsx(n,{variant:"secondary",children:"Cancelar"})]})}),args:{title:"Editar usuário",description:"Atualize as informações do usuário selecionado."}},h={name:"Configurações — preferências de conta",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"20px"},children:[e.jsxs("div",{children:[e.jsx("p",{style:{margin:"0 0 12px",fontWeight:600,fontSize:"13px",color:"var(--s-color-content-default)"},children:"Informações pessoais"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:[e.jsx(o,{placeholder:"Ex: Jane",label:"Nome de exibição",type:"text",defaultValue:"Jane Doe"}),e.jsx(o,{placeholder:"Ex: jane@exemplo.com",label:"E-mail",type:"email",defaultValue:"jane@example.com"})]})]}),e.jsxs("div",{children:[e.jsx("p",{style:{margin:"0 0 12px",fontWeight:600,fontSize:"13px",color:"var(--s-color-content-default)"},children:"Segurança"}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"12px"},children:[e.jsx(o,{label:"Senha atual",type:"password"}),e.jsx(o,{label:"Nova senha",type:"password"}),e.jsx(o,{label:"Confirmar nova senha",type:"password"})]})]})]})}),footer:e.jsxs(d,{children:[e.jsx(n,{variant:"primary",children:"Salvar alterações"}),e.jsx(n,{variant:"secondary",children:"Descartar"})]})}),args:{title:"Configurações de conta",description:"Gerencie suas informações pessoais e preferências de segurança."}},b={name:"Configurações — painel de filtros",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(o,{label:"Buscar por nome",type:"text"}),e.jsx(o,{label:"Filtrar por status",type:"text"}),e.jsx(B,{label:"Data inicial",value:"12/03/2026",onChange:()=>{}}),e.jsx(B,{label:"Data final",value:"12/03/2026",onChange:()=>{}})]})}),footer:e.jsxs(d,{children:[e.jsx(n,{variant:"primary",children:"Aplicar filtros"}),e.jsx(n,{variant:"secondary",children:"Limpar"})]})}),args:{title:"Filtrar pedidos",description:"Refine os resultados usando os filtros abaixo."}},j={name:"Edge case — título longo",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsx("p",{style:{margin:0},children:"Valida que o cabeçalho lida corretamente com um título longo sem quebrar o layout do painel nem sobrepor o botão de fechar."})})}),args:{title:"Configurações avançadas de preferências de notificação e entrega de mensagens",description:"Valida o comportamento de overflow com um título muito longo."}},A={name:"Edge case — descrição longa",render:a=>e.jsx(s,{...a,content:e.jsx(i,{children:e.jsx("p",{style:{margin:0},children:"Valida que a área de descrição lida com textos longos sem comprimir o restante do cabeçalho nem ocultar elementos interativos."})})}),args:{title:"Configurações",description:"Esta é uma descrição intencionalmente longa para testar como o cabeçalho do painel lida com conteúdo que ultrapassa uma única linha e quebra em múltiplas linhas sem quebrar o layout nem ocultar elementos interativos como o botão de fechar."}},H=["Default","WithoutDescription","EmptyState","RecordDetails","ActivityLog","CreateUser","InviteTeamMember","EditUser","AccountSettings","FilterPanel","LongTitle","LongDescription"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Default",
  render: args => <AsideWithTrigger {...args} />,
  args: {
    title: "Título do painel",
    description: "Uma breve descrição sobre o que este painel exibe."
  }
}`,...m.parameters?.docs?.source},description:{story:`Estado base do componente com título e descrição.\r
Nenhum slot de conteúdo ou rodapé é fornecido — o painel aparece vazio.\r
Use os Controls do painel para explorar todas as props disponíveis.`,...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Sem descrição",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <p style={{
      margin: 0
    }}>\r
            Este painel é renderizado sem descrição. O título sozinho fornece\r
            contexto suficiente para o usuário.\r
          </p>\r
        </AsideContent>} />,
  args: {
    title: "Configurações de notificação"
  }
}`,...u.parameters?.docs?.source},description:{story:`Painel sem descrição — apenas o título e o botão de fechar no cabeçalho.\r
Use quando o título já fornece contexto suficiente por si só.`,...u.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Estado vazio (sem slots)",
  render: args => <AsideWithTrigger {...args} />,
  args: {
    title: "Carregando detalhes",
    description: "O conteúdo aparecerá aqui assim que os dados forem carregados."
  }
}`,...x.parameters?.docs?.source},description:{story:`Painel sem slots de conteúdo nem rodapé.\r
Útil para representar o estado enquanto os dados ainda estão sendo carregados.`,...x.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Contextual — detalhes do registro",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}>\r
            {[{
        label: "ID do pedido",
        value: "#ORD-20481"
      }, {
        label: "Cliente",
        value: "Jane Doe"
      }, {
        label: "Status",
        value: "Enviado"
      }, {
        label: "Total",
        value: "R$ 129,90"
      }, {
        label: "Forma de pagamento",
        value: "Visa •••• 4242"
      }, {
        label: "Endereço de entrega",
        value: "Rua Principal, 123 – São Paulo, SP"
      }, {
        label: "Criado em",
        value: "21 mar. 2025 – 14:32"
      }, {
        label: "Última atualização",
        value: "22 mar. 2025 – 09:15"
      }].map(({
        label,
        value
      }) => <div key={label} style={{
        display: "flex",
        flexDirection: "column",
        gap: "2px"
      }}>\r
                <small style={{
          color: "var(--s-color-content-default)"
        }}>\r
                  {label}\r
                </small>\r
                <p style={{
          margin: 0
        }}>{value}</p>\r
              </div>)}\r
          </div>\r
        </AsideContent>} />,
  args: {
    title: "Detalhes do pedido",
    description: "Informações completas sobre o pedido selecionado."
  }
}`,...g.parameters?.docs?.source},description:{story:`Exibe detalhes de um registro selecionado (ex: pedido em uma tabela).\r
Padrão contextual — sem ações de edição, apenas leitura.`,...g.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Contextual — log de atividades (rolável)",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          {Array.from({
      length: 30
    }, (_, i) => <div key={i} style={{
      padding: "10px 0",
      borderBottom: "1px solid var(--s-color-border-default)",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center"
    }}>\r
              <p style={{
        margin: 0
      }}>Registro de atividade #{i + 1}</p>\r
              <p style={{
        color: "var(--s-color-content-default)",
        fontSize: "13px",
        margin: 0
      }}>\r
                {i % 28 + 1} mar. 2025\r
              </p>\r
            </div>)}\r
        </AsideContent>} footer={<AsideFooter>\r
          <Button variant="primary">Exportar tudo</Button>\r
          <Button variant="secondary">Fechar</Button>\r
        </AsideFooter>} />,
  args: {
    title: "Log de atividades",
    description: "Todos os eventos registrados para o item selecionado."
  }
}`,...E.parameters?.docs?.source},description:{story:"Log de atividades com muitos itens — valida o comportamento de scroll\r\nda área `AsideContent` quando o conteúdo excede a altura do painel.",...E.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Criação — novo usuário",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}>\r
            <Input placeholder="Ex: Jane" label="Nome" type="text" />\r
            <Input placeholder="Ex: Doe" label="Sobrenome" type="text" />\r
            <Input placeholder="Ex: jane@exemplo.com" label="E-mail" type="email" />\r
            <Input placeholder="Ex: Product Designer" label="Cargo" type="text" />\r
          </div>\r
        </AsideContent>} footer={<AsideFooter>\r
          <Button variant="primary">Criar usuário</Button>\r
          <Button variant="secondary">Cancelar</Button>\r
        </AsideFooter>} />,
  args: {
    title: "Novo usuário",
    description: "Preencha as informações abaixo para adicionar um novo usuário."
  }
}`,...f.parameters?.docs?.source},description:{story:"Formulário de criação de novo usuário.\r\nDemonstra o uso de `AsideContent` para o formulário e `AsideFooter` para as ações.",...f.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Criação — convidar membro",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}>\r
            <Input label="E-mail" type="email" placeholder="Ex: jane@exemplo.com" />\r
            <Input label="Nome completo" type="text" placeholder="Ex: Jane Doe" />\r
            <Input label="Cargo" type="text" placeholder="Ex: Product Designer" />\r
          </div>\r
        </AsideContent>} footer={<AsideFooter>\r
          <Button variant="primary">Enviar convite</Button>\r
          <Button variant="secondary">Cancelar</Button>\r
        </AsideFooter>} />,
  args: {
    title: "Convidar membro",
    description: "Envie um convite para um novo membro ingressar no workspace."
  }
}`,...v.parameters?.docs?.source},description:{story:`Formulário de convite para novo membro do time.\r
Similar ao de criação de usuário, mas com campos voltados ao convite por e-mail.`,...v.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Configurações — editar usuário",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}>\r
            <Input placeholder="Ex: Jane" label="Nome" type="text" defaultValue="Jane" />\r
            <Input placeholder="Ex: Doe" label="Sobrenome" type="text" defaultValue="Doe" />\r
            <Input placeholder="Ex: jane@exemplo.com" label="E-mail" type="email" defaultValue="jane@example.com" />\r
            <Input placeholder="Ex: Product Designer" label="Cargo" type="text" defaultValue="Product Designer" />\r
          </div>\r
        </AsideContent>} footer={<AsideFooter>\r
          <Button variant="primary">Salvar alterações</Button>\r
          <Button variant="secondary">Cancelar</Button>\r
        </AsideFooter>} />,
  args: {
    title: "Editar usuário",
    description: "Atualize as informações do usuário selecionado."
  }
}`,...y.parameters?.docs?.source},description:{story:`Formulário de edição de usuário com valores pré-preenchidos.\r
Demonstra o padrão de edição inline sem navegação para outra página.`,...y.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Configurações — preferências de conta",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "20px"
    }}>\r
            <div>\r
              <p style={{
          margin: "0 0 12px",
          fontWeight: 600,
          fontSize: "13px",
          color: "var(--s-color-content-default)"
        }}>\r
                Informações pessoais\r
              </p>\r
              <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px"
        }}>\r
                <Input placeholder="Ex: Jane" label="Nome de exibição" type="text" defaultValue="Jane Doe" />\r
                <Input placeholder="Ex: jane@exemplo.com" label="E-mail" type="email" defaultValue="jane@example.com" />\r
              </div>\r
            </div>\r
            <div>\r
              <p style={{
          margin: "0 0 12px",
          fontWeight: 600,
          fontSize: "13px",
          color: "var(--s-color-content-default)"
        }}>\r
                Segurança\r
              </p>\r
              <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px"
        }}>\r
                <Input label="Senha atual" type="password" />\r
                <Input label="Nova senha" type="password" />\r
                <Input label="Confirmar nova senha" type="password" />\r
              </div>\r
            </div>\r
          </div>\r
        </AsideContent>} footer={<AsideFooter>\r
          <Button variant="primary">Salvar alterações</Button>\r
          <Button variant="secondary">Descartar</Button>\r
        </AsideFooter>} />,
  args: {
    title: "Configurações de conta",
    description: "Gerencie suas informações pessoais e preferências de segurança."
  }
}`,...h.parameters?.docs?.source},description:{story:"Painel de configurações de conta com múltiplas seções agrupadas.\r\nDemonstra como organizar campos em grupos semânticos dentro do `AsideContent`.",...h.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Configurações — painel de filtros",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}>\r
            <Input label="Buscar por nome" type="text" />\r
            <Input label="Filtrar por status" type="text" />\r
            <DatePicker label="Data inicial" value="12/03/2026" onChange={() => {}} />\r
            <DatePicker label="Data final" value="12/03/2026" onChange={() => {}} />\r
          </div>\r
        </AsideContent>} footer={<AsideFooter>\r
          <Button variant="primary">Aplicar filtros</Button>\r
          <Button variant="secondary">Limpar</Button>\r
        </AsideFooter>} />,
  args: {
    title: "Filtrar pedidos",
    description: "Refine os resultados usando os filtros abaixo."
  }
}`,...b.parameters?.docs?.source},description:{story:"Painel de filtros com campos de texto e seletores de data.\r\nDemonstra o uso de `DatePicker` dentro do `AsideContent`.",...b.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Edge case — título longo",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <p style={{
      margin: 0
    }}>\r
            Valida que o cabeçalho lida corretamente com um título longo sem\r
            quebrar o layout do painel nem sobrepor o botão de fechar.\r
          </p>\r
        </AsideContent>} />,
  args: {
    title: "Configurações avançadas de preferências de notificação e entrega de mensagens",
    description: "Valida o comportamento de overflow com um título muito longo."
  }
}`,...j.parameters?.docs?.source},description:{story:`Título excepcionalmente longo.\r
Valida que o cabeçalho lida com strings longas sem quebrar o layout\r
nem sobrepor o botão de fechar.`,...j.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Edge case — descrição longa",
  render: args => <AsideWithTrigger {...args} content={<AsideContent>\r
          <p style={{
      margin: 0
    }}>\r
            Valida que a área de descrição lida com textos longos sem comprimir\r
            o restante do cabeçalho nem ocultar elementos interativos.\r
          </p>\r
        </AsideContent>} />,
  args: {
    title: "Configurações",
    description: "Esta é uma descrição intencionalmente longa para testar como o cabeçalho do painel lida com conteúdo que ultrapassa uma única linha e quebra em múltiplas linhas sem quebrar o layout nem ocultar elementos interativos como o botão de fechar."
  }
}`,...A.parameters?.docs?.source},description:{story:`Descrição excepcionalmente longa.\r
Valida que a área de descrição lida com múltiplas linhas sem comprimir\r
o restante do cabeçalho nem ocultar o botão de fechar.`,...A.parameters?.docs?.description}}};export{h as AccountSettings,E as ActivityLog,f as CreateUser,m as Default,y as EditUser,x as EmptyState,b as FilterPanel,v as InviteTeamMember,A as LongDescription,j as LongTitle,g as RecordDetails,u as WithoutDescription,H as __namedExportsOrder,G as default};
