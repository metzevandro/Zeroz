import{j as e,r as p}from"./iframe-BeaHqg6y.js";import{I as b}from"./InputSelect-CJ0EQFhH.js";import{B as C}from"./Button-DWMUftsZ.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-k11gzZGK.js";import"./useIsClient-DW8-oA7T.js";import"./Loading-DaPSUwzf.js";import"./Skeleton-DG6AEbv1.js";const M={title:"Components/InputSelect",component:b,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
O **InputSelect** é um campo de seleção totalmente customizado com dropdown estilizado.

Diferente do \`<select>\` nativo, este componente renderiza sua própria lista de opções —
garantindo consistência visual completa em desktop e mobile, sem OS picker nem dropdown nativo sem estilo.

Em **mobile** (≤ 490px), o dropdown sobe como um bottom sheet ancorado à viewport,
com alvos de toque maiores para seleção mais fácil.

Suporta teclado: **setas**, **Home/End**, **Enter/Espaço** para abrir e escolher, digitar as primeiras letras da opção, **Escape** para fechar,
e \`aria-labelledby\` para associação acessível com o label.

### Quando usar
- Seleção de uma opção de uma lista conhecida
- Quando a consistência visual com o design system é essencial
- Quando o \`<select>\` nativo não é suficiente (sempre, no mobile)

### Quando não usar
- Para múltipla seleção — use \`Checkbox\` ou um componente de multi-select
- Para listas longas (> 10 itens) — considere um select com busca

### Boas práticas
- Sempre forneça um \`label\` para acessibilidade
- Mantenha a lista curta (< 10 opções) — use busca para listas maiores
- Use \`value\` + \`onChange\` para uso controlado em formulários
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10073"}},argTypes:{label:{control:"text",description:"Label exibido acima do campo. Associado ao trigger via `aria-labelledby`.",table:{type:{summary:"string"}}},options:{control:"object",description:"Array de strings com as opções disponíveis no dropdown.",table:{type:{summary:"string[]"}}},value:{control:"text",description:"Valor controlado externamente. Quando fornecido, sincroniza o estado interno com esta opção.",table:{type:{summary:"string"}}},disabled:{control:"boolean",description:"Desativa o campo e impede a abertura do dropdown.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},error:{control:"boolean",description:"Renderiza o campo em estado de erro. Exibe `textError`.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},textError:{control:"text",description:"Mensagem de validação exibida abaixo do campo quando `error` é `true`.",table:{type:{summary:"string"}}},onChange:{action:"onChange",description:"Callback disparado quando o usuário seleciona uma opção.",table:{type:{summary:"(value: string) => void"}}}},decorators:[o=>e.jsx("div",{style:{minWidth:"280px",minHeight:"300px"},children:e.jsx(o,{})})]},a=["Brasil","Estados Unidos","Portugal","Alemanha","Japão"],f=["Product Designer","Engenheiro de Software","Gerente de Produto","Analista de Dados","DevOps"],s={name:"Default",args:{label:"País",options:a,onChange:()=>{}}},r={name:"Com valor pré-selecionado",args:{label:"País",options:a,value:"Brasil",onChange:()=>{}}},t={name:"Estado — erro",args:{label:"País",options:a,error:!0,textError:"Selecione um país válido.",onChange:()=>{}}},n={name:"Estado — desabilitado",args:{label:"País",options:a,disabled:!0,onChange:()=>{}}},i={name:"Estado — desabilitado (com valor)",args:{label:"País",options:a,value:"Brasil",disabled:!0,onChange:()=>{}}},l={name:"Controlado — com estado externo",render:()=>{const[o,u]=p.useState("");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[e.jsx(b,{label:"Cargo",options:f,value:o,onChange:u}),e.jsxs("small",{children:["Selecionado: ",e.jsx("strong",{children:o||"nenhum"})]})]})}},d={name:"Lista longa (scroll)",args:{label:"Framework",options:["React","Vue","Angular","Svelte","SolidJS","Qwik","Astro","Remix","Next.js","Nuxt","SvelteKit","Ember","Backbone","Preact"],onChange:()=>{}}},c={name:"Mobile — bottom sheet (≤ 490px)",globals:{viewport:{value:"mobile5",isRotated:!1}},args:{label:"País",options:a,onChange:()=>{}}},m={name:"Contexto real — formulário de endereço",render:()=>{const[o,u]=p.useState(""),[E,x]=p.useState(!1),[v,g]=p.useState(!1),h=()=>{if(!o){x(!0);return}x(!1),g(!0)};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",minWidth:"280px"},children:[e.jsx(b,{label:"Estado",options:["AC","AM","BA","CE","DF","ES","GO","MA","MG","MS","MT","PA","PB","PE","PI","PR","RJ","RN","RO","RR","RS","SC","SE","SP","TO"],value:o,error:E,textError:"Selecione um estado.",onChange:S=>{u(S),x(!1),g(!1)}}),e.jsx("div",{style:{width:"fit-content"},children:e.jsx(C,{onClick:h,children:"Continuar"})}),v&&e.jsxs("small",{children:["Estado selecionado: ",e.jsx("strong",{children:o})]})]})}},O=["Default","WithValue","WithError","Disabled","DisabledWithValue","Controlled","LongList","MobileBottomSheet","InAddressForm"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    label: "País",
    options: paises,
    onChange: () => {}
  }
}`,...s.parameters?.docs?.source},description:{story:`Campo de seleção padrão sem valor pré-selecionado.\r
Clique para abrir o dropdown. Use os Controls para explorar todas as props.`,...s.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: "Com valor pré-selecionado",
  args: {
    label: "País",
    options: paises,
    value: "Brasil",
    onChange: () => {}
  }
}`,...r.parameters?.docs?.source},description:{story:"Campo inicializado com um valor pré-selecionado via prop `value`.\r\nO trigger exibe o valor selecionado na cor padrão (não placeholder).",...r.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: "Estado — erro",
  args: {
    label: "País",
    options: paises,
    error: true,
    textError: "Selecione um país válido.",
    onChange: () => {}
  }
}`,...t.parameters?.docs?.source},description:{story:`Estado de erro — campo desativado com borda e fundo de atenção.\r
A mensagem de validação é exibida abaixo do campo.`,...t.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    label: "País",
    options: paises,
    disabled: true,
    onChange: () => {}
  }
}`,...n.parameters?.docs?.source},description:{story:`Estado desabilitado — campo inativo com opacidade reduzida.\r
Nenhuma interação é possível.`,...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado (com valor)",
  args: {
    label: "País",
    options: paises,
    value: "Brasil",
    disabled: true,
    onChange: () => {}
  }
}`,...i.parameters?.docs?.source},description:{story:`Estado desabilitado com valor pré-selecionado.\r
Use para exibir uma seleção que não pode ser alterada no contexto atual.`,...i.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Controlado — com estado externo",
  render: () => {
    const [valor, setValor] = useState("");
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        <InputSelect label="Cargo" options={cargos} value={valor} onChange={setValor} />\r
        <small>\r
          Selecionado: <strong>{valor || "nenhum"}</strong>\r
        </small>\r
      </div>;
  }
}`,...l.parameters?.docs?.source},description:{story:"Campo controlado com estado externo via `useState`.\r\nO valor selecionado é exibido em tempo real abaixo do campo.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Lista longa (scroll)",
  args: {
    label: "Framework",
    options: ["React", "Vue", "Angular", "Svelte", "SolidJS", "Qwik", "Astro", "Remix", "Next.js", "Nuxt", "SvelteKit", "Ember", "Backbone", "Preact"],
    onChange: () => {}
  }
}`,...d.parameters?.docs?.source},description:{story:"Dropdown com muitas opções — valida o scroll interno da lista.\r\nO painel tem `max-height: 240px` e rola quando há mais opções do que cabem.",...d.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Mobile — bottom sheet (≤ 490px)",
  globals: {
    viewport: {
      value: "mobile5",
      isRotated: false
    }
  },
  args: {
    label: "País",
    options: paises,
    onChange: () => {}
  }
}`,...c.parameters?.docs?.source},description:{story:`Comportamento mobile (≤ 490px) — o dropdown sobe como bottom sheet\r
ancorado à viewport com alvos de toque maiores (48px de altura mínima).`,...c.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — formulário de endereço",
  render: () => {
    const [estado, setEstado] = useState("");
    const [erro, setErro] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = () => {
      if (!estado) {
        setErro(true);
        return;
      }
      setErro(false);
      setSubmitted(true);
    };
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)",
      minWidth: "280px"
    }}>\r
        <InputSelect label="Estado" options={["AC", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"]} value={estado} error={erro} textError="Selecione um estado." onChange={v => {
        setEstado(v);
        setErro(false);
        setSubmitted(false);
      }} />\r
        <div style={{
        width: "fit-content"
      }}>\r
          <Button onClick={handleSubmit}>Continuar</Button>\r
        </div>\r
        {submitted && <small>\r
            Estado selecionado: <strong>{estado}</strong>\r
          </small>}\r
      </div>;
  }
}`,...m.parameters?.docs?.source},description:{story:`Seleção em formulário de endereço.\r
Demonstra o uso do InputSelect com validação ao submeter sem seleção.`,...m.parameters?.docs?.description}}};export{l as Controlled,s as Default,n as Disabled,i as DisabledWithValue,m as InAddressForm,d as LongList,c as MobileBottomSheet,t as WithError,r as WithValue,O as __namedExportsOrder,M as default};
