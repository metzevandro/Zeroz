import{r as t,j as r}from"./iframe-adQB1mLF.js";import"./preload-helper-PPVm8Dsz.js";function B({value:e="",onChange:a}){const[o,s]=t.useState(e),n=t.useRef(null);t.useEffect(()=>{s(e)},[e]);const i=t.useCallback(h=>{s(h.target.value),a?.(h)},[a]),l=t.useCallback(()=>{n.current?.focus()},[]);return{internalValue:o,textareaRef:n,handleChange:i,handleContainerClick:l}}function I(e,a){return["text-area",...[e&&"disabled",a&&!e&&"error"].filter(Boolean)].join(" ")}const d=t.forwardRef(({label:e,placeholder:a,value:o="",disabled:s=!1,error:n=!1,errorText:i="",textError:l,onChange:h,...C},S)=>{const{internalValue:D,textareaRef:b,handleChange:j,handleContainerClick:V}=B({value:o,onChange:h});t.useImperativeHandle(S,()=>b.current,[b]);const A=t.useId(),f=C.id??A,T=`${f}-error`,F=l??i,q=I(s,n),y=n&&!s;return r.jsxs("div",{className:"zz-text-area-root",children:[e&&r.jsx("label",{className:"text-area-label",htmlFor:f,children:e}),r.jsx("div",{className:q,onClick:V,children:r.jsx("textarea",{ref:b,id:f,placeholder:a,disabled:s,value:D,onChange:j,"aria-invalid":y,"aria-describedby":y?T:void 0,...C})}),y&&r.jsx("p",{id:T,className:"description",role:"alert",children:F})]})});d.displayName="TextArea";const w={title:"Components/TextArea",component:d,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
O **TextArea** é um campo de texto multilinha para entrada de conteúdo extenso.

Suporta estados de erro e desabilitado, é redimensionável verticalmente
e mantém sincronização com um valor controlado externamente.

O container externo é focável via teclado (\`tabIndex={0}\`) e delega
o foco ao \`<textarea>\` interno ao receber \`Enter\` ou \`Space\`.

> **Estado de erro vs. desabilitado:** quando \`disabled\` é \`true\`,
> o estado de erro é ignorado visualmente — o campo desabilitado tem prioridade.

### Quando usar
- Coleta de textos longos: descrições, comentários, observações
- Formulários que requerem mais de uma linha de texto

### Quando não usar
- Inputs de linha única — use \`Input\`
- Conteúdo somente leitura — considere um elemento de texto simples
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=435-10072"}},argTypes:{label:{control:"text",description:"Texto do label exibido acima do campo.",table:{type:{summary:"string"}}},placeholder:{control:"text",description:"Texto exibido dentro do campo quando está vazio.",table:{type:{summary:"string"}}},value:{control:"text",description:"Valor controlado externamente.",table:{defaultValue:{summary:'""'},type:{summary:"string"}}},disabled:{control:"boolean",description:"Desativa o campo e bloqueia toda interação.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},error:{control:"boolean",description:"Ativa o estado de erro. Ignorado visualmente quando `disabled` é `true`.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},errorText:{control:"text",description:"Mensagem de erro exibida abaixo do campo quando `error` é `true` e `disabled` é `false`.",table:{defaultValue:{summary:'""'},type:{summary:"string"}}},onChange:{action:"onChange",description:"Callback disparado ao alterar o valor do campo.",table:{type:{summary:"React.ChangeEventHandler<HTMLTextAreaElement>"}}}},args:{label:"Descrição",placeholder:"Digite aqui...",disabled:!1,error:!1,errorText:"Mensagem de erro"},decorators:[e=>r.jsx("div",{style:{maxWidth:"480px"},children:r.jsx(e,{})})]},c={name:"Default"},m={name:"Estado — desabilitado",args:{disabled:!0}},u={name:"Estado — erro",args:{error:!0,errorText:"Este campo é obrigatório."}},x={name:"Estado — desabilitado (erro ignorado)",args:{disabled:!0,error:!0,errorText:"Este campo é obrigatório."}},p={name:"Controlado — com contador de caracteres",render:e=>{const[a,o]=t.useState("Valor inicial");return r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-nano)"},children:[r.jsx(d,{...e,value:a,onChange:n=>o(n.target.value)}),r.jsxs("small",{style:{alignSelf:"flex-end"},children:[a.length," / ",200]})]})}},g={name:"Controlado — validação no blur",render:e=>{const[a,o]=t.useState(!1),[s,n]=t.useState("");return r.jsx(d,{...e,value:s,error:a,errorText:"Campo obrigatório.",onChange:i=>{n(i.target.value),a&&o(!1)},onBlur:()=>o(s.trim().length===0)})}},v={name:"Contexto real — formulário de avaliação",render:()=>{const[e,a]=t.useState(""),[o,s]=t.useState(!1),n=300,i=20;return r.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",maxWidth:"480px"},children:[r.jsx(d,{label:"Sua avaliação",placeholder:"Descreva sua experiência em pelo menos 20 caracteres...",value:e,error:o,errorText:`Mínimo de ${i} caracteres.`,onChange:l=>{l.target.value.length<=n&&a(l.target.value),o&&l.target.value.length>=i&&s(!1)},onBlur:()=>s(e.trim().length<i&&e.length>0)}),r.jsxs("div",{style:{display:"flex",justifyContent:"space-between"},children:[r.jsx("small",{children:o?"":e.length>=i?"✓ Mínimo atingido":`Mínimo: ${i} caracteres`}),r.jsxs("small",{children:[e.length," / ",n]})]})]})}},E={name:"Contexto real — observações de pedido",render:()=>{const[e,a]=t.useState("");return r.jsx(d,{label:"Observações",placeholder:"Ex: Entregar somente em dias úteis das 9h às 18h...",value:e,onChange:o=>a(o.target.value)})}},z=["Default","Disabled","WithError","DisabledWithError","Controlled","WithBlurValidation","ReviewForm","OrderNotes"];c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Default"
}`,...c.parameters?.docs?.source},description:{story:`Estado base do campo sem nenhuma prop adicional.\r
Use os Controls para explorar todas as combinações disponíveis.`,...c.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    disabled: true
  }
}`,...m.parameters?.docs?.source},description:{story:"Estado desabilitado — campo inativo com opacidade reduzida.\r\nBloqueia toda interação e aplica fundo `--s-color-fill-disable`.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Estado — erro",
  args: {
    error: true,
    errorText: "Este campo é obrigatório."
  }
}`,...u.parameters?.docs?.source},description:{story:'Estado de erro — borda e fundo na cor de atenção com mensagem abaixo.\r\nA mensagem é acessível via `role="alert"` e `aria-describedby`.',...u.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado (erro ignorado)",
  args: {
    disabled: true,
    error: true,
    errorText: "Este campo é obrigatório."
  }
}`,...x.parameters?.docs?.source},description:{story:"Campo desabilitado com `error: true` — o estado de erro é ignorado.\r\n`disabled` tem prioridade visual sobre `error`.",...x.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Controlado — com contador de caracteres",
  render: args => {
    const [text, setText] = useState("Valor inicial");
    const limit = 200;
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-nano)"
    }}>\r
        <TextArea {...args} value={text} onChange={e => setText(e.target.value)} />\r
        <small style={{
        alignSelf: "flex-end"
      }}>\r
          {text.length} / {limit}\r
        </small>\r
      </div>;
  }
}`,...p.parameters?.docs?.source},description:{story:"Campo controlado externamente via `value` + `onChange`.\r\nO contador de caracteres é atualizado em tempo real.",...p.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Controlado — validação no blur",
  render: args => {
    const [error, setError] = useState(false);
    const [value, setValue] = useState("");
    return <TextArea {...args} value={value} error={error} errorText="Campo obrigatório." onChange={e => {
      setValue(e.target.value);
      if (error) setError(false);
    }} onBlur={() => setError(value.trim().length === 0)} />;
  }
}`,...g.parameters?.docs?.source},description:{story:"Validação ao sair do campo (`onBlur`).\r\nO estado de erro é ativado quando o campo perde o foco vazio,\r\ne desativado assim que o usuário começa a digitar.",...g.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — formulário de avaliação",
  render: () => {
    const [text, setText] = useState("");
    const [error, setError] = useState(false);
    const limit = 300;
    const minLength = 20;
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)",
      maxWidth: "480px"
    }}>\r
        <TextArea label="Sua avaliação" placeholder="Descreva sua experiência em pelo menos 20 caracteres..." value={text} error={error} errorText={\`Mínimo de \${minLength} caracteres.\`} onChange={e => {
        if (e.target.value.length <= limit) setText(e.target.value);
        if (error && e.target.value.length >= minLength) setError(false);
      }} onBlur={() => setError(text.trim().length < minLength && text.length > 0)} />\r
        <div style={{
        display: "flex",
        justifyContent: "space-between"
      }}>\r
          <small>\r
            {error ? "" : text.length >= minLength ? "✓ Mínimo atingido" : \`Mínimo: \${minLength} caracteres\`}\r
          </small>\r
          <small>\r
            {text.length} / {limit}\r
          </small>\r
        </div>\r
      </div>;
  }
}`,...v.parameters?.docs?.source},description:{story:`Campo de comentário em formulário de avaliação.\r
Demonstra o uso com limit de caracteres e validação de conteúdo mínimo.`,...v.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — observações de pedido",
  render: () => {
    const [notes, setNotes] = useState("");
    return <TextArea label="Observações" placeholder="Ex: Entregar somente em dias úteis das 9h às 18h..." value={notes} onChange={e => setNotes(e.target.value)} />;
  }
}`,...E.parameters?.docs?.source},description:{story:`Campo de observações em formulário de pedido.\r
Demonstra o uso sem validação — puramente opcional.`,...E.parameters?.docs?.description}}};export{p as Controlled,c as Default,m as Disabled,x as DisabledWithError,E as OrderNotes,v as ReviewForm,g as WithBlurValidation,u as WithError,z as __namedExportsOrder,w as default};
