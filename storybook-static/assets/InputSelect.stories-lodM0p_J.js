import{r as a,i as L,j as e}from"./iframe-CAssQX6-.js";/* empty css               */import{I as N}from"./Icon-T2mZzykL.js";import{B as V}from"./Button-D7sc9Hua.js";import"./preload-helper-PPVm8Dsz.js";import"./Loading-X96qE125.js";import"./Skeleton-CJ_5SNmF.js";function z({value:s,disabled:r,error:n,onChange:i}){const m=`input-select-${a.useId()}`,[c,l]=a.useState(!1),[x,o]=a.useState(s),u=a.useRef(null),g=a.useRef(null),R=a.useRef(null);a.useEffect(()=>{o(s||void 0)},[s]);const E=a.useCallback(()=>{r||n||l(!0)},[r,n]),p=a.useCallback(()=>l(!1),[]),k=a.useCallback(t=>{o(t),i(t),p(),g.current?.focus()},[i,p]);a.useEffect(()=>{if(!c)return;const t=j=>{const M=j.target,I=u.current?.contains(M),O=R.current?.contains(M);!I&&!O&&p()};return document.addEventListener("mousedown",t),document.addEventListener("touchstart",t),()=>{document.removeEventListener("mousedown",t),document.removeEventListener("touchstart",t)}},[c,p]);const A=a.useCallback(t=>{(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),c?p():E()),t.key==="Escape"&&p()},[c,E,p]);return{uid:m,isOpen:c,selectedOption:x,dropdownRef:u,triggerRef:g,panelRef:R,open:E,close:p,selectOption:k,handleKeyDown:A}}function q(s,r,n){return["input-select-button",s&&"option",r&&"error",n&&"disabled"].filter(Boolean).join(" ")}const F=a.forwardRef(function({options:r,selected:n,onSelect:i,isOpen:d,triggerRef:m},c){const[l,x]=a.useState({});return a.useLayoutEffect(()=>{if(!d||!m.current)return;const o=()=>{const u=m.current.getBoundingClientRect();x({top:u.bottom+4,left:u.left,width:u.width})};return o(),window.addEventListener("resize",o),window.addEventListener("scroll",o,!0),()=>{window.removeEventListener("resize",o),window.removeEventListener("scroll",o,!0)}},[d,m]),L.createPortal(e.jsx("ul",{ref:c,className:`input-select-dropdown ${d?"open":"close"}`,style:l,"aria-hidden":!d,role:"listbox",children:r.map(o=>e.jsx("li",{role:"option","aria-selected":o===n,children:e.jsx("button",{className:`input-select-option ${o===n?"selected":""}`,onClick:()=>i(o),type:"button",children:o})},o))}),document.body)}),B=({options:s,label:r,error:n=!1,errorMessage:i,disabled:d=!1,onChange:m,value:c})=>{const{uid:l,isOpen:x,selectedOption:o,dropdownRef:u,triggerRef:g,panelRef:R,open:E,close:p,selectOption:k,handleKeyDown:A}=z({value:c,disabled:d,error:n,onChange:m}),t=r?`${l}-label`:void 0,j=`${l}-error`;return e.jsxs("div",{className:"input-select-root",ref:u,children:[r&&e.jsx("label",{id:t,className:"input-select-label",htmlFor:l,children:r}),e.jsxs("div",{className:"input-select",children:[e.jsxs("button",{id:l,ref:g,type:"button",className:q(!!o,n,d),"aria-haspopup":"listbox","aria-expanded":x,"aria-labelledby":t?`${t} ${l}`:void 0,"aria-describedby":n&&i?j:void 0,disabled:d||n,onClick:x?p:E,onKeyDown:A,children:[e.jsx("span",{className:o?"":"input-select-placeholder",children:o??r??"Select an option"}),e.jsx(N,{icon:"keyboard_arrow_down",size:"sm"})]}),e.jsx(F,{ref:R,isOpen:x,options:s,selected:o,onSelect:k,triggerRef:g})]}),n&&i&&e.jsx("p",{id:j,className:"input-select-error-message",role:"alert",children:i})]})},_={title:"Components/InputSelect",component:B,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
O **InputSelect** é um campo de seleção totalmente customizado com dropdown estilizado.

Diferente do \`<select>\` nativo, este componente renderiza sua própria lista de opções —
garantindo consistência visual completa em desktop e mobile, sem OS picker nem dropdown nativo sem estilo.

Em **mobile** (≤ 490px), o dropdown sobe como um bottom sheet ancorado à viewport,
com alvos de toque maiores para seleção mais fácil.

Suporta navegação por teclado: **Enter/Espaço** para abrir/fechar, **Escape** para fechar,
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
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10073"}},argTypes:{label:{control:"text",description:"Label exibido acima do campo. Associado ao trigger via `aria-labelledby`.",table:{type:{summary:"string"}}},options:{control:"object",description:"Array de strings com as opções disponíveis no dropdown.",table:{type:{summary:"string[]"}}},value:{control:"text",description:"Valor controlado externamente. Quando fornecido, sincroniza o estado interno com esta opção.",table:{type:{summary:"string"}}},disabled:{control:"boolean",description:"Desativa o campo e impede a abertura do dropdown.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},error:{control:"boolean",description:"Renderiza o campo em estado de erro. Desativa a interação e exibe `errorMessage`.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},errorMessage:{control:"text",description:"Mensagem de validação exibida abaixo do campo quando `error` é `true`.",table:{type:{summary:"string"}}},onChange:{action:"onChange",description:"Callback disparado quando o usuário seleciona uma opção.",table:{type:{summary:"(value: string) => void"}}}},decorators:[s=>e.jsx("div",{style:{minWidth:"280px",minHeight:"300px"},children:e.jsx(s,{})})]},b=["Brasil","Estados Unidos","Portugal","Alemanha","Japão"],W=["Product Designer","Engenheiro de Software","Gerente de Produto","Analista de Dados","DevOps"],v={name:"Default",args:{label:"País",options:b,onChange:()=>{}}},f={name:"Com valor pré-selecionado",args:{label:"País",options:b,value:"Brasil",onChange:()=>{}}},h={name:"Estado — erro",args:{label:"País",options:b,error:!0,errorMessage:"Selecione um país válido.",onChange:()=>{}}},S={name:"Estado — desabilitado",args:{label:"País",options:b,disabled:!0,onChange:()=>{}}},y={name:"Estado — desabilitado (com valor)",args:{label:"País",options:b,value:"Brasil",disabled:!0,onChange:()=>{}}},C={name:"Controlado — com estado externo",render:()=>{const[s,r]=a.useState("");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[e.jsx(B,{label:"Cargo",options:W,value:s,onChange:r}),e.jsxs("small",{children:["Selecionado: ",e.jsx("strong",{children:s||"nenhum"})]})]})}},w={name:"Lista longa (scroll)",args:{label:"Framework",options:["React","Vue","Angular","Svelte","SolidJS","Qwik","Astro","Remix","Next.js","Nuxt","SvelteKit","Ember","Backbone","Preact"],onChange:()=>{}}},D={name:"Mobile — bottom sheet (≤ 490px)",globals:{viewport:{value:"mobile5",isRotated:!1}},args:{label:"País",options:b,onChange:()=>{}}},P={name:"Contexto real — formulário de endereço",render:()=>{const[s,r]=a.useState(""),[n,i]=a.useState(!1),[d,m]=a.useState(!1),c=()=>{if(!s){i(!0);return}i(!1),m(!0)};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",minWidth:"280px"},children:[e.jsx(B,{label:"Estado",options:["AC","AM","BA","CE","DF","ES","GO","MA","MG","MS","MT","PA","PB","PE","PI","PR","RJ","RN","RO","RR","RS","SC","SE","SP","TO"],value:s,error:n,errorMessage:"Selecione um estado.",onChange:l=>{r(l),i(!1),m(!1)}}),e.jsx("div",{style:{width:"fit-content"},children:e.jsx(V,{onClick:c,children:"Continuar"})}),d&&e.jsxs("small",{children:["Estado selecionado: ",e.jsx("strong",{children:s})]})]})}},H=["Default","WithValue","WithError","Disabled","DisabledWithValue","Controlled","LongList","MobileBottomSheet","InAddressForm"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    label: "País",
    options: paises,
    onChange: () => {}
  }
}`,...v.parameters?.docs?.source},description:{story:`Campo de seleção padrão sem valor pré-selecionado.\r
Clique para abrir o dropdown. Use os Controls para explorar todas as props.`,...v.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Com valor pré-selecionado",
  args: {
    label: "País",
    options: paises,
    value: "Brasil",
    onChange: () => {}
  }
}`,...f.parameters?.docs?.source},description:{story:"Campo inicializado com um valor pré-selecionado via prop `value`.\r\nO trigger exibe o valor selecionado na cor padrão (não placeholder).",...f.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Estado — erro",
  args: {
    label: "País",
    options: paises,
    error: true,
    errorMessage: "Selecione um país válido.",
    onChange: () => {}
  }
}`,...h.parameters?.docs?.source},description:{story:`Estado de erro — campo desativado com borda e fundo de atenção.\r
A mensagem de validação é exibida abaixo do campo.`,...h.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    label: "País",
    options: paises,
    disabled: true,
    onChange: () => {}
  }
}`,...S.parameters?.docs?.source},description:{story:`Estado desabilitado — campo inativo com opacidade reduzida.\r
Nenhuma interação é possível.`,...S.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado (com valor)",
  args: {
    label: "País",
    options: paises,
    value: "Brasil",
    disabled: true,
    onChange: () => {}
  }
}`,...y.parameters?.docs?.source},description:{story:`Estado desabilitado com valor pré-selecionado.\r
Use para exibir uma seleção que não pode ser alterada no contexto atual.`,...y.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source},description:{story:"Campo controlado com estado externo via `useState`.\r\nO valor selecionado é exibido em tempo real abaixo do campo.",...C.parameters?.docs?.description}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Lista longa (scroll)",
  args: {
    label: "Framework",
    options: ["React", "Vue", "Angular", "Svelte", "SolidJS", "Qwik", "Astro", "Remix", "Next.js", "Nuxt", "SvelteKit", "Ember", "Backbone", "Preact"],
    onChange: () => {}
  }
}`,...w.parameters?.docs?.source},description:{story:"Dropdown com muitas opções — valida o scroll interno da lista.\r\nO painel tem `max-height: 240px` e rola quando há mais opções do que cabem.",...w.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`Comportamento mobile (≤ 490px) — o dropdown sobe como bottom sheet\r
ancorado à viewport com alvos de toque maiores (48px de altura mínima).`,...D.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
        <InputSelect label="Estado" options={["AC", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"]} value={estado} error={erro} errorMessage="Selecione um estado." onChange={v => {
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
}`,...P.parameters?.docs?.source},description:{story:`Seleção em formulário de endereço.\r
Demonstra o uso do InputSelect com validação ao submeter sem seleção.`,...P.parameters?.docs?.description}}};export{C as Controlled,v as Default,S as Disabled,y as DisabledWithValue,P as InAddressForm,w as LongList,D as MobileBottomSheet,h as WithError,f as WithValue,H as __namedExportsOrder,_ as default};
