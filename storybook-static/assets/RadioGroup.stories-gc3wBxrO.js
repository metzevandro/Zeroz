import{r as n,j as e}from"./iframe-CJ-C3lLC.js";import{B as w}from"./Button-B1IQjmwM.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-gu2B_zND.js";import"./Loading-BgaIwxnD.js";import"./Skeleton-DgSfVPn6.js";const m=({label:r,options:a,value:s,onChange:g,name:v,direction:h="column",disabled:C=!1,required:x=!1,error:E=!1,textError:b})=>{const S=n.useId(),[y,N]=n.useState(),R=s??y,f=`${S}-error`,j=E&&!!b,P=o=>{s===void 0&&N(o),g?.(o)};return e.jsxs("fieldset",{className:"zz-radio-group",role:"radiogroup",disabled:C,"aria-required":x||void 0,"aria-invalid":E||void 0,"aria-describedby":j?f:void 0,children:[e.jsx("legend",{className:"radio-group-legend",children:r}),e.jsx("div",{className:`radio-group-options ${h}`,children:a.map(o=>e.jsxs("label",{className:"radio-group-option",children:[e.jsx("input",{type:"radio",className:"radio-group-input",name:v??S,value:o.value,checked:R===o.value,disabled:o.disabled,required:x,onChange:()=>P(o.value)}),e.jsx("span",{className:"radio-group-text",children:o.label})]},o.value))}),j&&e.jsx("p",{id:f,className:"radio-group-error",role:"alert",children:b})]})};m.displayName="RadioGroup";const D=[{value:"manha",label:"Manhã, das 8h às 12h"},{value:"tarde",label:"Tarde, das 13h às 18h"},{value:"noite",label:"Noite, das 18h às 21h"}],T={title:"Components/RadioGroup",component:m,tags:["autodocs"],parameters:{docs:{description:{component:`
O **RadioGroup** deixa a pessoa escolher uma opção entre poucas, todas visíveis.

### Teclado
- **Tab** entra e sai do grupo uma vez só
- **Setas** mudam a opção marcada

### Quando usar
- De duas a cinco opções que vale a pena comparar

### Quando não usar
- Muitas opções: use \`InputSelect\`
- Ligar ou desligar algo: use \`Switch\`
        `}}},args:{label:"Período da entrega",options:D},argTypes:{label:{control:"text",description:"Nome do grupo."},options:{control:"object",description:"Opções: `value`, `label` e `disabled`."},value:{control:"text",description:"Valor controlado."},onChange:{action:"onChange",description:"Recebe o `value` da opção escolhida."},direction:{control:"inline-radio",options:["column","row"]},disabled:{control:"boolean"},required:{control:"boolean"},error:{control:"boolean"},textError:{control:"text",description:"Como corrigir o erro."}}},t={},d={name:"Direção — linha",args:{direction:"row"}},i={name:"Estado — com opção marcada",render:r=>{const[a,s]=n.useState("tarde");return e.jsx(m,{...r,value:a,onChange:s})}},l={name:"Estado — opção indisponível",args:{options:D.map(r=>({...r,disabled:r.value==="noite"}))}},c={name:"Estado — desabilitado",args:{disabled:!0,value:"manha"}},u={name:"Estado — erro",args:{error:!0,textError:"Escolha um período para a entrega."}},p={name:"Contexto real — em formulário",render:r=>{const[a,s]=n.useState(),[g,v]=n.useState(!1);return e.jsxs("form",{noValidate:!0,onSubmit:h=>{h.preventDefault(),v(!0)},style:{display:"grid",gap:"var(--s-spacing-medium)"},children:[e.jsx(m,{...r,name:"periodo",value:a,onChange:s,required:!0,error:g&&!a,textError:"Escolha um período para a entrega."}),e.jsx(w,{type:"submit",children:"Agendar entrega"})]})}},z=["Default","Row","Selected","DisabledOption","Disabled","Error","InForm"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Direção — linha",
  args: {
    direction: "row"
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Estado — com opção marcada",
  render: args => {
    const [periodo, setPeriodo] = useState("tarde");
    return <RadioGroup {...args} value={periodo} onChange={setPeriodo} />;
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Estado — opção indisponível",
  args: {
    options: periodos.map(periodo => ({
      ...periodo,
      disabled: periodo.value === "noite"
    }))
  }
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    disabled: true,
    value: "manha"
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Estado — erro",
  args: {
    error: true,
    textError: "Escolha um período para a entrega."
  }
}`,...u.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — em formulário",
  render: args => {
    const [periodo, setPeriodo] = useState<string>();
    const [enviado, setEnviado] = useState(false);
    return <form noValidate onSubmit={evento => {
      evento.preventDefault();
      setEnviado(true);
    }} style={{
      display: "grid",
      gap: "var(--s-spacing-medium)"
    }}>\r
        <RadioGroup {...args} name="periodo" value={periodo} onChange={setPeriodo} required error={enviado && !periodo} textError="Escolha um período para a entrega." />\r
        <Button type="submit">Agendar entrega</Button>\r
      </form>;
  }
}`,...p.parameters?.docs?.source}}};export{t as Default,c as Disabled,l as DisabledOption,u as Error,p as InForm,d as Row,i as Selected,z as __namedExportsOrder,T as default};
