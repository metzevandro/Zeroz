import{j as r}from"./iframe-BeaHqg6y.js";import{u as I}from"./useIsClient-DW8-oA7T.js";import{g as F,B as T,f as M,u as N,a as j,C as R,X as B,T as H,b as O,L as G,c as V,d as W}from"./ChartSkeleton-6bYk5eEz.js";import{X as A,Y as X,C as $}from"./YAxis-DdheTyUm.js";import"./preload-helper-PPVm8Dsz.js";var K=F({chartName:"BarChart",GraphicalChild:T,defaultTooltipEventType:"axis",validateTooltipEventTypes:["axis","item"],axisComponents:[{axisType:"xAxis",AxisComp:A},{axisType:"yAxis",AxisComp:X}],formatAxisMap:M});function J(e){return Object.keys(e).filter(a=>a!=="month")}function z(e,a,o){return!o||a===1?[4,4,4,4]:e===0?[0,0,4,4]:e===a-1?[4,4,0,0]:[0,0,0,0]}const b=({data:e,seriesStyles:a,height:o,width:S,stacked:g=!1,caption:y=!1,label:v=!1,skeleton:L=!1,tooltipFormatter:C,xAxisFormatter:_})=>{const k=N(),Y=I();if(L)return r.jsx(j,{width:S,height:o,caption:y,seriesCount:Object.keys(a??{}).length,stacked:g});if(!e?.length)return null;const x=J(e[0]);return x.length===0?null:Y?r.jsxs(K,{accessibilityLayer:!0,data:e,height:o,width:S,margin:R,children:[r.jsx($,{vertical:!1,stroke:"var(--s-color-border-default)"}),r.jsx(A,{dataKey:"month",height:B,tickLine:!1,tickMargin:10,axisLine:!1,tickFormatter:_,style:{font:"var(--s-typography-caption-regular)"},stroke:"var(--s-color-content-light)"}),r.jsx(H,{formatter:C,content:r.jsx(O,{})}),y&&r.jsx(G,{content:r.jsx(V,{})}),x.map((E,f)=>{const D=z(f,x.length,g),h=a[E]?.color??`var(--s-color-chart-${f%10+1})`;return r.jsx(T,{dataKey:E,isAnimationActive:!k,stackId:g?"a":void 0,fill:h,stroke:h,radius:D,children:v&&r.jsx(W,{position:"top",style:{font:"var(--s-typography-caption-regular)"},fill:"var(--s-color-content-light)",offset:12})},E)})]}):r.jsx("div",{style:{width:S,height:o}})};b.displayName="BarChart";const re={title:"Charts/BarChart",component:b,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Gráfico de barras com suporte a modo agrupado e empilhado, tooltip, legenda, labels e skeleton animado."}}},argTypes:{width:{control:{type:"number"},description:"Largura em pixels"},height:{control:{type:"number"},description:"Altura em pixels"},stacked:{control:"boolean",description:"Empilha as séries"},caption:{control:"boolean",description:"Exibe legenda"},label:{control:"boolean",description:"Exibe valor nas barras"},skeleton:{control:"boolean",description:"Modo skeleton animado"},data:{control:!1},seriesStyles:{control:!1}},args:{width:600,height:300,stacked:!1,caption:!1,label:!1,skeleton:!1}},s=[{month:"Jan",Vendas:120,Devoluções:30},{month:"Fev",Vendas:95,Devoluções:15},{month:"Mar",Vendas:140,Devoluções:40},{month:"Abr",Vendas:180,Devoluções:25},{month:"Mai",Vendas:160,Devoluções:35},{month:"Jun",Vendas:200,Devoluções:50}],t={Vendas:{color:"var(--s-color-chart-1)"},Devoluções:{color:"var(--s-color-chart-2)"}},P=s.map(({month:e,Vendas:a})=>({month:e,Vendas:a})),q={Vendas:{color:"var(--s-color-chart-3)"}},n={args:{data:s,seriesStyles:t}},i={args:{data:P,seriesStyles:q}},c={args:{data:s,seriesStyles:t,stacked:!0}},l={args:{data:s,seriesStyles:t,caption:!0}},d={args:{data:s,seriesStyles:t,label:!0}},p={args:{data:s,seriesStyles:t,stacked:!0,caption:!0,label:!0}},m={args:{data:[],seriesStyles:t,caption:!0,skeleton:!0}},u={args:{data:s,seriesStyles:t,xAxisFormatter:e=>e.toString(),tooltipFormatter:e=>`R$ ${Number(e).toFixed(2).toString().replace(".",",")}`}},ae=["Default","SingleSeries","Stacked","WithCaption","WithLabels","FullFeatured","Skeleton","WithFormatters"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES
  }
}`,...n.parameters?.docs?.source},description:{story:"Barras agrupadas com duas séries.",...n.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    data: SINGLE_DATA,
    seriesStyles: SINGLE_STYLES
  }
}`,...i.parameters?.docs?.source},description:{story:"Série única.",...i.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    stacked: true
  }
}`,...c.parameters?.docs?.source},description:{story:"Barras empilhadas — ideal para composição proporcional.",...c.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    caption: true
  }
}`,...l.parameters?.docs?.source},description:{story:"Com legenda das séries abaixo do gráfico.",...l.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    label: true
  }
}`,...d.parameters?.docs?.source},description:{story:"Com valor de cada barra exibido como label.",...d.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    stacked: true,
    caption: true,
    label: true
  }
}`,...p.parameters?.docs?.source},description:{story:"Combinação completa: empilhado, legenda e labels.",...p.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data: [],
    seriesStyles: SERIES_STYLES,
    caption: true,
    skeleton: true
  }
}`,...m.parameters?.docs?.source},description:{story:"Skeleton animado — exibido durante o carregamento dos dados.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    data: MONTHLY_DATA,
    seriesStyles: SERIES_STYLES,
    xAxisFormatter: (value: string) => value.toString(),
    tooltipFormatter: value => \`R$ \${Number(value).toFixed(2).toString().replace(".", ",")}\`
  }
}`,...u.parameters?.docs?.source},description:{story:"Formatação customizada no eixo X e no tooltip.",...u.parameters?.docs?.description}}};export{n as Default,p as FullFeatured,i as SingleSeries,m as Skeleton,c as Stacked,l as WithCaption,u as WithFormatters,d as WithLabels,ae as __namedExportsOrder,re as default};
