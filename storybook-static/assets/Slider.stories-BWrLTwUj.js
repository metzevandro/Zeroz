import{r as s,j as o}from"./iframe-CJ-C3lLC.js";import"./preload-helper-PPVm8Dsz.js";function R(a){const[e,n]=String(a).split("e-");return(e.split(".")[1]?.length??0)+Number(n??0)}function j(a,e,n){return Math.min(n,Math.max(e,a))}function F(a,e,n,t){if(!(e>0))return j(a,n,t);const i=n+Math.round((a-n)/e)*e,c=Math.max(R(e),R(n));return j(Number(i.toFixed(c)),n,t)}function z(a,e,n){return n===e?0:j((a-e)/(n-e)*100,0,100)}function M(a,e,n,t,i){const p=j((a-e.left)/e.width,0,1)*(i-t)+t;return F(p,n,t,i)}const B=10;function T({value:a,step:e,min:n,max:t,onChange:i}){const c=s.useRef(null),p=s.useRef(null),x=s.useRef(!1),[v,w]=s.useState(null),N=`slider-${s.useId()}`,m=r=>{r!==a&&i?.(r)},b=r=>{if(!c.current)return;const d=c.current.getBoundingClientRect();m(M(r,d,e,n,t))},q=r=>{r.button>0||(r.preventDefault(),x.current=!0,r.currentTarget.setPointerCapture?.(r.pointerId),p.current?.focus({preventScroll:!0}),b(r.clientX))},O=r=>{x.current&&b(r.clientX)},P=()=>{x.current=!1},I=r=>{const d={ArrowLeft:a-e,ArrowDown:a-e,ArrowRight:a+e,ArrowUp:a+e,PageDown:a-e*B,PageUp:a+e*B,Home:n,End:t};r.key in d&&(r.preventDefault(),m(F(d[r.key],e,n,t)))},A=r=>{w(r.target.value);const d=parseFloat(r.target.value);!isNaN(d)&&j(d,n,t)===d&&F(d,e,n,t)===d&&m(d)},u=()=>{if(v===null)return;const r=parseFloat(v);isNaN(r)||m(F(r,e,n,t)),w(null)},k=r=>{r.key==="Enter"&&u()};return{uid:N,trackRef:c,thumbRef:p,inputText:v??String(a),handlePointerDown:q,handlePointerMove:O,handlePointerEnd:P,handleKeyDown:I,handleInputChange:A,handleInputKeyDown:k,commitInput:u}}const l=({min:a,max:e,step:n,value:t,label:i,onChange:c})=>{const{uid:p,trackRef:x,thumbRef:v,inputText:w,handlePointerDown:N,handlePointerMove:m,handlePointerEnd:b,handleKeyDown:q,handleInputChange:O,handleInputKeyDown:P,commitInput:I}=T({value:t,step:n,min:a,max:e,onChange:c}),A=z(t,a,e),u=i?`${p}-label`:void 0;return o.jsxs("div",{className:"zz-slider",children:[i&&o.jsx("label",{id:u,className:"slider-label",htmlFor:p,children:i}),o.jsxs("div",{className:"slider-container",children:[o.jsx("span",{className:"slider-max-min",children:a}),o.jsx("div",{className:"slider-track-wrapper",children:o.jsxs("div",{ref:x,className:"slider-background",onPointerDown:N,onPointerMove:m,onPointerUp:b,onPointerCancel:b,children:[o.jsx("div",{className:"slider-progress-bar",style:{width:`${A}%`}}),o.jsx("div",{ref:v,className:"slider-button",role:"slider",tabIndex:0,"aria-valuenow":t,"aria-valuemin":a,"aria-valuemax":e,"aria-labelledby":u,"aria-label":u?void 0:"Controle deslizante",style:{left:`calc(${A}% - 8px)`},onKeyDown:q})]})}),o.jsx("span",{className:"slider-max-min",children:e}),o.jsx("input",{id:p,className:"slider-input",type:"number",inputMode:"decimal",min:a,max:e,step:n,value:w,"aria-label":i?void 0:"Valor",onChange:O,onKeyDown:P,onBlur:I})]})]})},H={title:"Components/Slider",component:l,tags:["autodocs"],parameters:{layout:"padded",design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=1365-11216"},docs:{description:{component:'\n**Slider** é um input de intervalo com handle customizado, barra de progresso,\nindicadores de mínimo/máximo e um input numérico auxiliar.\n\nTodas as interações — arrasto por mouse, arrasto por touch, teclas de seta e\ninput numérico direto — encaixam o valor no `step` mais próximo e o mantêm\ndentro do intervalo `[min, max]`.\n\n`value` e `onChange` trabalham diretamente com `number`, sem necessidade de\n`parseInt` no lado do consumidor.\n\n### Quando usar\n- Selecionar um valor dentro de um intervalo numérico contínuo\n- Controles de volume, brilho, opacidade ou ajustes similares\n- Casos em que tanto a entrada aproximada (arrastar) quanto a precisa (digitar) são úteis\n\n### Quando **não** usar\n- Escolha entre opções discretas nomeadas → use `Select` ou `RadioGroup`\n- Seleção de dois extremos de um intervalo → este componente não suporta handle duplo\n- Entrada de valor exato com alta precisão → use um `Input` numérico isolado\n\n### Boas práticas\n- Sempre forneça `min`, `max` e `step` — eles definem o intervalo válido\n- Use `label` para acessibilidade — ela é associada ao input numérico via `htmlFor`\n- O handle possui `role="slider"` e atributos `aria-value*` para leitores de tela\n        '}}},argTypes:{min:{control:"number",description:"Valor mínimo (inclusivo). **Obrigatório.**",table:{type:{summary:"number"}}},max:{control:"number",description:"Valor máximo (inclusivo). **Obrigatório.**",table:{type:{summary:"number"}}},step:{control:"number",description:"Incremento de cada passo. Aplicado no arrasto, clique e teclas de seta. **Obrigatório.**",table:{type:{summary:"number"}}},value:{control:"number",description:"Valor controlado atual. O componente é sempre controlado — mantenha o estado no consumidor. **Obrigatório.**",table:{type:{summary:"number"}}},label:{control:"text",description:"Label exibido acima do slider. Quando fornecido, é associado ao input numérico via `htmlFor`/`id` para acessibilidade.",table:{type:{summary:"string"}}},onChange:{action:"onChange",description:"Callback disparado em toda mudança de valor (arrasto, clique, seta, input direto). Recebe `number`.",table:{type:{summary:"(value: number) => void"}}}}},g={name:"Default",render:()=>{const[a,e]=s.useState(50);return o.jsx(l,{label:"Volume",min:0,max:100,step:1,value:a,onChange:e})}},h={name:"Stepped (step=10)",render:()=>{const[a,e]=s.useState(40);return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[o.jsx(l,{label:"Opacidade",min:0,max:100,step:10,value:a,onChange:e}),o.jsxs("small",{style:{color:"var(--s-color-content-default)"},children:["Valor atual: ",a]})]})},parameters:{docs:{description:{story:"O handle encaixa no múltiplo de `step` mais próximo a cada interação (arrasto, clique ou seta)."}}}},f={name:"Negative range (min=-50, max=50)",render:()=>{const[a,e]=s.useState(0);return o.jsx(l,{label:"Offset de temperatura",min:-50,max:50,step:5,value:a,onChange:e})},parameters:{docs:{description:{story:"Slider com intervalo negativo. O valor zero é exibido no input e o handle fica posicionado ao centro."}}}},S={name:"Fractional step (step=0.1)",render:()=>{const[a,e]=s.useState(1.5);return o.jsx(l,{label:"Zoom",min:.5,max:3,step:.1,value:a,onChange:e})},parameters:{docs:{description:{story:"Passo decimal para controles de alta precisão. O snapping continua funcionando para steps fracionários."}}}},y={name:"Without label",render:()=>{const[a,e]=s.useState(25);return o.jsx(l,{min:0,max:100,step:1,value:a,onChange:e})},parameters:{docs:{description:{story:'Quando `label` não é fornecida, o handle recebe `aria-label="Slider"` como fallback. Use apenas quando o propósito for visualmente óbvio pelo contexto.'}}}},E={name:"Settings panel (multiple sliders)",render:()=>{const[a,e]=s.useState(70),[n,t]=s.useState(50),[i,c]=s.useState(3);return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"20px",width:"360px"},children:[o.jsx(l,{label:"Volume",min:0,max:100,step:1,value:a,onChange:e}),o.jsx(l,{label:"Brilho",min:0,max:100,step:5,value:n,onChange:t}),o.jsx(l,{label:"Graves",min:-10,max:10,step:1,value:i,onChange:c})]})},parameters:{docs:{description:{story:"Múltiplos sliders independentes — cada um mantém seu próprio estado e id único gerado pelo `useId` do React."}}}},V={name:"Disabled (workaround)",render:()=>{const[a]=s.useState(60);return o.jsx("div",{style:{pointerEvents:"none",opacity:.4},children:o.jsx(l,{label:"Slider desabilitado",min:0,max:100,step:1,value:a})})},parameters:{docs:{description:{story:"O componente não possui prop `disabled` nativa. Enquanto não for adicionada, use `pointer-events: none` + `opacity` no wrapper e omita `onChange` para evitar atualizações de estado."}}}},C={name:"At minimum value",render:()=>{const[a,e]=s.useState(0);return o.jsx(l,{label:"No mínimo",min:0,max:100,step:1,value:a,onChange:e})},parameters:{docs:{description:{story:"Handle posicionado no início da trilha. Barra de progresso vazia. Seta para esquerda não deve alterar o valor."}}}},D={name:"At maximum value",render:()=>{const[a,e]=s.useState(100);return o.jsx(l,{label:"No máximo",min:0,max:100,step:1,value:a,onChange:e})},parameters:{docs:{description:{story:"Handle posicionado no fim da trilha. Barra de progresso totalmente preenchida. Seta para direita não deve alterar o valor."}}}},K=["Default","SteppedValues","NegativeRange","FractionalStep","NoLabel","SettingsPanel","Disabled","AtMinimum","AtMaximum"];g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Default",
  render: () => {
    const [val, setVal] = useState(50);
    return <Slider label="Volume" min={0} max={100} step={1} value={val} onChange={setVal} />;
  }
}`,...g.parameters?.docs?.source},description:{story:`Estado base do componente: slider de 0 a 100, passo 1, com label.\r
Representa o caso de uso mais comum (ex.: controle de volume).`,...g.parameters?.docs?.description}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Stepped (step=10)",
  render: () => {
    const [val, setVal] = useState(40);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    }}>\r
        <Slider label="Opacidade" min={0} max={100} step={10} value={val} onChange={setVal} />\r
        <small style={{
        color: "var(--s-color-content-default)"
      }}>\r
          Valor atual: {val}\r
        </small>\r
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "O handle encaixa no múltiplo de \`step\` mais próximo a cada interação (arrasto, clique ou seta)."
      }
    }
  }
}`,...h.parameters?.docs?.source},description:{story:`Passo de 10 — o handle encaixa apenas em múltiplos de 10.\r
Útil para valores percentuais com granularidade grossa, como opacidade em 10%.`,...h.parameters?.docs?.description}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Negative range (min=-50, max=50)",
  render: () => {
    const [val, setVal] = useState(0);
    return <Slider label="Offset de temperatura" min={-50} max={50} step={5} value={val} onChange={setVal} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Slider com intervalo negativo. O valor zero é exibido no input e o handle fica posicionado ao centro."
      }
    }
  }
}`,...f.parameters?.docs?.source},description:{story:"Intervalo negativo — demonstra que `min` e `max` aceitam números negativos.\r\nÚtil para offsets de temperatura, balanço de áudio, ajustes de equalização, etc.",...f.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Fractional step (step=0.1)",
  render: () => {
    const [val, setVal] = useState(1.5);
    return <Slider label="Zoom" min={0.5} max={3} step={0.1} value={val} onChange={setVal} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Passo decimal para controles de alta precisão. O snapping continua funcionando para steps fracionários."
      }
    }
  }
}`,...S.parameters?.docs?.source},description:{story:`Passo fracionário — útil para controles de precisão, como zoom ou ajuste fino.\r
O input numérico aceita valores decimais diretamente.`,...S.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Without label",
  render: () => {
    const [val, setVal] = useState(25);
    return <Slider min={0} max={100} step={1} value={val} onChange={setVal} />;
  },
  parameters: {
    docs: {
      description: {
        story: 'Quando \`label\` não é fornecida, o handle recebe \`aria-label="Slider"\` como fallback. Use apenas quando o propósito for visualmente óbvio pelo contexto.'
      }
    }
  }
}`,...y.parameters?.docs?.source},description:{story:'Sem label — o handle recebe `aria-label="Slider"` como fallback acessível.\r\nUse somente quando o contexto visual já deixar o propósito claro.',...y.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Settings panel (multiple sliders)",
  render: () => {
    const [volume, setVolume] = useState(70);
    const [brightness, setBrightness] = useState(50);
    const [bass, setBass] = useState(3);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      width: "360px"
    }}>\r
        <Slider label="Volume" min={0} max={100} step={1} value={volume} onChange={setVolume} />\r
        <Slider label="Brilho" min={0} max={100} step={5} value={brightness} onChange={setBrightness} />\r
        <Slider label="Graves" min={-10} max={10} step={1} value={bass} onChange={setBass} />\r
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "Múltiplos sliders independentes — cada um mantém seu próprio estado e id único gerado pelo \`useId\` do React."
      }
    }
  }
}`,...E.parameters?.docs?.source},description:{story:"Painel de configurações — múltiplos sliders independentes em sequência.\r\nCada instância gera seu próprio `id` via `useId`, evitando conflitos de DOM.",...E.parameters?.docs?.description}}};V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "Disabled (workaround)",
  render: () => {
    const [val] = useState(60);
    return <div style={{
      pointerEvents: "none",
      opacity: 0.4
    }}>\r
        <Slider label="Slider desabilitado" min={0} max={100} step={1} value={val} />\r
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "O componente não possui prop \`disabled\` nativa. Enquanto não for adicionada, use \`pointer-events: none\` + \`opacity\` no wrapper e omita \`onChange\` para evitar atualizações de estado."
      }
    }
  }
}`,...V.parameters?.docs?.source},description:{story:'Estado desabilitado — bloqueia visualmente e interativamente o slider.\r\n\n⚠️ O componente atual não possui a prop `disabled` nativamente.\r\nEste exemplo mostra o padrão recomendado via wrapper com\r\n`pointer-events: none` + `opacity` enquanto a prop não for implementada.\r\n\nAo implementar `disabled` nativamente, lembre-se de:\r\n- Adicionar `aria-disabled="true"` no handle\r\n- Remover `tabIndex` do handle\r\n- Adicionar `disabled` ao `<input type="number">`',...V.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "At minimum value",
  render: () => {
    const [val, setVal] = useState(0);
    return <Slider label="No mínimo" min={0} max={100} step={1} value={val} onChange={setVal} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Handle posicionado no início da trilha. Barra de progresso vazia. Seta para esquerda não deve alterar o valor."
      }
    }
  }
}`,...C.parameters?.docs?.source},description:{story:`Valor no mínimo — barra de progresso vazia, handle posicionado no início da trilha.\r
Verifique que o handle não saia da área visível do track.`,...C.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "At maximum value",
  render: () => {
    const [val, setVal] = useState(100);
    return <Slider label="No máximo" min={0} max={100} step={1} value={val} onChange={setVal} />;
  },
  parameters: {
    docs: {
      description: {
        story: "Handle posicionado no fim da trilha. Barra de progresso totalmente preenchida. Seta para direita não deve alterar o valor."
      }
    }
  }
}`,...D.parameters?.docs?.source},description:{story:`Valor no máximo — barra de progresso completamente preenchida, handle no fim da trilha.\r
Verifique que o handle não ultrapasse a borda direita do track.`,...D.parameters?.docs?.description}}};export{D as AtMaximum,C as AtMinimum,g as Default,V as Disabled,S as FractionalStep,f as NegativeRange,y as NoLabel,E as SettingsPanel,h as SteppedValues,K as __namedExportsOrder,H as default};
