import{r as l,j as e}from"./iframe-adQB1mLF.js";import"./preload-helper-PPVm8Dsz.js";function A({checked:a,id:o,disabled:n,onChange:r}){const[t,y]=l.useState(!1),v=a??t,k=l.useId(),E=o??`ui-form-switch-${k}`,c=()=>{if(n)return;const i=!v;a===void 0&&y(i),r?.(i)};return{uid:E,checked:v,handleChange:c,handleKeyDown:i=>{i.key==="Enter"&&(i.preventDefault(),c())}}}function F(a,o){return["zz-ui-form-switch","-switch",a&&"-disabled",o&&"-no-events"].filter(Boolean).join(" ")}const s=({checked:a,onChange:o,modelValue:n,value:r,label:t,id:y,name:v,required:k=!1,noEvents:E=!1,disabled:c=!1,onUpdate:C,"aria-label":i})=>{const{uid:S,checked:w,handleChange:D,handleKeyDown:j}=A({checked:a??n,id:y,disabled:c,onChange:o??C});return e.jsxs("label",{className:F(c,E),htmlFor:S,children:[e.jsx("input",{type:"checkbox",role:"switch",id:S,value:r,name:v,"aria-label":i,required:k,disabled:c,checked:w,onChange:D,onKeyDown:j}),e.jsx("span",{className:"ui-form-checkbox-checkmark"}),t&&e.jsx("div",{className:"ui-form-checkbox-text",children:t})]})},z={title:"Components/Switch",component:s,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"\nO **Switch** é um controle de alternância acessível renderizado como um checkbox estilizado.\n\nSuporta uso controlado via `checked` + `onChange`, modificadores `disabled`\ne `noEvents`, acionamento por teclado (Enter) e geração automática de IDs\nacessíveis via `useId()`.\n\nO `<label>` é sempre associado ao `<input>` via `htmlFor` / `id`,\nsatisfazendo o WCAG 2.1 SC 1.3.1.\n\n### Quando usar\n- Alternância de configurações booleanas com efeito imediato (modo escuro, notificações, feature flags)\n- Quando o metáfora de toggle (ligar/desligar) é mais clara que uma caixa de seleção\n\n### Quando não usar\n- Para seleção de múltiplos itens em uma lista — use `Checkbox`\n- Quando a ação não tem efeito imediato e requer confirmação — use `Checkbox` + botão de salvar\n\n### Boas práticas\n- Sempre forneça um `label` descritivo para acessibilidade\n- Use `checked` + `onChange` para uso controlado em formulários\n- Prefira `Switch` sobre `Checkbox` quando a ação é aplicada imediatamente\n        "}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10076"}},argTypes:{label:{control:"text",description:"Texto exibido ao lado do switch. Quando omitido, apenas o toggle é renderizado.",table:{type:{summary:"string"}}},checked:{control:"boolean",description:"Estado controlado (ligado/desligado). Quando fornecido, o controle sempre mostra este valor.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},disabled:{control:"boolean",description:"Desativa o switch e bloqueia toda interação.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},noEvents:{control:"boolean",description:"Suprime eventos de ponteiro no wrapper. O switch fica visualmente interativo mas não é clicável.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},required:{control:"boolean",description:"Marca o switch como obrigatório em contexto de formulário.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},onChange:{action:"onChange",description:"Callback disparado quando o estado muda. Recebe o novo valor booleano.",table:{type:{summary:"(value: boolean) => void"}}},id:{control:"text",description:"ID explícito para o `<input>`. Quando omitido, um ID estável é gerado automaticamente via `useId()`.",table:{type:{summary:"string"}}},name:{control:"text",description:"Atributo `name` repassado ao `<input>` — usado para agrupar switches em formulários.",table:{type:{summary:"string"}}},value:{control:"text",description:"Valor enviado com o formulário quando o switch está ligado.",table:{type:{summary:"string"}}}},decorators:[a=>e.jsx("div",{style:{minWidth:"220px"},children:e.jsx(a,{})})]},d={name:"Default",args:{label:"Ativar notificações"}},u={name:"Estado — ligado",args:{label:"Modo escuro",checked:!0},render:a=>{const[o,n]=l.useState(a.checked);return l.useEffect(()=>n(a.checked),[a.checked]),e.jsx(s,{...a,checked:o,onChange:r=>{n(r),a.onChange?.(r)}})}},m={name:"Estado — desabilitado",args:{label:"Configuração indisponível",disabled:!0}},p={name:"Estado — desabilitado (ligado)",args:{label:"Configuração bloqueada",checked:!0,disabled:!0}},g={name:"Sem label",args:{"aria-label":"Ativar notificações"}},h={name:"Matriz — todos os estados",render:()=>e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[e.jsx(s,{label:"Desligado (padrão)",checked:!1}),e.jsx(s,{label:"Ligado",checked:!0}),e.jsx(s,{label:"Desabilitado (desligado)",disabled:!0}),e.jsx(s,{label:"Desabilitado (ligado)",checked:!0,disabled:!0})]})},x={name:"Controlado — com estado externo",render:()=>{const[a,o]=l.useState(!1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[e.jsx(s,{label:"Modo escuro",checked:a,onChange:o}),e.jsxs("small",{children:["Valor atual: ",e.jsx("strong",{children:a?"ligado":"desligado"})]})]})}},b={name:"Contexto real — painel de configurações",render:()=>{const[a,o]=l.useState({notificacoes:!0,modoEscuro:!1,salvamentoAuto:!0,analytics:!1}),n=r=>o(t=>({...t,[r]:!t[r]}));return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",minWidth:"260px"},children:[e.jsx(s,{label:"Notificações por e-mail",checked:a.notificacoes,onChange:()=>n("notificacoes")}),e.jsx(s,{label:"Modo escuro",checked:a.modoEscuro,onChange:()=>n("modoEscuro")}),e.jsx(s,{label:"Salvamento automático",checked:a.salvamentoAuto,onChange:()=>n("salvamentoAuto")}),e.jsx(s,{label:"Compartilhar analytics",checked:a.analytics,onChange:()=>n("analytics")})]})}},f={name:"Contexto real — feature flag",render:()=>{const[a,o]=l.useState(!1);return e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"var(--s-spacing-x-small) var(--s-spacing-small)",border:"var(--s-border-width-hairline) solid var(--s-color-border-default)",borderRadius:"var(--s-border-radius-medium)",background:"var(--s-color-fill-default)",width:"320px"},children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[e.jsx("small",{children:e.jsx("strong",{children:"Novo painel de relatórios"})}),e.jsx("small",{children:"Acesso antecipado à nova experiência"})]}),e.jsx(s,{"aria-label":"Novo painel de relatórios",checked:a,onChange:o})]})}},I=["Default","On","Disabled","DisabledOn","NoLabel","AllStates","Controlled","SettingsPanel","FeatureFlag"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    label: "Ativar notificações"
  }
}`,...d.parameters?.docs?.source},description:{story:`Estado base desligado com label.\r
Use os Controls para explorar todas as props disponíveis.`,...d.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Estado — ligado",
  args: {
    label: "Modo escuro",
    checked: true
  },
  render: args => {
    const [checked, setChecked] = useState(args.checked);
    useEffect(() => setChecked(args.checked), [args.checked]);
    return <Switch {...args} checked={checked} onChange={next => {
      setChecked(next);
      args.onChange?.(next);
    }} />;
  }
}`,...u.parameters?.docs?.source},description:{story:"Estado ligado — `checked: true`.\r\nUse para pré-selecionar o switch quando o valor inicial já é conhecido.",...u.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    label: "Configuração indisponível",
    disabled: true
  }
}`,...m.parameters?.docs?.source},description:{story:`Estado desabilitado e desligado.\r
O switch fica visualmente inativo e não responde a interações.`,...m.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado (ligado)",
  args: {
    label: "Configuração bloqueada",
    checked: true,
    disabled: true
  }
}`,...p.parameters?.docs?.source},description:{story:`Estado desabilitado e ligado.\r
Use para configurações bloqueadas que não podem ser alteradas pelo usuário.`,...p.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Sem label",
  args: {
    "aria-label": "Ativar notificações"
  }
}`,...g.parameters?.docs?.source},description:{story:"Sem label — apenas o toggle é renderizado.\r\nPasse `aria-label` no componente quando não houver label.",...g.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Matriz — todos os estados",
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "var(--s-spacing-x-small)"
  }}>\r
      <Switch label="Desligado (padrão)" checked={false} />\r
      <Switch label="Ligado" checked={true} />\r
      <Switch label="Desabilitado (desligado)" disabled />\r
      <Switch label="Desabilitado (ligado)" checked={true} disabled />\r
    </div>
}`,...h.parameters?.docs?.source},description:{story:"Todos os estados visuais empilhados para validação rápida de tokens e tema.",...h.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Controlado — com estado externo",
  render: () => {
    const [on, setOn] = useState(false);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-nano)"
    }}>\r
        <Switch label="Modo escuro" checked={on} onChange={setOn} />\r
        <small>\r
          Valor atual: <strong>{on ? "ligado" : "desligado"}</strong>\r
        </small>\r
      </div>;
  }
}`,...x.parameters?.docs?.source},description:{story:"Switch controlado externamente via `useState`.\r\nDemonstra o padrão correto: `checked` recebe o estado e `onChange` o atualiza.",...x.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — painel de configurações",
  render: () => {
    const [settings, setSettings] = useState({
      notificacoes: true,
      modoEscuro: false,
      salvamentoAuto: true,
      analytics: false
    });
    const toggle = (key: keyof typeof settings) => setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)",
      minWidth: "260px"
    }}>\r
        <Switch label="Notificações por e-mail" checked={settings.notificacoes} onChange={() => toggle("notificacoes")} />\r
        <Switch label="Modo escuro" checked={settings.modoEscuro} onChange={() => toggle("modoEscuro")} />\r
        <Switch label="Salvamento automático" checked={settings.salvamentoAuto} onChange={() => toggle("salvamentoAuto")} />\r
        <Switch label="Compartilhar analytics" checked={settings.analytics} onChange={() => toggle("analytics")} />\r
      </div>;
  }
}`,...b.parameters?.docs?.source},description:{story:"Painel de configurações com múltiplos switches independentes.\r\nCada switch gerencia um estado próprio — demonstra que IDs únicos\r\nsão gerados automaticamente via `useId()` sem conflito.",...b.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — feature flag",
  render: () => {
    const [enabled, setEnabled] = useState(false);
    return <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "var(--s-spacing-x-small) var(--s-spacing-small)",
      border: "var(--s-border-width-hairline) solid var(--s-color-border-default)",
      borderRadius: "var(--s-border-radius-medium)",
      background: "var(--s-color-fill-default)",
      width: "320px"
    }}>\r
        <div style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--s-spacing-nano)"
      }}>\r
          <small>\r
            <strong>Novo painel de relatórios</strong>\r
          </small>\r
          <small>Acesso antecipado à nova experiência</small>\r
        </div>\r
        <Switch aria-label="Novo painel de relatórios" checked={enabled} onChange={setEnabled} />\r
      </div>;
  }
}`,...f.parameters?.docs?.source},description:{story:`Switch com label descritivo e estado exibido inline.\r
Demonstra o padrão recomendado para configurações com feedback imediato.`,...f.parameters?.docs?.description}}};export{h as AllStates,x as Controlled,d as Default,m as Disabled,p as DisabledOn,f as FeatureFlag,g as NoLabel,u as On,b as SettingsPanel,I as __namedExportsOrder,z as default};
