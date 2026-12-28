import{r as i,j as a}from"./iframe-CJ-C3lLC.js";import{I as R}from"./Icon-gu2B_zND.js";import{B}from"./Button-B1IQjmwM.js";import"./preload-helper-PPVm8Dsz.js";import"./Loading-BgaIwxnD.js";import"./Skeleton-DgSfVPn6.js";function O(e,o,n){return n!==void 0&&e>n?n:o!==void 0&&e<o?o:e}function Q(e){if(e==="")return;const o=parseInt(e,10);return isNaN(o)?void 0:o}function M(e){return e!==void 0?e:void 0}const w=e=>e===void 0?"":String(e);function L({min:e,max:o,value:n,onChange:c}){const z=`input-number-${i.useId()}`,[d,m]=i.useState(()=>w(n??M(e))),u=i.useRef(n??M(e)),j=i.useRef(n);i.useEffect(()=>{const r=n===void 0&&j.current!==void 0;j.current=n,!(n===void 0&&!r)&&(u.current=n,m(w(n)))},[n]);const p=r=>{r!==u.current&&(u.current=r,c?.(r))},N=()=>{const r=Q(d);if(r===void 0)return;const t=O(r,e,o);m(w(t)),p(t)},x=r=>{const t=Q(d)??u.current??e??0,s=O(t+r,e,o);m(w(s)),p(s)};return{uid:z,text:d,increment:()=>x(1),decrement:()=>x(-1),handleInputChange:r=>{const t=r.target.value;m(t);const s=Q(t);s===void 0?p(void 0):O(s,e,o)===s&&p(s)},handleKeyDown:r=>{r.key==="Enter"&&N()},commit:N}}const l=({max:e,min:o,placeholder:n,disabled:c=!1,label:V,onChange:z,error:d=!1,textError:m,value:u,decrementLabel:j="Diminuir",incrementLabel:p="Aumentar"})=>{const[N,x]=i.useState(!1),{uid:v,text:F,increment:r,decrement:t,handleInputChange:s,handleKeyDown:T,commit:k}=L({min:o,max:e,value:u,onChange:z});return a.jsxs("div",{className:"zz-input-number-root",children:[V&&a.jsx("label",{className:"input-number-label",htmlFor:v,children:V}),a.jsxs("div",{className:`input-number ${c?"disabled":""}`,children:[a.jsx("button",{type:"button",disabled:c,className:"subtract",onClick:t,"aria-label":j,children:a.jsx(R,{size:"md",icon:"remove"})}),a.jsx("input",{id:v,className:`input ${d?"error":""}`,type:"number",inputMode:"numeric","aria-invalid":d||void 0,"aria-describedby":d&&m?`${v}-error`:void 0,placeholder:n,value:F,max:e,min:o,disabled:c,onChange:s,onKeyDown:T,onBlur:k,style:{borderRight:N?"var(--s-border-width-hairline) solid var(--s-color-border-control-hover)":""}}),a.jsx("button",{type:"button",disabled:c,className:"add",onClick:r,"aria-label":p,onMouseEnter:()=>x(!0),onMouseLeave:()=>x(!1),children:a.jsx(R,{size:"md",icon:"add"})})]}),d&&a.jsx("div",{id:`${v}-error`,className:"textError",role:"alert",children:m})]})},H={title:"Components/InputNumber",component:l,tags:["autodocs"],parameters:{layout:"padded",design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=1365-11217"},docs:{description:{component:'\n**InputNumber** é um input numérico com botões de incremento e decremento.\n\nOs valores são automaticamente limitados ao intervalo `[min, max]` em toda\ninteração — ao clicar nos botões, ao digitar ou ao colar um número.\nO `onChange` recebe `number | undefined` — sem necessidade de `parseInt` no lado do consumidor.\n\nA label é associada ao `<input>` via `htmlFor` / `id` gerado por `useId`\n(WCAG 2.1 SC 1.3.1).\n\n### Quando usar\n- Seletor de quantidade (itens no carrinho, número de passageiros)\n- Configurações numéricas com limites definidos (tamanho de fonte, timeout, paginação)\n- Qualquer campo onde apenas números inteiros são válidos\n\n### Quando **não** usar\n- Quando o valor aceita decimais → use `Input type="number"` com step fracionário\n- Quando o intervalo é muito amplo e a precisão é crítica → use um `Input` numérico simples\n- Quando as opções são discretas e nomeadas → use `InputSelect`\n\n### Boas práticas\n- Sempre defina `min` e `max` para comunicar o intervalo válido ao usuário\n- Use `label` para acessibilidade — não dependa apenas de `placeholder`\n- Use `value` + `onChange` para uso controlado dentro de formulários\n- Trate `undefined` no `onChange` — significa que o campo foi apagado\n        '}}},argTypes:{label:{control:"text",description:"Label exibida acima do input, associada via `htmlFor` / `id`.",table:{type:{summary:"string"}}},min:{control:"number",description:"Valor mínimo permitido (inclusivo).",table:{type:{summary:"number"}}},max:{control:"number",description:"Valor máximo permitido (inclusivo).",table:{type:{summary:"number"}}},placeholder:{control:"text",description:"Texto exibido no input quando o valor está vazio.",table:{type:{summary:"string"}}},disabled:{control:"boolean",description:"Desabilita o input e ambos os botões.",table:{type:{summary:"boolean"},defaultValue:{summary:"false"}}},error:{control:"boolean",description:"Renderiza o input com estilo de erro.",table:{type:{summary:"boolean"},defaultValue:{summary:"false"}}},textError:{control:"text",description:"Mensagem de validação exibida abaixo quando `error=true`.",table:{type:{summary:"string"}}},value:{control:"number",description:"Valor controlado externamente.",table:{type:{summary:"number"}}},onChange:{action:"onChange",description:"Disparado a cada mudança de valor. Recebe `number | undefined` — `undefined` quando o campo é apagado.",table:{type:{summary:"(value: number | undefined) => void"}}}}},b={name:"Default",args:{label:"Quantidade"}},g={name:"With min / max (1–10)",args:{label:"Itens",min:1,max:10},parameters:{docs:{description:{story:"O botão `−` fica desabilitado em `min=1` e o botão `+` em `max=10`. O valor inicial é `min` quando nenhum `value` é passado."}}}},f={name:"Negative range (min=-10, max=10)",args:{label:"Offset de temperatura",min:-10,max:10},parameters:{docs:{description:{story:"O valor inicial é `min` (-10). O clamping funciona normalmente para valores negativos."}}}},y={name:"Without min / max",args:{label:"Valor livre",placeholder:"—"},parameters:{docs:{description:{story:"Sem `min` / `max`, o clamping é desativado e o valor inicial é `undefined` (campo vazio com placeholder)."}}}},h={name:"At minimum value",args:{label:"No mínimo",min:0,max:10,value:0},parameters:{docs:{description:{story:"Quando `value === min`, o botão de decremento fica `disabled`. O botão de incremento continua ativo."}}}},E={name:"At maximum value",args:{label:"No máximo",min:0,max:10,value:10},parameters:{docs:{description:{story:"Quando `value === max`, o botão de incremento fica `disabled`. O botão de decremento continua ativo."}}}},C={name:"Disabled",args:{label:"Quantidade (indisponível)",min:1,max:10,value:5,disabled:!0},parameters:{docs:{description:{story:"A prop `disabled` é propagada para o `<input>` e para ambos os `<button>`s nativos. A classe `.disabled` no container aplica `opacity: 0.64` e `background-color` do token de desabilitado."}}}},D={name:"Error state",args:{label:"Quantidade",error:!0,textError:"O valor deve ser pelo menos 1."},parameters:{docs:{description:{story:"A classe `.error` no `<input>` aplica `background-color: --s-color-fill-warning-light` e `border-color: --s-color-border-warning`. A mensagem abaixo usa `--s-color-content-warning`."}}}},A={name:"Required field validation",render:()=>{const[e,o]=i.useState(1),n=e===void 0;return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[a.jsx(l,{label:"Quantidade mínima",min:1,max:99,value:e,error:n,textError:"Campo obrigatório. Informe um valor entre 1 e 99.",onChange:o}),!n&&a.jsxs("p",{style:{fontSize:"12px",color:"var(--s-color-content-default)",margin:0},children:["Valor atual: ",e]})]})},parameters:{docs:{description:{story:"O erro é ativado somente quando o campo é apagado (`value === undefined`). Apague o campo manualmente para ver o estado de erro."}}}},S={name:"Controlled (with state)",render:()=>{const[e,o]=i.useState(1);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[a.jsx(l,{label:"Quantidade",min:1,max:99,value:e,onChange:o}),a.jsxs("p",{style:{fontSize:"12px",color:"var(--s-color-content-default)",margin:0},children:["Valor atual: ",a.jsx("strong",{children:e??"vazio (undefined)"})]})]})},parameters:{docs:{description:{story:"`value` e `onChange` trabalham diretamente com `number | undefined`. Apague o campo para ver `undefined` no log."}}}},I={name:"Controlled reset",render:()=>{const[o,n]=i.useState(1);return a.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[a.jsx(l,{label:"Quantidade",min:1,max:50,value:o,onChange:n}),a.jsxs("div",{style:{display:"flex",gap:"8px"},children:[a.jsxs(B,{style:{width:"fit-content"},size:"sm",variant:"secondary",onClick:()=>n(1),children:["Resetar para ",1]}),a.jsx(B,{style:{width:"fit-content"},size:"sm",variant:"warning",onClick:()=>n(void 0),children:"Limpar campo"})]}),a.jsxs("small",{children:["Valor: ",a.jsx("strong",{children:o??"undefined"})]})]})},parameters:{docs:{description:{story:'Usando `Button` do Zeroz para resetar (`variant="secondary"`) ou limpar (`variant="warning"`) o valor externamente. Demonstra que o componente sincroniza via `useEffect` quando `value` muda.'}}}},q={name:"Multiple independent steppers",render:()=>a.jsxs("div",{style:{display:"flex",gap:"24px",flexWrap:"wrap"},children:[a.jsx(l,{label:"Adultos",min:0,max:10}),a.jsx(l,{label:"Crianças",min:0,max:10}),a.jsx(l,{label:"Bebês",min:0,max:5})]}),parameters:{docs:{description:{story:"Cada instância gera seu próprio `id` via `useId()`, garantindo que os `htmlFor` das labels apontem para o input correto mesmo com múltiplos steppers na mesma página."}}}},_=["Default","WithBounds","NegativeRange","NoBounds","AtMinimum","AtMaximum","Disabled","WithError","RequiredValidation","Controlled","ControlledReset","MultipleSteppers"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    label: "Quantidade"
  }
}`,...b.parameters?.docs?.source},description:{story:`Estado base: stepper sem limites definidos.\r
Todos os args ficam disponíveis no painel Controls.`,...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "With min / max (1–10)",
  args: {
    label: "Itens",
    min: 1,
    max: 10
  },
  parameters: {
    docs: {
      description: {
        story: "O botão \`−\` fica desabilitado em \`min=1\` e o botão \`+\` em \`max=10\`. O valor inicial é \`min\` quando nenhum \`value\` é passado."
      }
    }
  }
}`,...g.parameters?.docs?.source},description:{story:"Intervalo de 1 a 10 — os botões são bloqueados ao atingir os extremos.\r\nO valor inicial é `min` (1) quando nenhum `value` é fornecido.",...g.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Negative range (min=-10, max=10)",
  args: {
    label: "Offset de temperatura",
    min: -10,
    max: 10
  },
  parameters: {
    docs: {
      description: {
        story: "O valor inicial é \`min\` (-10). O clamping funciona normalmente para valores negativos."
      }
    }
  }
}`,...f.parameters?.docs?.source},description:{story:"Intervalo negativo — demonstra que `min` e `max` aceitam valores negativos.\r\nÚtil para offsets, temperaturas ou ajustes relativos.",...f.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Without min / max",
  args: {
    label: "Valor livre",
    placeholder: "—"
  },
  parameters: {
    docs: {
      description: {
        story: "Sem \`min\` / \`max\`, o clamping é desativado e o valor inicial é \`undefined\` (campo vazio com placeholder)."
      }
    }
  }
}`,...y.parameters?.docs?.source},description:{story:`Sem limites definidos — o stepper aceita qualquer inteiro positivo ou negativo.\r
Use apenas quando não houver restrição semântica no domínio.`,...y.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "At minimum value",
  args: {
    label: "No mínimo",
    min: 0,
    max: 10,
    value: 0
  },
  parameters: {
    docs: {
      description: {
        story: "Quando \`value === min\`, o botão de decremento fica \`disabled\`. O botão de incremento continua ativo."
      }
    }
  }
}`,...h.parameters?.docs?.source},description:{story:"Valor no mínimo — botão `−` bloqueado visualmente.",...h.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "At maximum value",
  args: {
    label: "No máximo",
    min: 0,
    max: 10,
    value: 10
  },
  parameters: {
    docs: {
      description: {
        story: "Quando \`value === max\`, o botão de incremento fica \`disabled\`. O botão de decremento continua ativo."
      }
    }
  }
}`,...E.parameters?.docs?.source},description:{story:"Valor no máximo — botão `+` bloqueado visualmente.",...E.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Disabled",
  args: {
    label: "Quantidade (indisponível)",
    min: 1,
    max: 10,
    value: 5,
    disabled: true
  },
  parameters: {
    docs: {
      description: {
        story: "A prop \`disabled\` é propagada para o \`<input>\` e para ambos os \`<button>\`s nativos. A classe \`.disabled\` no container aplica \`opacity: 0.64\` e \`background-color\` do token de desabilitado."
      }
    }
  }
}`,...C.parameters?.docs?.source},description:{story:"Estado desabilitado — input e ambos os botões bloqueados.\r\nO componente aplica a classe `.disabled` e opacidade 0.64 ao container.",...C.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Error state",
  args: {
    label: "Quantidade",
    error: true,
    textError: "O valor deve ser pelo menos 1."
  },
  parameters: {
    docs: {
      description: {
        story: "A classe \`.error\` no \`<input>\` aplica \`background-color: --s-color-fill-warning-light\` e \`border-color: --s-color-border-warning\`. A mensagem abaixo usa \`--s-color-content-warning\`."
      }
    }
  }
}`,...D.parameters?.docs?.source},description:{story:"Estado de erro com mensagem — input com fundo `warning-light`,\r\nborda `warning` e texto de erro abaixo.",...D.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Required field validation",
  render: () => {
    const [value, setValue] = useState<number | undefined>(1);
    const isEmpty = value === undefined;
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    }}>\r
        <InputNumber label="Quantidade mínima" min={1} max={99} value={value} error={isEmpty} textError="Campo obrigatório. Informe um valor entre 1 e 99." onChange={setValue} />\r
        {!isEmpty && <p style={{
        fontSize: "12px",
        color: "var(--s-color-content-default)",
        margin: 0
      }}>\r
            Valor atual: {value}\r
          </p>}\r
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "O erro é ativado somente quando o campo é apagado (\`value === undefined\`). Apague o campo manualmente para ver o estado de erro."
      }
    }
  }
}`,...A.parameters?.docs?.source},description:{story:"Validação de campo obrigatório — o erro aparece somente após o usuário\r\napagar o valor (campo fica `undefined`).",...A.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Controlled (with state)",
  render: () => {
    const [qty, setQty] = useState<number | undefined>(1);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    }}>\r
        <InputNumber label="Quantidade" min={1} max={99} value={qty} onChange={setQty} />\r
        <p style={{
        fontSize: "12px",
        color: "var(--s-color-content-default)",
        margin: 0
      }}>\r
          Valor atual: <strong>{qty ?? "vazio (undefined)"}</strong>\r
        </p>\r
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "\`value\` e \`onChange\` trabalham diretamente com \`number | undefined\`. Apague o campo para ver \`undefined\` no log."
      }
    }
  }
}`,...S.parameters?.docs?.source},description:{story:"Modo controlado com `useState` — `value` e `onChange` usam `number | undefined`\r\nsem necessidade de conversão de string no consumidor.",...S.parameters?.docs?.description}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Controlled reset",
  render: () => {
    const DEFAULT = 1;
    const [value, setValue] = useState<number | undefined>(DEFAULT);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "16px"
    }}>\r
        <InputNumber label="Quantidade" min={1} max={50} value={value} onChange={setValue} />\r
        <div style={{
        display: "flex",
        gap: "8px"
      }}>\r
          <Button style={{
          width: "fit-content"
        }} size="sm" variant="secondary" onClick={() => setValue(DEFAULT)}>\r
            Resetar para {DEFAULT}\r
          </Button>\r
          <Button style={{
          width: "fit-content"
        }} size="sm" variant="warning" onClick={() => setValue(undefined)}>\r
            Limpar campo\r
          </Button>\r
        </div>\r
        <small>\r
          Valor: <strong>{value ?? "undefined"}</strong>\r
        </small>\r
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: 'Usando \`Button\` do Zeroz para resetar (\`variant="secondary"\`) ou limpar (\`variant="warning"\`) o valor externamente. Demonstra que o componente sincroniza via \`useEffect\` quando \`value\` muda.'
      }
    }
  }
}`,...I.parameters?.docs?.source},description:{story:"Reset controlado via `Button` do Zeroz — demonstra como resetar o valor\r\nprogramaticamente a partir de um botão externo.",...I.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "Multiple independent steppers",
  render: () => <div style={{
    display: "flex",
    gap: "24px",
    flexWrap: "wrap"
  }}>\r
      <InputNumber label="Adultos" min={0} max={10} />\r
      <InputNumber label="Crianças" min={0} max={10} />\r
      <InputNumber label="Bebês" min={0} max={5} />\r
    </div>,
  parameters: {
    docs: {
      description: {
        story: "Cada instância gera seu próprio \`id\` via \`useId()\`, garantindo que os \`htmlFor\` das labels apontem para o input correto mesmo com múltiplos steppers na mesma página."
      }
    }
  }
}`,...q.parameters?.docs?.source},description:{story:"Múltiplos steppers independentes — cada instância tem seu próprio `id`\r\ngerado pelo `useId` do React, sem conflitos de DOM.",...q.parameters?.docs?.description}}};export{E as AtMaximum,h as AtMinimum,S as Controlled,I as ControlledReset,b as Default,C as Disabled,q as MultipleSteppers,f as NegativeRange,y as NoBounds,A as RequiredValidation,g as WithBounds,D as WithError,_ as __namedExportsOrder,H as default};
