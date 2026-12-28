import{r as d,j as a}from"./iframe-CJ-C3lLC.js";import"./preload-helper-PPVm8Dsz.js";function C({checked:o,disabled:s=!1,onChange:r}){const[e,t]=d.useState(!1),l=o??e,y=`radio-button-${d.useId()}`,i=d.useCallback(()=>{s||l||(o===void 0&&t(!0),r?.(!0))},[o,s,l,r]),S=d.useCallback(k=>{(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),i())},[i]);return{uid:y,isChecked:l,toggle:i,handleKeyDown:S}}function D(o,s){return["radio-button",o&&"disable",s&&"checked"].filter(Boolean).join(" ")}function j(o){return["radio-button-label",o&&"disabled"].filter(Boolean).join(" ")}const n=({label:o,disabled:s=!1,checked:r,onChange:e,"aria-label":t})=>{const{uid:l,isChecked:f,toggle:y,handleKeyDown:i}=C({checked:r,disabled:s,onChange:e});return a.jsxs("div",{className:`zz-radio-button-root ${s?"disable":""}`,children:[a.jsx("div",{id:l,className:D(s,f),onClick:y,onKeyDown:i,role:"radio","aria-checked":f,"aria-disabled":s||void 0,"aria-label":o?void 0:t,"aria-labelledby":o?`${l}-label`:void 0,tabIndex:s?-1:0,children:a.jsx("span",{className:`radio-circle ${f?"checked-circle":""}`})}),o&&a.jsx("label",{id:`${l}-label`,htmlFor:l,className:j(s),onClick:y,children:o})]})},O={title:"Components/RadioButton",component:n,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:'\nO **RadioButton** é um input de seleção exclusiva acessível com label opcional.\n\nSuporta uso controlado via `checked` + `onChange`, estado desabilitado\ne acionamento por teclado via **Enter** e **Space**.\n\nO `<label>` é sempre associado ao elemento de controle via `htmlFor` / `id`\ngerado por `useId()`, satisfazendo o WCAG 2.1 SC 1.3.1.\n\n### Quando usar\n- Selecionar uma opção de um conjunto pequeno (2–5 opções)\n- Quando todas as opções devem estar visíveis simultaneamente — prefira ao `InputSelect` para ≤ 5 itens\n\n### Quando não usar\n- Para múltiplas seleções — use `Checkbox`\n- Para grupos grandes (> 5 opções) — use `InputSelect`\n\n### Padrão de grupo\n```tsx\nconst [selected, setSelected] = useState("a");\n\n<RadioButton label="Opção A" checked={selected === "a"} onChange={() => setSelected("a")} />\n<RadioButton label="Opção B" checked={selected === "b"} onChange={() => setSelected("b")} />\n```\n\n### Boas práticas\n- Para uma lista de opções, use `RadioGroup`: ele dá nome ao grupo e funciona com as setas do teclado\n- Sempre forneça um `label` para acessibilidade\n- Gerencie o estado externamente — apenas um botão do grupo deve estar `checked`\n- Use `disabled` de forma consistente no grupo quando a escolha não está disponível\n        '}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10075"}},argTypes:{label:{control:"text",description:"Texto do label exibido ao lado do botão. Clicar no label também aciona o botão.",table:{type:{summary:"string"}}},checked:{control:"boolean",description:"Estado controlado. Quando fornecido, sincroniza o estado interno com este valor.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},disabled:{control:"boolean",description:"Desativa o botão e bloqueia toda interação.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},onChange:{action:"onChange",description:"Callback disparado quando o estado muda. Recebe o novo valor booleano.",table:{type:{summary:"(isChecked: boolean) => void"}}}},decorators:[o=>a.jsx("div",{style:{minWidth:"200px"},children:a.jsx(o,{})})]},c={name:"Default",args:{label:"Opção A"}},p={name:"Estado — marcado",args:{label:"Opção selecionada",checked:!0}},m={name:"Estado — desabilitado",args:{label:"Opção indisponível",disabled:!0}},u={name:"Estado — desabilitado (marcado)",args:{label:"Seleção bloqueada",checked:!0,disabled:!0}},x={name:"Sem label",args:{checked:!1,"aria-label":"Opção A"}},b={name:"Matriz — todos os estados",render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[a.jsx(n,{label:"Desmarcado (padrão)",checked:!1}),a.jsx(n,{label:"Marcado",checked:!0}),a.jsx(n,{label:"Desabilitado (desmarcado)",disabled:!0}),a.jsx(n,{label:"Desabilitado (marcado)",checked:!0,disabled:!0})]})},g={name:"Grupo — seleção exclusiva",render:()=>{const o=["Opção A","Opção B","Opção C"],[s,r]=d.useState("Opção A");return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[o.map(e=>a.jsx(n,{label:e,checked:s===e,onChange:()=>r(e)},e)),a.jsxs("small",{style:{paddingTop:"var(--s-spacing-nano)"},children:["Selecionado: ",a.jsx("strong",{children:s})]})]})}},h={name:"Grupo — com opção desabilitada",render:()=>{const[o,s]=d.useState("Mensal"),r=[{label:"Mensal",disabled:!1},{label:"Anual",disabled:!1},{label:"Empresarial (entre em contato)",disabled:!0}];return a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:r.map(({label:e,disabled:t})=>a.jsx(n,{label:e,disabled:t,checked:o===e,onChange:()=>!t&&s(e)},e))})}},v={name:"Contexto real — seleção de plano",render:()=>{const[o,s]=d.useState("Pro"),r=[{label:"Starter",description:"Para projetos pessoais"},{label:"Pro",description:"Para times pequenos"},{label:"Enterprise",description:"Para grandes organizações"}];return a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",minWidth:"280px"},children:r.map(({label:e,description:t})=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"var(--s-spacing-x-small)",padding:"var(--s-spacing-x-small) var(--s-spacing-small)",border:`var(--s-border-width-thin) solid var(--s-color-${o===e?"border-highlight":"border-default"})`,borderRadius:"var(--s-border-radius-medium)",background:"var(--s-color-fill-default)",cursor:"pointer"},onClick:()=>s(e),children:[a.jsx(n,{"aria-label":e,checked:o===e,onChange:()=>s(e)}),a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[a.jsx("small",{children:a.jsx("strong",{children:e})}),a.jsx("small",{children:t})]})]},e))})}},E={name:"Contexto real — forma de pagamento",render:()=>{const[o,s]=d.useState("Cartão de crédito"),r=["Cartão de crédito","PIX","Boleto bancário"];return a.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",minWidth:"280px"},children:r.map(e=>a.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"var(--s-spacing-x-small)",padding:"var(--s-spacing-x-small) var(--s-spacing-small)",border:"var(--s-border-width-hairline) solid var(--s-color-border-default)",borderRadius:"var(--s-border-radius-medium)",background:"var(--s-color-fill-default)",cursor:"pointer"},onClick:()=>s(e),children:[a.jsx(n,{"aria-label":e,checked:o===e,onChange:()=>s(e)}),a.jsx("small",{children:e})]},e))})}},R=["Default","Checked","Disabled","DisabledChecked","NoLabel","AllStates","ControlledGroup","GroupWithDisabled","PlanSelector","PaymentMethod"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    label: "Opção A"
  }
}`,...c.parameters?.docs?.source},description:{story:`Estado base desmarcado com label.\r
Use os Controls para explorar todas as props disponíveis.`,...c.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Estado — marcado",
  args: {
    label: "Opção selecionada",
    checked: true
  }
}`,...p.parameters?.docs?.source},description:{story:"Estado marcado — `checked: true`.\r\nUse para pré-selecionar uma opção quando o valor inicial já é conhecido.",...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    label: "Opção indisponível",
    disabled: true
  }
}`,...m.parameters?.docs?.source},description:{story:`Estado desabilitado e desmarcado.\r
O botão fica visualmente inativo e não responde a interações.`,...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado (marcado)",
  args: {
    label: "Seleção bloqueada",
    checked: true,
    disabled: true
  }
}`,...u.parameters?.docs?.source},description:{story:`Estado desabilitado e marcado.\r
Use para seleções bloqueadas que não podem ser alteradas pelo usuário.`,...u.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Sem label",
  args: {
    checked: false,
    "aria-label": "Opção A"
  }
}`,...x.parameters?.docs?.source},description:{story:"Sem label — apenas o círculo do radio é renderizado.\r\nPasse `aria-label` no componente quando não houver label.",...x.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Matriz — todos os estados",
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "var(--s-spacing-x-small)"
  }}>\r
      <RadioButton label="Desmarcado (padrão)" checked={false} />\r
      <RadioButton label="Marcado" checked={true} />\r
      <RadioButton label="Desabilitado (desmarcado)" disabled />\r
      <RadioButton label="Desabilitado (marcado)" checked={true} disabled />\r
    </div>
}`,...b.parameters?.docs?.source},description:{story:"Todos os estados visuais lado a lado para validação rápida de tokens e tema.",...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Grupo — seleção exclusiva",
  render: () => {
    const options = ["Opção A", "Opção B", "Opção C"];
    const [selected, setSelected] = useState("Opção A");
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        {options.map(opt => <RadioButton key={opt} label={opt} checked={selected === opt} onChange={() => setSelected(opt)} />)}\r
        <small style={{
        paddingTop: "var(--s-spacing-nano)"
      }}>\r
          Selecionado: <strong>{selected}</strong>\r
        </small>\r
      </div>;
  }
}`,...g.parameters?.docs?.source},description:{story:"Grupo de seleção exclusiva — apenas uma opção pode estar marcada por vez.\r\nDemonstra o padrão correto: estado externo via `useState`,\r\n`checked={selected === opt}` e `onChange` que atualiza o estado.",...g.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Grupo — com opção desabilitada",
  render: () => {
    const [selected, setSelected] = useState("Mensal");
    const options = [{
      label: "Mensal",
      disabled: false
    }, {
      label: "Anual",
      disabled: false
    }, {
      label: "Empresarial (entre em contato)",
      disabled: true
    }];
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        {options.map(({
        label,
        disabled
      }) => <RadioButton key={label} label={label} disabled={disabled} checked={selected === label} onChange={() => !disabled && setSelected(label)} />)}\r
      </div>;
  }
}`,...h.parameters?.docs?.source},description:{story:`Grupo com opção desabilitada — demonstra o comportamento correto\r
quando parte das opções não está disponível no contexto atual.`,...h.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — seleção de plano",
  render: () => {
    const [plan, setPlan] = useState("Pro");
    const plans = [{
      label: "Starter",
      description: "Para projetos pessoais"
    }, {
      label: "Pro",
      description: "Para times pequenos"
    }, {
      label: "Enterprise",
      description: "Para grandes organizações"
    }];
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)",
      minWidth: "280px"
    }}>\r
        {plans.map(({
        label,
        description
      }) => <div key={label} style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--s-spacing-x-small)",
        padding: "var(--s-spacing-x-small) var(--s-spacing-small)",
        border: \`var(--s-border-width-thin) solid var(--s-color-\${plan === label ? "border-highlight" : "border-default"})\`,
        borderRadius: "var(--s-border-radius-medium)",
        background: "var(--s-color-fill-default)",
        cursor: "pointer"
      }} onClick={() => setPlan(label)}>\r
            <RadioButton aria-label={label} checked={plan === label} onChange={() => setPlan(label)} />\r
            <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--s-spacing-nano)"
        }}>\r
              <small>\r
                <strong>{label}</strong>\r
              </small>\r
              <small>{description}</small>\r
            </div>\r
          </div>)}\r
      </div>;
  }
}`,...v.parameters?.docs?.source},description:{story:`Seleção de plano de assinatura — padrão típico em páginas de pricing.\r
O usuário escolhe entre opções mutuamente exclusivas antes de prosseguir.`,...v.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — forma de pagamento",
  render: () => {
    const [method, setMethod] = useState("Cartão de crédito");
    const methods = ["Cartão de crédito", "PIX", "Boleto bancário"];
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)",
      minWidth: "280px"
    }}>\r
        {methods.map(m => <div key={m} style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--s-spacing-x-small)",
        padding: "var(--s-spacing-x-small) var(--s-spacing-small)",
        border: "var(--s-border-width-hairline) solid var(--s-color-border-default)",
        borderRadius: "var(--s-border-radius-medium)",
        background: "var(--s-color-fill-default)",
        cursor: "pointer"
      }} onClick={() => setMethod(m)}>\r
            <RadioButton aria-label={m} checked={method === m} onChange={() => setMethod(m)} />\r
            <small>{m}</small>\r
          </div>)}\r
      </div>;
  }
}`,...E.parameters?.docs?.source},description:{story:`Seleção de forma de pagamento — grupo com ícone ou texto complementar.\r
Demonstra o uso do RadioButton dentro de cards clicáveis.`,...E.parameters?.docs?.description}}};export{b as AllStates,p as Checked,g as ControlledGroup,c as Default,m as Disabled,u as DisabledChecked,h as GroupWithDisabled,x as NoLabel,E as PaymentMethod,v as PlanSelector,R as __namedExportsOrder,O as default};
