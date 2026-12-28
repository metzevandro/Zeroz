import{j as r}from"./iframe-adQB1mLF.js";import{B as e}from"./Button-D5rtSCIa.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Co4Sd6Nz.js";import"./Loading-UL9cyR5p.js";import"./Skeleton-gSZTHGNN.js";const q={title:"Components/Button",component:e,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:'\nO **Button** é o elemento interativo principal para acionar ações na interface.\n\nSuporta cinco variantes semânticas, dois tamanhos, ícone opcional e estados\nde loading e skeleton integrados.\n\n> Nunca use `icon` sem `children` — o componente lança um erro em desenvolvimento\n> nesse caso. Para botões somente-ícone, use o componente `ButtonIcon`.\n\n### Variantes\n| variant     | uso recomendado                                              |\n|-------------|--------------------------------------------------------------|\n| `primary`   | Ação principal da página ou formulário (CTA)                 |\n| `secondary` | Ações de suporte: "Cancelar", "Voltar", "Ver mais"           |\n| `success`   | Confirmações positivas: "Confirmar", "Marcar como concluído" |\n| `warning`   | Ações que pedem cautela: "Sobrescrever", "Pausar cobrança"   |\n| `danger`    | Ações que apagam ou não têm volta: "Excluir", "Revogar"      |\n\n### Largura e formulário\n- O botão tem a largura do conteúdo. Para ocupar o espaço todo, use `isFullWidth`\n- O tipo padrão é `button`. No botão que envia um formulário, passe `type="submit"`\n\n### Estados\n- **`disabled`** — desativa nativamente via atributo HTML; define `aria-disabled`\n- **`isLoading`** — exibe spinner, bloqueia interação e define `aria-busy="true"`\n- **`isSkeleton`** — substitui o botão por um `<Skeleton>` com as mesmas dimensões\n\n### Acessibilidade\n- Sempre forneça um label descritivo em `children`\n- Use `ariaLabel` quando o label visual não for autoexplicativo para leitores de tela\n- `isLoading` define `aria-busy` automaticamente — não é necessário fazer isso manualmente\n        '}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10010"}},argTypes:{variant:{control:"select",options:["primary","secondary","success","warning","danger"],description:"Estilo visual e semântico do botão. Define cor de fundo, texto e comportamento de hover.",table:{defaultValue:{summary:"primary"},type:{summary:'"primary" | "secondary" | "success" | "warning" | "danger"'}}},size:{control:"radio",options:["sm","md"],description:"Tamanho do botão. `sm` = 32px de altura (UIs compactas). `md` = 40px (padrão).",table:{defaultValue:{summary:"md"},type:{summary:'"sm" | "md"'}}},icon:{control:"text",description:"Nome do ícone renderizado antes do label. Deve sempre ser combinado com `children`.",table:{type:{summary:"string"}}},isLoading:{control:"boolean",description:"Exibe spinner de carregamento e bloqueia interação. Define `aria-busy` automaticamente.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},isSkeleton:{control:"boolean",description:"Substitui o botão por um `<Skeleton>` com as mesmas dimensões. Use para preservar layout durante carregamento da página.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},disabled:{control:"boolean",description:"Desativa o botão nativamente. Define `aria-disabled` e bloqueia interação.",table:{type:{summary:"boolean"}}},isFullWidth:{control:"boolean",description:"Faz o botão ocupar toda a largura disponível.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},type:{control:"radio",options:["button","submit","reset"],description:"Tipo nativo. Use `submit` no botão que envia o formulário.",table:{defaultValue:{summary:"button"},type:{summary:'"button" | "submit" | "reset"'}}},ariaLabel:{control:"text",description:"Label acessível para leitores de tela. Use quando o label visual não for suficientemente descritivo.",table:{type:{summary:"string"}}},children:{control:"text",description:"Texto do label do botão. Sempre obrigatório — inclusive quando `icon` é fornecido.",table:{type:{summary:"React.ReactNode"}}}}},n=({children:a})=>r.jsx("div",{style:{width:"fit-content"},children:a}),s={name:"Playground",args:{children:"Button",variant:"primary",size:"md",isLoading:!1,isSkeleton:!1,disabled:!1},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},o={name:"Primary",args:{children:"Salvar alterações",variant:"primary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},t={name:"Secondary",args:{children:"Cancelar",variant:"secondary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},i={name:"Success",args:{children:"Confirmar",variant:"success"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},d={name:"Warning",args:{children:"Sobrescrever",variant:"warning"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},c={name:"Danger",args:{children:"Excluir",variant:"danger"}},l={name:"Largura total",args:{children:"Continuar",isFullWidth:!0},render:a=>r.jsx("div",{style:{width:"320px"},children:r.jsx(e,{...a})})},m={name:"Tamanho — md (padrão)",args:{children:"Botão médio",size:"md",variant:"primary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},p={name:"Tamanho — sm",args:{children:"Botão pequeno",size:"sm",variant:"primary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},u={name:"Comparativo de tamanhos",render:()=>r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[r.jsx("div",{style:{textAlign:"center"},children:r.jsx("div",{style:{width:"fit-content"},children:r.jsx(e,{size:"md",variant:"primary",children:"md · 40px"})})}),r.jsx("div",{style:{textAlign:"center"},children:r.jsx("div",{style:{width:"fit-content"},children:r.jsx(e,{size:"sm",variant:"primary",children:"sm · 32px"})})})]})},x={name:"Estado — desabilitado",args:{children:"Indisponível",disabled:!0,variant:"primary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},g={name:"Estado — loading",args:{children:"Salvando…",isLoading:!0,variant:"primary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},v={name:"Estado — skeleton",args:{children:"Enviar",isSkeleton:!0,variant:"primary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},y={name:"Com ícone — Primary",args:{children:"Adicionar item",icon:"add",variant:"primary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},h={name:"Com ícone — Secondary",args:{children:"Exportar",icon:"download",variant:"secondary"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},E={name:"Com ícone — Success",args:{children:"Confirmar",icon:"check",variant:"success"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},b={name:"Com ícone — Danger",args:{children:"Excluir",icon:"delete",variant:"danger"},render:a=>r.jsx(n,{children:r.jsx(e,{...a})})},f={name:"Matriz completa — variantes × tamanhos × estados",render:()=>r.jsxs("div",{style:{display:"grid",gridTemplateColumns:"120px repeat(4, auto)",gap:"12px 16px",alignItems:"start"},children:[r.jsx("span",{}),r.jsx("small",{children:"md"}),r.jsx("small",{children:"sm"}),r.jsx("small",{children:"disabled"}),r.jsx("small",{children:"loading"}),["primary","secondary","success","warning","danger"].map(a=>r.jsxs(r.Fragment,{children:[r.jsx("small",{children:a},`${a}-label`),r.jsx(e,{variant:a,size:"md",children:a}),r.jsx(e,{variant:a,size:"sm",children:a}),r.jsx(e,{variant:a,size:"md",disabled:!0,children:"desabilitado"}),r.jsx(e,{variant:a,size:"md",isLoading:!0,children:"loading"})]}))]})},S={name:"Contexto real — par primário + secundário",render:()=>r.jsxs("div",{style:{display:"flex",gap:"8px"},children:[r.jsx("div",{style:{width:"fit-content"},children:r.jsx(e,{variant:"primary",children:"Salvar alterações"})}),r.jsx("div",{style:{width:"fit-content"},children:r.jsx(e,{variant:"secondary",children:"Cancelar"})})]})},j={name:"Contexto real — toolbar compacta",render:()=>r.jsxs("div",{style:{display:"flex",gap:"var(--s-spacing-xx-small)",padding:"var(--s-spacing-xx-small) var(--s-spacing-x-small)",background:"var(--s-color-fill-default)",borderRadius:"var(--s-border-radius-medium)",border:"var(--s-border-width-hairline) solid var(--s-color-border-default)",width:"fit-content"},children:[r.jsx("div",{style:{width:"fit-content"},children:r.jsx(e,{size:"sm",variant:"primary",icon:"add",children:"Novo"})}),r.jsx("div",{style:{width:"fit-content"},children:r.jsx(e,{size:"sm",variant:"secondary",icon:"download",children:"Exportar"})}),r.jsx("div",{style:{width:"fit-content"},children:r.jsx(e,{size:"sm",variant:"secondary",icon:"filter_list",children:"Filtros"})})]})},F=["Playground","Primary","Secondary","Success","Warning","Danger","FullWidth","SizeMd","SizeSm","SizeComparison","Disabled","Loading","Skeleton","WithIconPrimary","WithIconSecondary","WithIconSuccess","WithIconDanger","AllVariants","PrimarySecondaryPair","CompactToolbar"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Playground",
  args: {
    children: "Button",
    variant: "primary",
    size: "md",
    isLoading: false,
    isSkeleton: false,
    disabled: false
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...s.parameters?.docs?.source},description:{story:`Story interativa para explorar todas as props via Controls.\r
Ponto de entrada recomendado para inspecionar o componente.`,...s.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: "Primary",
  args: {
    children: "Salvar alterações",
    variant: "primary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...o.parameters?.docs?.source},description:{story:`Variante primária — ação principal da página ou formulário (CTA).\r
Use apenas uma vez por contexto visual para manter hierarquia clara.`,...o.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Secondary",
  args: {
    children: "Cancelar",
    variant: "secondary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...t.parameters?.docs?.source},description:{story:`Variante secundária — ações de suporte ou alternativas à ação principal.\r
Use para "Cancelar", "Voltar" ou qualquer ação de menor prioridade.`,...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Success",
  args: {
    children: "Confirmar",
    variant: "success"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...i.parameters?.docs?.source},description:{story:`Variante de sucesso — confirmações e ações com resultado positivo.\r
Use para "Confirmar", "Marcar como concluído", "Aprovar".`,...i.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Warning",
  args: {
    children: "Sobrescrever",
    variant: "warning"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...d.parameters?.docs?.source},description:{story:`Variante de atenção — ações que requerem cautela, mas podem ser desfeitas.\r
Use para "Sobrescrever" ou "Pausar cobrança".`,...d.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Danger",
  args: {
    children: "Excluir",
    variant: "danger"
  }
}`,...c.parameters?.docs?.source},description:{story:`Variante destrutiva — ações que apagam algo ou não têm volta.\r
Use para "Excluir" ou "Revogar acesso".`,...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Largura total",
  args: {
    children: "Continuar",
    isFullWidth: true
  },
  render: args => <div style={{
    width: "320px"
  }}>\r
      <Button {...args} />\r
    </div>
}`,...l.parameters?.docs?.source},description:{story:`Ocupa toda a largura disponível.\r
Use em formulários estreitos e em telas pequenas.`,...l.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Tamanho — md (padrão)",
  args: {
    children: "Botão médio",
    size: "md",
    variant: "primary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...m.parameters?.docs?.source},description:{story:`Tamanho padrão — 40px de altura.\r
Indicado para a maioria dos contextos: formulários, modais, páginas.`,...m.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Tamanho — sm",
  args: {
    children: "Botão pequeno",
    size: "sm",
    variant: "primary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...p.parameters?.docs?.source},description:{story:`Tamanho compacto — 32px de altura.\r
Indicado para toolbars, filtros, tabelas e UIs com espaço reduzido.`,...p.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Comparativo de tamanhos",
  render: () => <div style={{
    display: "flex",
    alignItems: "center",
    gap: "12px"
  }}>\r
      <div style={{
      textAlign: "center"
    }}>\r
        <div style={{
        width: "fit-content"
      }}>\r
          <Button size="md" variant="primary">\r
            md · 40px\r
          </Button>\r
        </div>\r
      </div>\r
      <div style={{
      textAlign: "center"
    }}>\r
        <div style={{
        width: "fit-content"
      }}>\r
          <Button size="sm" variant="primary">\r
            sm · 32px\r
          </Button>\r
        </div>\r
      </div>\r
    </div>
}`,...u.parameters?.docs?.source},description:{story:"Comparativo visual dos dois tamanhos disponíveis lado a lado.",...u.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    children: "Indisponível",
    disabled: true,
    variant: "primary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...x.parameters?.docs?.source},description:{story:"Estado desabilitado — bloqueia interação nativamente.\r\nDefine `aria-disabled` e aplica opacidade reduzida.\r\nUse quando a ação não está disponível no contexto atual.",...x.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Estado — loading",
  args: {
    children: "Salvando…",
    isLoading: true,
    variant: "primary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...g.parameters?.docs?.source},description:{story:'Estado de loading — exibe spinner e bloqueia interação.\r\nDefine `aria-busy="true"` automaticamente.\r\nUse vinculado à operação assíncrona que o acionou (ex: submit de formulário).',...g.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Estado — skeleton",
  args: {
    children: "Enviar",
    isSkeleton: true,
    variant: "primary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...v.parameters?.docs?.source},description:{story:`Estado skeleton — substitui o botão por um placeholder com as mesmas dimensões.\r
Use para preservar o layout durante carregamento inicial da página,\r
antes dos dados e ações estarem disponíveis.`,...v.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Com ícone — Primary",
  args: {
    children: "Adicionar item",
    icon: "add",
    variant: "primary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...y.parameters?.docs?.source},description:{story:`Botão primário com ícone antes do label.\r
O ícone reforça visualmente a ação sem substituir o texto.`,...y.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Com ícone — Secondary",
  args: {
    children: "Exportar",
    icon: "download",
    variant: "secondary"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...h.parameters?.docs?.source},description:{story:"Botão secundário com ícone — padrão comum em ações de exportação e download.",...h.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Com ícone — Success",
  args: {
    children: "Confirmar",
    icon: "check",
    variant: "success"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...E.parameters?.docs?.source},description:{story:"Botão de sucesso com ícone — reforça visualmente o resultado positivo da ação.",...E.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Com ícone — Danger",
  args: {
    children: "Excluir",
    icon: "delete",
    variant: "danger"
  },
  render: args => <Wrap>\r
      <Button {...args} />\r
    </Wrap>
}`,...b.parameters?.docs?.source},description:{story:"Botão destrutivo com ícone — o ícone reforça que a ação apaga algo.",...b.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Matriz completa — variantes × tamanhos × estados",
  render: () => <div style={{
    display: "grid",
    gridTemplateColumns: "120px repeat(4, auto)",
    gap: "12px 16px",
    alignItems: "start"
  }}>\r
      <span />\r
      <small>md</small>\r
      <small>sm</small>\r
      <small>disabled</small>\r
      <small>loading</small>\r
\r
      {(["primary", "secondary", "success", "warning", "danger"] as const).map(variant => <>\r
            <small key={\`\${variant}-label\`}>{variant}</small>\r
\r
            <Button variant={variant} size="md">\r
              {variant}\r
            </Button>\r
\r
            <Button variant={variant} size="sm">\r
              {variant}\r
            </Button>\r
\r
            <Button variant={variant} size="md" disabled>\r
              desabilitado\r
            </Button>\r
\r
            <Button variant={variant} size="md" isLoading>\r
              loading\r
            </Button>\r
          </>)}\r
    </div>
}`,...f.parameters?.docs?.source},description:{story:`Visão geral de todas as combinações de variante × tamanho,\r
incluindo os estados desabilitado e loading.\r
Use para validação visual rápida após alterações de token ou tema.`,...f.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — par primário + secundário",
  render: () => <div style={{
    display: "flex",
    gap: "8px"
  }}>\r
      <div style={{
      width: "fit-content"
    }}>\r
        <Button variant="primary">Salvar alterações</Button>\r
      </div>\r
      <div style={{
      width: "fit-content"
    }}>\r
        <Button variant="secondary">Cancelar</Button>\r
      </div>\r
    </div>
}`,...S.parameters?.docs?.source},description:{story:`Par de botões primário + secundário — padrão mais comum em formulários e modais.\r
Demonstra a hierarquia visual correta entre ação principal e ação de suporte.`,...S.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — toolbar compacta",
  render: () => <div style={{
    display: "flex",
    gap: "var(--s-spacing-xx-small)",
    padding: "var(--s-spacing-xx-small) var(--s-spacing-x-small)",
    background: "var(--s-color-fill-default)",
    borderRadius: "var(--s-border-radius-medium)",
    border: "var(--s-border-width-hairline) solid var(--s-color-border-default)",
    width: "fit-content"
  }}>\r
      <div style={{
      width: "fit-content"
    }}>\r
        <Button size="sm" variant="primary" icon="add">\r
          Novo\r
        </Button>\r
      </div>\r
      <div style={{
      width: "fit-content"
    }}>\r
        <Button size="sm" variant="secondary" icon="download">\r
          Exportar\r
        </Button>\r
      </div>\r
      <div style={{
      width: "fit-content"
    }}>\r
        <Button size="sm" variant="secondary" icon="filter_list">\r
          Filtros\r
        </Button>\r
      </div>\r
    </div>
}`,...j.parameters?.docs?.source},description:{story:"Toolbar compacta com botões sm e ícones.\r\nDemonstra o uso do tamanho `sm` em contextos de alta densidade.",...j.parameters?.docs?.description}}};export{f as AllVariants,j as CompactToolbar,c as Danger,x as Disabled,l as FullWidth,g as Loading,s as Playground,o as Primary,S as PrimarySecondaryPair,t as Secondary,u as SizeComparison,m as SizeMd,p as SizeSm,v as Skeleton,i as Success,d as Warning,b as WithIconDanger,y as WithIconPrimary,h as WithIconSecondary,E as WithIconSuccess,F as __namedExportsOrder,q as default};
