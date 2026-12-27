import{r as a,i as F,j as t}from"./iframe-CJspgs7G.js";import{I as G}from"./Icon-BFb1Kemo.js";import{u as K}from"./useIsClient-IKbaC6-W.js";import{B as $}from"./Button-RscTDiPt.js";import"./preload-helper-PPVm8Dsz.js";import"./Loading-BOhOTjg4.js";import"./Skeleton-BYHGc--h.js";const _=500;function Q({options:s,value:n,disabled:p,onChange:E}){const u=`input-select-${a.useId()}`,[l,m]=a.useState(!1),[c,v]=a.useState(-1),y=a.useRef(!1),f=a.useRef({text:"",at:0}),[x,r]=a.useState(n),d=a.useRef(null),g=a.useRef(null),w=a.useRef(null);a.useEffect(()=>{r(n||void 0)},[n]);const C=a.useCallback(()=>{p||(v(Math.max(0,x?s.indexOf(x):0)),m(!0))},[p,s,x]),b=a.useCallback(()=>m(!1),[]),k=a.useCallback(o=>{r(o),E(o),b(),g.current?.focus()},[E,b]);a.useEffect(()=>{if(!l)return;const o=e=>{const i=e.target,h=d.current?.contains(i),S=w.current?.contains(i);!h&&!S&&b()};return document.addEventListener("mousedown",o),document.addEventListener("touchstart",o),()=>{document.removeEventListener("mousedown",o),document.removeEventListener("touchstart",o)}},[l,b]),a.useEffect(()=>{const o=l&&!y.current;if(y.current=l,!l||c<0)return;const e=w.current,i=e?.children[c];if(!e||!i)return;if(o){const S=e.children[0];e.scrollTop=i.offsetTop-S.offsetTop;return}const h=i.offsetTop+i.offsetHeight;i.offsetTop<e.scrollTop?e.scrollTop=i.offsetTop:h>e.scrollTop+e.clientHeight&&(e.scrollTop=h-e.clientHeight)},[l,c]);const z=o=>{const e=Date.now(),h=(e-f.current.at<_?f.current.text:"")+o.toLowerCase();f.current={text:h,at:e};const S=s.findIndex(H=>H.toLowerCase().startsWith(h));S>=0&&v(S)};return{uid:u,isOpen:l,activeIndex:c,selectedOption:x,dropdownRef:d,triggerRef:g,panelRef:w,open:C,close:b,selectOption:k,handleKeyDown:o=>{const{key:e}=o,i=e.length===1&&e!==" "&&!o.ctrlKey&&!o.metaKey&&!o.altKey;if(!l){["Enter"," ","ArrowDown","ArrowUp","Home","End"].includes(e)?(o.preventDefault(),C(),e==="Home"&&v(0),e==="End"&&v(s.length-1)):i&&(C(),z(e));return}const h=s.length-1,S={ArrowDown:Math.min(c+1,h),ArrowUp:Math.max(c-1,0),Home:0,End:h};if(e in S)o.preventDefault(),v(S[e]);else if(e==="Enter"||e===" "){o.preventDefault();const H=s[c];H!==void 0?k(H):b()}else e==="Escape"?(o.stopPropagation(),b()):e==="Tab"?b():i&&z(e)}}}function U(s,n,p){return["input-select-button",s&&"option",n&&"error",p&&"disabled"].filter(Boolean).join(" ")}const J="(max-width: 490px)",N=4,Z=240,X=a.forwardRef(function({id:n,labelId:p,activeIndex:E,options:D,selected:u,onSelect:l,isOpen:m,triggerRef:c},v){const y=K(),[f,x]=a.useState({});return a.useLayoutEffect(()=>{if(!m||!c.current)return;const r=()=>{const d=c.current;if(!d)return;if(window.matchMedia?.(J).matches){x({});return}const g=d.getBoundingClientRect(),w=document.getElementById(n),C=Math.min(w?.scrollHeight??0,Z),b=g.bottom+N+C>window.innerHeight&&g.top-N-C>0;x({...b?{top:"auto",bottom:window.innerHeight-g.top+N}:{top:g.bottom+N,bottom:"auto"},left:g.left,width:g.width})};return r(),window.addEventListener("resize",r),window.addEventListener("scroll",r,!0),()=>{window.removeEventListener("resize",r),window.removeEventListener("scroll",r,!0)}},[m,c,n]),y?F.createPortal(t.jsx("ul",{ref:v,id:n,className:`zz-input-select-dropdown ${m?"open":"close"}`,style:f,"aria-hidden":!m,role:"listbox","aria-labelledby":p,children:D.map((r,d)=>t.jsx("li",{role:"presentation",children:t.jsx("button",{id:`${n}-${d}`,role:"option","aria-selected":r===u,tabIndex:-1,className:["zz-input-select-option",r===u&&"selected",m&&d===E&&"active"].filter(Boolean).join(" "),onClick:()=>l(r),type:"button",children:r})},r))}),document.body):null}),q="Selecione uma opção",V=({options:s,label:n,error:p=!1,textError:E,errorMessage:D,disabled:u=!1,onChange:l,value:m,name:c,"aria-label":v})=>{const y=E??D,{uid:f,isOpen:x,activeIndex:r,selectedOption:d,dropdownRef:g,triggerRef:w,panelRef:C,open:b,close:k,selectOption:z,handleKeyDown:W}=Q({options:s,value:m,disabled:u,onChange:l}),o=n?`${f}-label`:void 0,e=`${f}-error`,i=`${f}-list`;return t.jsxs("div",{className:"zz-input-select-root",ref:g,children:[n&&t.jsx("label",{id:o,className:"input-select-label",htmlFor:f,children:n}),t.jsxs("div",{className:"input-select",children:[t.jsxs("button",{id:f,ref:w,type:"button",className:U(!!d,p,u),role:"combobox","aria-haspopup":"listbox","aria-expanded":x,"aria-controls":i,"aria-activedescendant":x&&r>=0?`${i}-${r}`:void 0,"aria-invalid":p||void 0,"aria-labelledby":o,"aria-label":n?void 0:v??q,"aria-describedby":p&&y?e:void 0,disabled:u,onClick:x?k:b,onKeyDown:W,children:[t.jsx("span",{className:d?"":"input-select-placeholder",children:d??n??q}),t.jsx(G,{icon:"keyboard_arrow_down",size:"sm"})]}),c&&t.jsx("input",{type:"hidden",name:c,value:d??"",disabled:u}),t.jsx(X,{ref:C,id:i,labelId:o,activeIndex:r,isOpen:x,options:s,selected:d,onSelect:z,triggerRef:w})]}),p&&y&&t.jsx("p",{id:e,className:"input-select-error-message",role:"alert",children:y})]})},ie={title:"Components/InputSelect",component:V,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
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
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10073"}},argTypes:{label:{control:"text",description:"Label exibido acima do campo. Associado ao trigger via `aria-labelledby`.",table:{type:{summary:"string"}}},options:{control:"object",description:"Array de strings com as opções disponíveis no dropdown.",table:{type:{summary:"string[]"}}},value:{control:"text",description:"Valor controlado externamente. Quando fornecido, sincroniza o estado interno com esta opção.",table:{type:{summary:"string"}}},disabled:{control:"boolean",description:"Desativa o campo e impede a abertura do dropdown.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},error:{control:"boolean",description:"Renderiza o campo em estado de erro. Exibe `textError`.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},textError:{control:"text",description:"Mensagem de validação exibida abaixo do campo quando `error` é `true`.",table:{type:{summary:"string"}}},onChange:{action:"onChange",description:"Callback disparado quando o usuário seleciona uma opção.",table:{type:{summary:"(value: string) => void"}}}},decorators:[s=>t.jsx("div",{style:{minWidth:"280px",minHeight:"300px"},children:t.jsx(s,{})})]},P=["Brasil","Estados Unidos","Portugal","Alemanha","Japão"],Y=["Product Designer","Engenheiro de Software","Gerente de Produto","Analista de Dados","DevOps"],R={name:"Default",args:{label:"País",options:P,onChange:()=>{}}},j={name:"Com valor pré-selecionado",args:{label:"País",options:P,value:"Brasil",onChange:()=>{}}},A={name:"Estado — erro",args:{label:"País",options:P,error:!0,textError:"Selecione um país válido.",onChange:()=>{}}},I={name:"Estado — desabilitado",args:{label:"País",options:P,disabled:!0,onChange:()=>{}}},M={name:"Estado — desabilitado (com valor)",args:{label:"País",options:P,value:"Brasil",disabled:!0,onChange:()=>{}}},B={name:"Controlado — com estado externo",render:()=>{const[s,n]=a.useState("");return t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[t.jsx(V,{label:"Cargo",options:Y,value:s,onChange:n}),t.jsxs("small",{children:["Selecionado: ",t.jsx("strong",{children:s||"nenhum"})]})]})}},O={name:"Lista longa (scroll)",args:{label:"Framework",options:["React","Vue","Angular","Svelte","SolidJS","Qwik","Astro","Remix","Next.js","Nuxt","SvelteKit","Ember","Backbone","Preact"],onChange:()=>{}}},T={name:"Mobile — bottom sheet (≤ 490px)",globals:{viewport:{value:"mobile5",isRotated:!1}},args:{label:"País",options:P,onChange:()=>{}}},L={name:"Contexto real — formulário de endereço",render:()=>{const[s,n]=a.useState(""),[p,E]=a.useState(!1),[D,u]=a.useState(!1),l=()=>{if(!s){E(!0);return}E(!1),u(!0)};return t.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",minWidth:"280px"},children:[t.jsx(V,{label:"Estado",options:["AC","AM","BA","CE","DF","ES","GO","MA","MG","MS","MT","PA","PB","PE","PI","PR","RJ","RN","RO","RR","RS","SC","SE","SP","TO"],value:s,error:p,textError:"Selecione um estado.",onChange:m=>{n(m),E(!1),u(!1)}}),t.jsx("div",{style:{width:"fit-content"},children:t.jsx($,{onClick:l,children:"Continuar"})}),D&&t.jsxs("small",{children:["Estado selecionado: ",t.jsx("strong",{children:s})]})]})}},le=["Default","WithValue","WithError","Disabled","DisabledWithValue","Controlled","LongList","MobileBottomSheet","InAddressForm"];R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    label: "País",
    options: paises,
    onChange: () => {}
  }
}`,...R.parameters?.docs?.source},description:{story:`Campo de seleção padrão sem valor pré-selecionado.\r
Clique para abrir o dropdown. Use os Controls para explorar todas as props.`,...R.parameters?.docs?.description}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Com valor pré-selecionado",
  args: {
    label: "País",
    options: paises,
    value: "Brasil",
    onChange: () => {}
  }
}`,...j.parameters?.docs?.source},description:{story:"Campo inicializado com um valor pré-selecionado via prop `value`.\r\nO trigger exibe o valor selecionado na cor padrão (não placeholder).",...j.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Estado — erro",
  args: {
    label: "País",
    options: paises,
    error: true,
    textError: "Selecione um país válido.",
    onChange: () => {}
  }
}`,...A.parameters?.docs?.source},description:{story:`Estado de erro — campo desativado com borda e fundo de atenção.\r
A mensagem de validação é exibida abaixo do campo.`,...A.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    label: "País",
    options: paises,
    disabled: true,
    onChange: () => {}
  }
}`,...I.parameters?.docs?.source},description:{story:`Estado desabilitado — campo inativo com opacidade reduzida.\r
Nenhuma interação é possível.`,...I.parameters?.docs?.description}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado (com valor)",
  args: {
    label: "País",
    options: paises,
    value: "Brasil",
    disabled: true,
    onChange: () => {}
  }
}`,...M.parameters?.docs?.source},description:{story:`Estado desabilitado com valor pré-selecionado.\r
Use para exibir uma seleção que não pode ser alterada no contexto atual.`,...M.parameters?.docs?.description}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:"Campo controlado com estado externo via `useState`.\r\nO valor selecionado é exibido em tempo real abaixo do campo.",...B.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Lista longa (scroll)",
  args: {
    label: "Framework",
    options: ["React", "Vue", "Angular", "Svelte", "SolidJS", "Qwik", "Astro", "Remix", "Next.js", "Nuxt", "SvelteKit", "Ember", "Backbone", "Preact"],
    onChange: () => {}
  }
}`,...O.parameters?.docs?.source},description:{story:"Dropdown com muitas opções — valida o scroll interno da lista.\r\nO painel tem `max-height: 240px` e rola quando há mais opções do que cabem.",...O.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`Comportamento mobile (≤ 490px) — o dropdown sobe como bottom sheet\r
ancorado à viewport com alvos de toque maiores (48px de altura mínima).`,...T.parameters?.docs?.description}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source},description:{story:`Seleção em formulário de endereço.\r
Demonstra o uso do InputSelect com validação ao submeter sem seleção.`,...L.parameters?.docs?.description}}};export{B as Controlled,R as Default,I as Disabled,M as DisabledWithValue,L as InAddressForm,O as LongList,T as MobileBottomSheet,A as WithError,j as WithValue,le as __namedExportsOrder,ie as default};
