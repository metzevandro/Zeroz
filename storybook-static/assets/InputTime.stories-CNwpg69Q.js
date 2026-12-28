import{r,j as o}from"./iframe-BeaHqg6y.js";import{I as N}from"./Input-CVfcVMCt.js";import"./preload-helper-PPVm8Dsz.js";import"./Skeleton-DG6AEbv1.js";import"./Icon-k11gzZGK.js";function R(e){return Array.from({length:e+1},(t,n)=>n<10?`0${n}`:`${n}`)}function O(e){const t=e.replace(/[^\d]/g,"").slice(0,4);return t.length>2?`${t.slice(0,2)}:${t.slice(2)}`:t}function P(e){const[t="",n=""]=e.split(":");return{hour:t,minute:n}}const M=36,I=5,k=5;function V({value:e,onChange:t}){const[n,i]=r.useState(!1),[d,p]=r.useState(""),[a,m]=r.useState("");r.useEffect(()=>{if(e===void 0){p(""),m("");return}const{hour:s,minute:g}=P(e);p(s),m(g)},[e]);const f=r.useCallback(()=>i(s=>!s),[]),h=r.useCallback(()=>i(!1),[]),x=r.useCallback(s=>{p(s),t(`${s}:${a}`)},[t,a]),l=r.useCallback(s=>{m(s),t(`${d}:${s}`)},[t,d]),u=s=>{const g=O(s.target.value);s.target.value=g,t(g)},c=e??(d&&a?`${d}:${a}`:"");return{isOpen:n,selectedHour:d,selectedMinute:a,displayValue:c,togglePicker:f,closePicker:h,handleHourSelect:x,handleMinuteSelect:l,handleInputChange:u}}function W(e,t){r.useEffect(()=>{const n=i=>{e.current&&!e.current.contains(i.target)&&t()};return document.addEventListener("mousedown",n),()=>document.removeEventListener("mousedown",n)},[e,t])}function L({values:e,selected:t,onSelect:n}){const i=r.useRef(null),d=r.useRef(),p=e.length*k,a=Math.floor(k/2)*e.length,m=Math.floor(I/2),f=r.useCallback((l,u="smooth")=>{const c=i.current;c&&c.scrollTo({top:(l+m)*M-c.clientHeight/2+M/2,behavior:u})},[m]),h=r.useCallback((l,u=a)=>{const c=e.indexOf(l);return c===-1?u:u+c},[e,a]);r.useEffect(()=>{t&&f(h(t),"instant")},[t]);const x=r.useCallback(()=>{const l=i.current;if(!l)return;const u=l.clientHeight/2-M/2,c=(l.scrollTop+u)/M-m,s=Math.max(0,Math.min(Math.round(c),p-1)),g=e[s%e.length];f(s,"smooth");const E=Math.floor(p/3);(s<E||s>p-E)&&setTimeout(()=>f(h(g),"instant"),300),n(g)},[e,p,m,f,h,n]);return r.useEffect(()=>{const l=i.current;if(!l)return;const u=()=>{clearTimeout(d.current),d.current=setTimeout(()=>x(),150)},c=()=>{clearTimeout(d.current),x()};return l.addEventListener("scroll",u,{passive:!0}),l.addEventListener("scrollend",c,{passive:!0}),()=>{l.removeEventListener("scroll",u),l.removeEventListener("scrollend",c),clearTimeout(d.current)}},[x]),{scrollRef:i}}function w({values:e,selected:t,onSelect:n}){const{scrollRef:i}=L({values:e,selected:t,onSelect:n}),d=r.useMemo(()=>Array.from({length:k},()=>e).flat(),[e]),p=I*M;return o.jsxs("div",{className:"zz-time-column",style:{height:p,position:"relative"},children:[o.jsx("div",{className:"time-column-highlight",style:{position:"absolute",top:"50%",left:0,right:0,height:M,transform:"translateY(-50%)",pointerEvents:"none",zIndex:1}}),o.jsxs("div",{ref:i,className:"time-column-scroll",style:{height:"100%",overflowY:"scroll",scrollbarWidth:"none"},children:[o.jsx("div",{style:{height:Math.floor(I/2)*M}}),d.map((a,m)=>o.jsx("button",{type:"button","aria-pressed":a===t,className:`zz-input-time-buttons ${a===t?"selected":""}`,style:{height:M,display:"flex",alignItems:"center",justifyContent:"center",width:"100%"},onClick:()=>n(a),"aria-label":a,tabIndex:a===t?0:-1,children:a},m)),o.jsx("div",{style:{height:Math.floor(I/2)*M}})]})]})}const z=R(23),A=R(59),C=({label:e,placeholder:t,disabled:n=!1,error:i=!1,textError:d,onChange:p,value:a,...m})=>{const f=r.useRef(null),{isOpen:h,selectedHour:x,selectedMinute:l,displayValue:u,togglePicker:c,closePicker:s,handleHourSelect:g,handleMinuteSelect:E,handleInputChange:$}=V({value:a,onChange:p});W(f,s);const j=`input-time-${r.useId()}`;return o.jsxs("div",{className:"zz-input-time",ref:f,onKeyDown:D=>{D.key==="Escape"&&h&&s()},children:[o.jsx(N,{label:e,type:"text",value:u,placeholder:t,icon:"schedule",role:"combobox","aria-haspopup":"dialog","aria-expanded":h,"aria-controls":h?j:void 0,disabled:n,onClick:c,onChange:$,error:i,textError:d,inputMode:"numeric",pattern:"[0-9]*",...m}),h&&o.jsxs("div",{id:j,className:"input-time-modal",role:"dialog","aria-label":"Selecionar horário",children:[o.jsx("div",{className:"modal-section",children:o.jsx(w,{values:z,selected:x,onSelect:g})}),o.jsx("div",{className:"modal-section",children:o.jsx(w,{values:A,selected:l,onSelect:E})})]})]})},G={title:"Components/InputTime",component:C,tags:["autodocs"],parameters:{docs:{description:{component:`
**InputTime** is a time selection field with a drum-roll picker dropdown.

The picker uses infinite-scroll columns (iOS-style) for hours and minutes —
the list loops seamlessly so the user can scroll in either direction without
hitting a boundary. Items snap to the center on scroll end.

Direct typing is also supported with auto-masking (\`HH:MM\`).

### When to use
- Time selection in forms (appointments, schedules, reminders)
- When a visual picker improves usability over a plain text field

### Best practices
- Always provide a descriptive \`label\` and a \`placeholder\` like \`"HH:MM"\`
- Use \`value\` + \`onChange\` for controlled usage in forms
- Validate the resulting string as \`HH:MM\` before submitting
        `}}},argTypes:{label:{control:"text",description:"Label above the input."},placeholder:{control:"text",description:"Placeholder shown when empty."},disabled:{control:"boolean",description:"Disables the input."},error:{control:"boolean",description:"Applies error styling."},textError:{control:"text",description:"Validation message when `error` is true."},value:{control:"text",description:"Controlled value in `HH:MM` format."},onChange:{action:"onChange",description:"Fires on every value change."}}},b={args:{label:"Start time",placeholder:"HH:MM"}},v={name:"With pre-filled value",args:{label:"Meeting time",placeholder:"HH:MM",value:"09:30"}},y={name:"Error state",args:{label:"Start time",placeholder:"HH:MM",error:!0,textError:"Please select a valid time."}},H={args:{label:"Time (unavailable)",placeholder:"HH:MM",disabled:!0,value:"14:00"}},T={name:"Controlled (with state)",render:()=>{const[e,t]=r.useState("10:00");return o.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"8px"},children:[o.jsx(C,{label:"Appointment time",placeholder:"HH:MM",value:e,onChange:t}),o.jsxs("small",{style:{color:"var(--s-color-content-default)"},children:["Current value: ",e||"empty"]})]})}},S={name:"Time range",render:()=>{const[e,t]=r.useState("09:00"),[n,i]=r.useState("17:00");return o.jsxs("div",{style:{display:"flex",gap:"16px"},children:[o.jsx(C,{label:"Start",placeholder:"HH:MM",value:e,onChange:t}),o.jsx(C,{label:"End",placeholder:"HH:MM",value:n,onChange:i})]})},parameters:{docs:{description:{story:"Two independent pickers side by side for a start/end time range."}}}},K=["Default","WithValue","WithError","Disabled","Controlled","TimeRange"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Start time",
    placeholder: "HH:MM"
  }
}`,...b.parameters?.docs?.source},description:{story:"Default uncontrolled picker.",...b.parameters?.docs?.description}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "With pre-filled value",
  args: {
    label: "Meeting time",
    placeholder: "HH:MM",
    value: "09:30"
  }
}`,...v.parameters?.docs?.source},description:{story:"Pre-filled with a specific time.",...v.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Error state",
  args: {
    label: "Start time",
    placeholder: "HH:MM",
    error: true,
    textError: "Please select a valid time."
  }
}`,...y.parameters?.docs?.source},description:{story:"Error state.",...y.parameters?.docs?.description}}};H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Time (unavailable)",
    placeholder: "HH:MM",
    disabled: true,
    value: "14:00"
  }
}`,...H.parameters?.docs?.source},description:{story:"Disabled.",...H.parameters?.docs?.description}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Controlled (with state)",
  render: () => {
    const [time, setTime] = useState("10:00");
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    }}>\r
        <InputTime label="Appointment time" placeholder="HH:MM" value={time} onChange={setTime} />\r
        <small style={{
        color: "var(--s-color-content-default)"
      }}>\r
          Current value: {time || "empty"}\r
        </small>\r
      </div>;
  }
}`,...T.parameters?.docs?.source},description:{story:"Fully controlled with external state.",...T.parameters?.docs?.description}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Time range",
  render: () => {
    const [start, setStart] = useState("09:00");
    const [end, setEnd] = useState("17:00");
    return <div style={{
      display: "flex",
      gap: "16px"
    }}>\r
        <InputTime label="Start" placeholder="HH:MM" value={start} onChange={setStart} />\r
        <InputTime label="End" placeholder="HH:MM" value={end} onChange={setEnd} />\r
      </div>;
  },
  parameters: {
    docs: {
      description: {
        story: "Two independent pickers side by side for a start/end time range."
      }
    }
  }
}`,...S.parameters?.docs?.source},description:{story:"Two time pickers for a range (start / end).",...S.parameters?.docs?.description}}};export{T as Controlled,b as Default,H as Disabled,S as TimeRange,y as WithError,v as WithValue,K as __namedExportsOrder,G as default};
