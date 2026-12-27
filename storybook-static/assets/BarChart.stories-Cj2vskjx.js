import{r as A,j as r}from"./iframe-CJspgs7G.js";import{u as O}from"./useIsClient-IKbaC6-W.js";import{g as F,B as L,f as j,u as v,T as B,C as V,L as W,a as G,b as H}from"./Caption-BHm9xkim.js";import{X as b,Y as K,C as $}from"./YAxis-DY0llbQC.js";import"./preload-helper-PPVm8Dsz.js";var X=F({chartName:"BarChart",GraphicalChild:L,defaultTooltipEventType:"axis",validateTooltipEventTypes:["axis","item"],axisComponents:[{axisType:"xAxis",AxisComp:b},{axisType:"yAxis",AxisComp:K}],formatAxisMap:j});function w(e){return Object.keys(e).filter(a=>a!=="month")}function J(e,a,o){return o?e===0?[0,0,4,4]:e===a-1?[4,4,0,0]:[0,0,0,0]:[4,4,4,4]}function z(){return{month:"","":Math.floor(Math.random()*100)," ":Math.floor(Math.random()*100)}}const P=10,U=1500,q=[[90,66],[24,44],[40,20],[62,41],[51,33],[41,26],[35,64],[74,52],[31,60],[56,86]].map(([e,a])=>({month:"","":e," ":a}));function Q(e){const a=v(),[o,g]=A.useState(q);return A.useEffect(()=>{if(!e||a)return;const f=setInterval(()=>{g(Array.from({length:P},z))},U);return()=>clearInterval(f)},[e,a]),o}const Z="var(--s-color-fill-default-light)",C=({data:e,seriesStyles:a,height:o,width:g,stacked:f=!1,caption:_=!1,label:D=!1,skeleton:t=!1,tooltipFormatter:k,xAxisFormatter:M})=>{const N=Q(t),I=v(),R=O(),x=t?N:e;if(!t&&x.length===0)return null;const h=w(x[0]);return h.length===0?null:R?r.jsxs(X,{accessibilityLayer:!0,data:x,height:o,width:g,margin:{top:20,left:20,right:20},children:[r.jsx($,{vertical:!1,stroke:"var(--s-color-border-default)"}),r.jsx(b,{dataKey:"month",tickLine:!1,tickMargin:10,axisLine:!1,tickFormatter:M,style:{font:"var(--s-typography-caption-regular)"},stroke:"var(--s-color-content-light)"}),!t&&r.jsx(B,{formatter:k,content:r.jsx(V,{})}),!t&&_&&r.jsx(W,{content:r.jsx(G,{})}),h.map((E,y)=>{const Y=J(y,h.length,f),T=t?Z:a[E]?.color??`var(--s-color-chart-${y%10+1})`;return r.jsx(L,{dataKey:E,isAnimationActive:!I,stackId:f?"a":void 0,fill:T,stroke:T,radius:Y,children:!t&&D&&r.jsx(H,{position:"top",style:{font:"var(--s-typography-caption-regular)"},fill:"var(--s-color-content-light)",offset:12})},E)})]}):r.jsx("div",{style:{width:g,height:o}})};C.displayName="BarChart";const ie={title:"Charts/BarChart",component:C,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Gráfico de barras com suporte a modo agrupado e empilhado, tooltip, legenda, labels e skeleton animado."}}},argTypes:{width:{control:{type:"number"},description:"Largura em pixels"},height:{control:{type:"number"},description:"Altura em pixels"},stacked:{control:"boolean",description:"Empilha as séries"},caption:{control:"boolean",description:"Exibe legenda"},label:{control:"boolean",description:"Exibe valor nas barras"},skeleton:{control:"boolean",description:"Modo skeleton animado"},data:{control:!1},seriesStyles:{control:!1}},args:{width:600,height:300,stacked:!1,caption:!1,label:!1,skeleton:!1}},s=[{month:"Jan",Vendas:120,Devoluções:30},{month:"Fev",Vendas:95,Devoluções:15},{month:"Mar",Vendas:140,Devoluções:40},{month:"Abr",Vendas:180,Devoluções:25},{month:"Mai",Vendas:160,Devoluções:35},{month:"Jun",Vendas:200,Devoluções:50}],n={Vendas:{color:"var(--s-color-chart-1)"},Devoluções:{color:"var(--s-color-chart-2)"}},ee=s.map(({month:e,Vendas:a})=>({month:e,Vendas:a})),ae={Vendas:{color:"var(--s-color-chart-3)"}},i={args:{data:s,seriesStyles:n}},c={args:{data:ee,seriesStyles:ae}},l={args:{data:s,seriesStyles:n,stacked:!0}},d={args:{data:s,seriesStyles:n,caption:!0}},p={args:{data:s,seriesStyles:n,label:!0}},m={args:{data:s,seriesStyles:n,stacked:!0,caption:!0,label:!0}},u={args:{data:[],seriesStyles:{},skeleton:!0}},S={args:{data:s,seriesStyles:n,xAxisFormatter:e=>e.toString(),tooltipFormatter:e=>`R$ ${Number(e).toFixed(2).toString().replace(".",",")}`}},ce=["Default","SingleSeries","Stacked","WithCaption","WithLabels","FullFeatured","Skeleton","WithFormatters"];i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES
  }
}`,...i.parameters?.docs?.source},description:{story:"Barras agrupadas com duas séries.",...i.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    data: SINGLE_DATA,
    seriesStyles: SINGLE_STYLES
  }
}`,...c.parameters?.docs?.source},description:{story:"Série única.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    stacked: true
  }
}`,...l.parameters?.docs?.source},description:{story:"Barras empilhadas — ideal para composição proporcional.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    caption: true
  }
}`,...d.parameters?.docs?.source},description:{story:"Com legenda das séries abaixo do gráfico.",...d.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    label: true
  }
}`,...p.parameters?.docs?.source},description:{story:"Com valor de cada barra exibido como label.",...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    stacked: true,
    caption: true,
    label: true
  }
}`,...m.parameters?.docs?.source},description:{story:"Combinação completa: empilhado, legenda e labels.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    data: [],
    seriesStyles: {},
    skeleton: true
  }
}`,...u.parameters?.docs?.source},description:{story:"Skeleton animado — exibido durante o carregamento dos dados.",...u.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    xAxisFormatter: (value: string) => value.toString(),
    tooltipFormatter: value => \`R$ \${Number(value).toFixed(2).toString().replace(".", ",")}\`
  }
}`,...S.parameters?.docs?.source},description:{story:"Formatação customizada no eixo X e no tooltip.",...S.parameters?.docs?.description}}};export{i as Default,m as FullFeatured,c as SingleSeries,u as Skeleton,l as Stacked,d as WithCaption,S as WithFormatters,p as WithLabels,ce as __namedExportsOrder,ie as default};
