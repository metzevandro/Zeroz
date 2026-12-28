import{j as a,r as c}from"./iframe-adQB1mLF.js";import{C as o}from"./Checkbox-BounigJy.js";import{B as D}from"./Button-D5rtSCIa.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-Co4Sd6Nz.js";import"./Loading-UL9cyR5p.js";import"./Skeleton-gSZTHGNN.js";const R={title:"Components/Checkbox",component:o,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:'\nO **Checkbox** é um input de seleção acessível e controlável.\n\nSuporta estado indeterminado, modificadores `disabled` e `noEvents`,\nacionamento por teclado via Enter, e controle externo por `checked` + `onChange`.\n\nUm `id` único é gerado automaticamente via `useId()` quando nenhum é fornecido,\ngarantindo que `<label>` e `<input>` estejam sempre corretamente associados (WCAG 2.1 SC 1.3.1).\n\n### Estados disponíveis\n| Estado          | Descrição                                                              |\n|-----------------|------------------------------------------------------------------------|\n| Desmarcado      | Estado padrão — `checked: false`                                  |\n| Marcado         | Selecionado — `checked: true`                                     |\n| Indeterminado   | Estado misto — usado em padrões de "selecionar todos"                  |\n| Desabilitado    | Bloqueado para interação — `disabled: true`                          |\n\n### Acessibilidade\n- O `<label>` e o `<input>` são sempre associados via `htmlFor` / `id`\n- Navegação e acionamento por teclado suportados nativamente (Tab + Enter)\n- `indeterminate` é aplicado via propriedade DOM nativa (`el.indeterminate`)\n- Sem `label` visível, passe `aria-label` no próprio componente\n\n### Quando usar\n- Seleção de uma ou mais opções em uma lista\n- Alternância de configurações booleanas ("Lembrar de mim", "Aceitar termos")\n- Padrão "selecionar todos" usando o estado `indeterminate`\n\n### Quando não usar\n- Para seleção exclusiva de uma única opção — use `RadioGroup`\n- Para alternância de estado com efeito imediato — use `Switch`\n        '}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10013"}},argTypes:{label:{control:"text",description:"Texto do label renderizado ao lado do checkbox. Quando omitido, apenas o checkbox é exibido.",table:{type:{summary:"string"}}},checked:{control:"boolean",description:"Estado controlado do checkbox. Quando fornecido, o controle sempre mostra este valor.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},disabled:{control:"boolean",description:"Desativa o checkbox e bloqueia qualquer interação.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},indeterminate:{control:"boolean",description:"Renderiza o checkbox no estado indeterminado (misto). Use em padrões de 'selecionar todos' quando apenas alguns filhos estão selecionados.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},noEvents:{control:"boolean",description:"Suprime eventos de ponteiro no wrapper. O checkbox fica visualmente interativo mas não é clicável. Use ao construir uma camada de interação customizada.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},required:{control:"boolean",description:"Marca o checkbox como obrigatório em contexto de formulário.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},onChange:{action:"onChange",description:"Callback disparado quando o estado muda. Recebe o novo valor booleano.",table:{type:{summary:"(value: boolean) => void"}}},id:{control:"text",description:"ID explícito para o `<input>`. Quando omitido, um ID estável é gerado automaticamente.",table:{type:{summary:"string"}}},name:{control:"text",description:"Atributo `name` repassado ao `<input>` — usado para agrupar checkboxes em formulários.",table:{type:{summary:"string"}}},value:{control:"text",description:"Valor enviado com o formulário quando o checkbox está marcado.",table:{type:{summary:"string"}}}}},d={name:"Default",args:{label:"Aceitar termos e condições",checked:!1,disabled:!1,indeterminate:!1},render:e=>{const[s,r]=c.useState(e.checked);return c.useEffect(()=>r(e.checked),[e.checked]),a.jsx(o,{...e,checked:s,onChange:n=>{r(n),e.onChange?.(n)}})}},i={name:"Estado — marcado",args:{label:"Receber novidades por e-mail",checked:!0},render:e=>{const[s,r]=c.useState(e.checked);return c.useEffect(()=>r(e.checked),[e.checked]),a.jsx(o,{...e,checked:s,onChange:n=>{r(n),e.onChange?.(n)}})}},l={name:"Estado — indeterminado",args:{label:"Selecionar todos",indeterminate:!0}},m={name:"Estado — desabilitado",args:{label:"Opção indisponível",disabled:!0}},p={name:"Estado — desabilitado (marcado)",args:{label:"Configuração bloqueada",checked:!0,disabled:!0}},u={name:"Sem label",args:{"aria-label":"Selecionar item"}},h={name:"Controlado (com estado externo)",render:()=>{const[e,s]=c.useState(!1);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[a.jsx(o,{label:"Concordo com os termos de uso",checked:e,onChange:s}),a.jsxs("small",{style:{color:"var(--s-color-content-default)"},children:["Valor atual: ",e?"marcado":"desmarcado"]})]})}},x={name:"Padrão — selecionar todos",render:()=>{const e=["Opção A","Opção B","Opção C"],[s,r]=c.useState([]),n=s.length===e.length,f=s.length>0&&!n,y=t=>{r(t?[...e]:[])},E=(t,C)=>{r(v=>C?[...v,t]:v.filter(S=>S!==t))};return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[a.jsx(o,{label:"Selecionar todos",checked:n,indeterminate:f,onChange:y}),a.jsx("div",{style:{paddingLeft:"var(--s-spacing-medium)",display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:e.map(t=>a.jsx(o,{label:t,checked:s.includes(t),onChange:C=>E(t,C)},t))})]})}},b={name:"Contexto real — formulário de preferências",render:()=>{const[e,s]=c.useState({email:!0,sms:!1,push:!0}),r=n=>s(f=>({...f,[n]:!f[n]}));return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[a.jsx("p",{children:"Notificações"}),a.jsx(o,{label:"Receber por e-mail",checked:e.email,onChange:()=>r("email")}),a.jsx(o,{label:"Receber por SMS",checked:e.sms,onChange:()=>r("sms")}),a.jsx(o,{label:"Notificações push",checked:e.push,onChange:()=>r("push")})]})}},g={name:"Contexto real — aceite de termos",render:()=>{const[e,s]=c.useState(!1);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[a.jsx(o,{label:"Li e aceito os Termos de Uso e a Política de Privacidade",checked:e,onChange:s,required:!0}),a.jsx("div",{style:{width:"fit-content"},children:a.jsx(D,{disabled:!e,children:"Criar conta"})})]})}},k={name:"Matriz — todos os estados",render:()=>a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[a.jsx(o,{label:"Desmarcado (padrão)",checked:!1}),a.jsx(o,{label:"Marcado",checked:!0}),a.jsx(o,{label:"Indeterminado",indeterminate:!0}),a.jsx(o,{label:"Desabilitado (desmarcado)",disabled:!0}),a.jsx(o,{label:"Desabilitado (marcado)",checked:!0,disabled:!0})]})},z=["Default","Checked","Indeterminate","Disabled","DisabledChecked","NoLabel","Controlled","SelectAll","PreferencesForm","TermsAcceptance","AllStates"];d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    label: "Aceitar termos e condições",
    checked: false,
    disabled: false,
    indeterminate: false
  },
  render: args => {
    const [checked, setChecked] = useState(args.checked);
    useEffect(() => setChecked(args.checked), [args.checked]);
    return <Checkbox {...args} checked={checked} onChange={next => {
      setChecked(next);
      args.onChange?.(next);
    }} />;
  }
}`,...d.parameters?.docs?.source},description:{story:`Story interativa para explorar todas as props via Controls.\r
Ponto de entrada recomendado para inspecionar o componente.`,...d.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Estado — marcado",
  args: {
    label: "Receber novidades por e-mail",
    checked: true
  },
  render: args => {
    const [checked, setChecked] = useState(args.checked);
    useEffect(() => setChecked(args.checked), [args.checked]);
    return <Checkbox {...args} checked={checked} onChange={next => {
      setChecked(next);
      args.onChange?.(next);
    }} />;
  }
}`,...i.parameters?.docs?.source},description:{story:"Estado marcado — `checked: true`.\r\nUse para pré-selecionar uma opção quando o valor inicial já é conhecido.",...i.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Estado — indeterminado",
  args: {
    label: "Selecionar todos",
    indeterminate: true
  }
}`,...l.parameters?.docs?.source},description:{story:'Estado indeterminado — checkbox no estado misto via prop `indeterminate`.\r\nAplicado via propriedade DOM nativa `el.indeterminate`.\r\nUse exclusivamente em checkboxes "pai" de um grupo onde apenas alguns filhos estão selecionados.',...l.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    label: "Opção indisponível",
    disabled: true
  }
}`,...m.parameters?.docs?.source},description:{story:`Estado desabilitado e desmarcado.\r
O checkbox fica visualmente inativo e não responde a interações.`,...m.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado (marcado)",
  args: {
    label: "Configuração bloqueada",
    checked: true,
    disabled: true
  }
}`,...p.parameters?.docs?.source},description:{story:`Estado desabilitado e marcado.\r
Use para configurações bloqueadas que não podem ser alteradas pelo usuário.`,...p.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Sem label",
  args: {
    "aria-label": "Selecionar item"
  }
}`,...u.parameters?.docs?.source},description:{story:"Sem label — apenas o checkbox é renderizado.\r\nPasse `aria-label` no componente quando não houver label.",...u.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Controlado (com estado externo)",
  render: () => {
    const [checked, setChecked] = useState(false);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        <Checkbox label="Concordo com os termos de uso" checked={checked} onChange={setChecked} />\r
        <small style={{
        color: "var(--s-color-content-default)"
      }}>\r
          Valor atual: {checked ? "marcado" : "desmarcado"}\r
        </small>\r
      </div>;
  }
}`,...h.parameters?.docs?.source},description:{story:"Uso controlado com estado externo via `useState`.\r\nDemonstra o padrão correto de uso em formulários:\r\n`checked` recebe o estado e `onChange` atualiza o mesmo.",...h.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Padrão — selecionar todos",
  render: () => {
    const options = ["Opção A", "Opção B", "Opção C"];
    const [selected, setSelected] = useState<string[]>([]);
    const allChecked = selected.length === options.length;
    const someChecked = selected.length > 0 && !allChecked;
    const toggleAll = (checked: boolean) => {
      setSelected(checked ? [...options] : []);
    };
    const toggleOne = (option: string, checked: boolean) => {
      setSelected(prev => checked ? [...prev, option] : prev.filter(o => o !== option));
    };
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        <Checkbox label="Selecionar todos" checked={allChecked} indeterminate={someChecked} onChange={toggleAll} />\r
        <div style={{
        paddingLeft: "var(--s-spacing-medium)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--s-spacing-nano)"
      }}>\r
          {options.map(option => <Checkbox key={option} label={option} checked={selected.includes(option)} onChange={checked => toggleOne(option, checked)} />)}\r
        </div>\r
      </div>;
  }
}`,...x.parameters?.docs?.source},description:{story:'Padrão "selecionar todos" com estado indeterminado no checkbox pai.\r\nO pai exibe `indeterminate` quando apenas alguns filhos estão selecionados,\r\n`checked: true` quando todos estão, e `false` quando nenhum está.',...x.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — formulário de preferências",
  render: () => {
    const [prefs, setPrefs] = useState({
      email: true,
      sms: false,
      push: true
    });
    const toggle = (key: keyof typeof prefs) => setPrefs(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-nano)"
    }}>\r
        <p>Notificações</p>\r
        <Checkbox label="Receber por e-mail" checked={prefs.email} onChange={() => toggle("email")} />\r
        <Checkbox label="Receber por SMS" checked={prefs.sms} onChange={() => toggle("sms")} />\r
        <Checkbox label="Notificações push" checked={prefs.push} onChange={() => toggle("push")} />\r
      </div>;
  }
}`,...b.parameters?.docs?.source},description:{story:`Grupo de checkboxes em formulário de preferências.\r
Demonstra o uso de múltiplos checkboxes independentes em contexto real.`,...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — aceite de termos",
  render: () => {
    const [accepted, setAccepted] = useState(false);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        <Checkbox label="Li e aceito os Termos de Uso e a Política de Privacidade" checked={accepted} onChange={setAccepted} required />\r
        <div style={{
        width: "fit-content"
      }}>\r
          <Button disabled={!accepted}>Criar conta</Button>\r
        </div>\r
      </div>;
  }
}`,...g.parameters?.docs?.source},description:{story:"Checkbox de aceite de termos em formulário de cadastro.\r\nDemonstra o uso do `required` e o bloqueio de submissão sem aceite.",...g.parameters?.docs?.description}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Matriz — todos os estados",
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: "var(--s-spacing-x-small)"
  }}>\r
      <Checkbox label="Desmarcado (padrão)" checked={false} />\r
      <Checkbox label="Marcado" checked={true} />\r
      <Checkbox label="Indeterminado" indeterminate={true} />\r
      <Checkbox label="Desabilitado (desmarcado)" disabled={true} />\r
      <Checkbox label="Desabilitado (marcado)" checked={true} disabled={true} />\r
    </div>
}`,...k.parameters?.docs?.source},description:{story:`Todos os estados visuais lado a lado para validação rápida\r
após alterações de token ou tema.`,...k.parameters?.docs?.description}}};export{k as AllStates,i as Checked,h as Controlled,d as Default,m as Disabled,p as DisabledChecked,l as Indeterminate,u as NoLabel,b as PreferencesForm,x as SelectAll,g as TermsAcceptance,z as __namedExportsOrder,R as default};
