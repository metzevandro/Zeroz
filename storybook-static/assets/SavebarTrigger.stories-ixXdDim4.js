import{r as s,R as y,j as e}from"./iframe-adQB1mLF.js";import{S as E}from"./Savebar-BrpNovGI.js";import{P as D}from"./Progress-B-xv2hnC.js";import{D as P,a as V}from"./Dropdown-RsAcJqZm.js";import{P as z}from"./Page-HzaqfzeG.js";import{A as W,S as F,a as A,b as w,c as k}from"./SidebarSubItem-CI5db1LD.js";import{H as R,a as J}from"./HeaderProfile-D_zgPSaT.js";import{B as N}from"./Breadcrumb-1MybWfka.js";import{I as m}from"./Input-BnZ1_OFH.js";import"./preload-helper-PPVm8Dsz.js";import"./Button-D5rtSCIa.js";import"./Icon-Co4Sd6Nz.js";import"./Loading-UL9cyR5p.js";import"./Skeleton-gSZTHGNN.js";import"./ButtonIcon-BCwoaOje.js";import"./Brand-Bb7LYvRH.js";import"./Avatar-BvPNnpVL.js";import"./Link-_VE15v8J.js";function H(){const[a,n]=s.useState(null);return s.useEffect(()=>{const t=()=>{const c=document.querySelector(".zz-header-root");c&&n(c.offsetWidth)};t();const r=new ResizeObserver(t),l=document.querySelector(".zz-header-root");return l&&r.observe(l),()=>r.disconnect()},[]),a}const M=400;function O(){const[a,n]=s.useState(!1);return{saving:a,runSave:async(r,l)=>{n(!0);try{await Promise.all([r(),new Promise(c=>setTimeout(c,M))]),l()}finally{n(!1)}}}}function _(a,n){return[...new Set([...Object.keys(a),...Object.keys(n)])].every(r=>(a[r]??"")===(n[r]??""))}function U(a){return a&&typeof a=="object"&&"target"in a?a.target.value:a==null?"":String(a)}function q({initialValues:a}){const[n,t]=s.useState({...a}),r=s.useRef({...a});s.useEffect(()=>{t({...a}),r.current={...a}},[JSON.stringify(a)]);const l=!_(r.current,n),c=s.useCallback((d,o)=>{t(i=>({...i,[d]:o}))},[]),j=s.useCallback(()=>{t({...r.current})},[]);return{formData:n,formChanged:l,resetToInitial:j,beginSave:()=>{const d={...n},o=r.current;return{submitted:d,commit:()=>{r.current===o&&(r.current=d)}}},injectControlledProps:d=>{const o=(i,h)=>{if(Array.isArray(i))return y.Children.map(i,v=>o(v,h));if(!y.isValidElement(i))return i;const u=i,{name:p,onChange:T,children:f}=u.props;return p&&(!h||p in a)?y.cloneElement(u,{value:n[p]??"",onChange:(...v)=>{c(p,U(v[0])),T?.(...v)}}):!f||typeof f=="function"?u:y.cloneElement(u,void 0,o(f,!0))};return o(d,!1)}}}const x=({children:a,initialValues:n,onSubmit:t,onCancel:r,label:l="Você tem alterações não salvas",labelSave:c="Salvar",labelCancel:j="Cancelar"})=>{const C=H(),{saving:I,runSave:d}=O(),{formChanged:o,resetToInitial:i,beginSave:h,injectControlledProps:u}=q({initialValues:n}),p=C?{width:`${C}px`}:{},T=()=>{const{submitted:v,commit:B}=h();return d(()=>t(v),B)},f=()=>{i(),r?.()};return e.jsxs("div",{className:"zz-form-register-root",children:[I&&e.jsx("div",{className:"zz-form-register-progress",children:e.jsx(D,{value:0,indeterminate:!0,label:"Salvando alterações"})}),e.jsx("div",{className:"zz-form-register-save-bar",style:p,children:o&&!I&&e.jsx(E,{label:l,labelSave:c,labelCancel:j,onClickSave:T,onClickCancel:f})}),e.jsx("div",{children:u(a)})]})};x.displayName="SavebarTrigger";const de={title:"Templates/SavebarTrigger",component:x,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:'\n**SavebarTrigger** is a form wrapper that shows a fixed `SaveBar`\nwhenever any named child input differs from `initialValues`.\n\n### How it works\n\nPass `initialValues` with the last-saved field values.\nThe component compares current input values against them on every keystroke:\n\n- **SaveBar appears** when any field differs from `initialValues`\n- **SaveBar disappears** when all fields are reverted back to `initialValues`\n- **After save**: `onSubmit(values)` fires and the baseline updates\n- **After cancel**: fields reset to `initialValues` automatically\n\n```tsx\nconst [saved, setSaved] = useState({ name: "Jane", email: "jane@example.com" });\n\n<SavebarTrigger\n  initialValues={saved}\n  onSubmit={(values) => setSaved(values)}\n>\n  <Input name="name"  label="Name"  />\n  <Input name="email" label="Email" />\n</SavebarTrigger>\n```\n\nCampos com `name` são controlados automaticamente, sem `value` nem `onChange`.\nVale para filhos diretos e para campos aninhados cujo `name` exista em `initialValues`.\n\nSe `onSubmit` devolver uma promise, a barra de progresso fica até ela terminar.\nSe a promise falhar, as alterações continuam pendentes e a SaveBar volta.\n        '}}},argTypes:{label:{control:"text"},labelSave:{control:"text"},labelCancel:{control:"text"},onSubmit:{action:"onSubmit"},onCancel:{action:"onCancel"},initialValues:{control:"object"}}},S={render:a=>{const[n,t]=s.useState({name:"Jane Doe",email:"jane@example.com",role:"Engineer"});return e.jsxs(W,{children:[e.jsx(R,{onClick:()=>{},breadcrumb:e.jsx(N,{items:[{pageName:"Settings",href:"#"}]}),children:e.jsx(J,{name:"Jane Doe",letter:"J",children:e.jsx(P,{visible:!0,children:e.jsx(V,{label:"Sign out",onClick:()=>{}})})})}),e.jsxs(F,{brand:"/logo-sm.svg",brandSize:"md",toggle:!1,setToggleSidebar:()=>{},children:[e.jsx(A,{title:"Main"}),e.jsx(w,{title:"Dashboard",icon:"home",fillIcon:!1}),e.jsxs(w,{title:"Settings",icon:"settings",fillIcon:!1,children:[e.jsx(k,{title:"Profile",active:!0,onClick:()=>{}}),e.jsx(k,{title:"Account",active:!1,onClick:()=>{}})]})]}),e.jsxs(z,{namePage:"Profile settings",description:"Update your personal information.",withBackButton:!0,children:[e.jsx(x,{...a,initialValues:n,onSubmit:r=>t(r),children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"20px",maxWidth:"480px"},children:[e.jsx(m,{name:"name",label:"Full name"}),e.jsx(m,{name:"email",label:"Email"}),e.jsx(m,{name:"role",label:"Role"})]})}),e.jsxs("div",{style:{marginTop:"32px",padding:"16px",background:"var(--s-color-fill-success-light)",borderRadius:"8px",border:"1px solid var(--s-color-border-success-light)"},children:[e.jsx("p",{style:{margin:"0 0 8px",fontSize:"12px",fontWeight:700,color:"var(--s-color-content-success)"},children:"Saved values (baseline for comparison)"}),Object.entries(n).map(([r,l])=>e.jsxs("p",{style:{margin:0,fontSize:"13px",color:"var(--s-color-content-default)"},children:[r,": ",e.jsx("strong",{children:l||"—"})]},r))]})]})]})},args:{label:"Você tem alterações não salvas",labelSave:"Salvar",labelCancel:"Cancelar"}},b={name:"Minimal (empty initial values)",render:a=>{const[n,t]=s.useState({username:"",bio:""});return e.jsxs("div",{style:{padding:"32px",maxWidth:"400px"},children:[e.jsxs("p",{style:{marginBottom:"16px",fontSize:"13px",color:"var(--s-color-content-default)"},children:["Type in a field → SaveBar appears.",e.jsx("br",{}),"Clear the field → SaveBar disappears."]}),e.jsx(x,{...a,initialValues:n,onSubmit:r=>t(r),children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(m,{name:"username",label:"Username",placeholder:"your_username"}),e.jsx(m,{name:"bio",label:"Bio",placeholder:"Tell us about yourself"})]})})]})},args:{label:"Você tem alterações não salvas",labelSave:"Salvar",labelCancel:"Cancelar"}},g={name:"With pre-filled values",render:a=>{const[n,t]=s.useState({name:"Jane Doe",email:"jane@example.com"});return e.jsx("div",{style:{padding:"32px",maxWidth:"400px"},children:e.jsx(x,{...a,initialValues:n,onSubmit:r=>t(r),children:e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[e.jsx(m,{name:"name",label:"Name"}),e.jsx(m,{name:"email",label:"Email"})]})})})},args:{label:"Você tem alterações não salvas",labelSave:"Salvar",labelCancel:"Cancelar"},parameters:{docs:{description:{story:"Fields start with pre-filled values. The SaveBar only appears when a field is edited to something different from its initial value."}}}},me=["Interactive","Minimal","WithPrefilledValues"];S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [saved, setSaved] = useState<FormData>({
      name: "Jane Doe",
      email: "jane@example.com",
      role: "Engineer"
    });
    return <AppShell>\r
        <Header onClick={() => {}} breadcrumb={<Breadcrumb items={[{
        pageName: "Settings",
        href: "#"
      }]} />}>\r
          <HeaderProfile name="Jane Doe" letter="J">\r
            <Dropdown visible={true}>\r
              <DropdownItem label="Sign out" onClick={() => {}} />\r
            </Dropdown>\r
          </HeaderProfile>\r
        </Header>\r
\r
        <Sidebar brand="/logo-sm.svg" brandSize="md" toggle={false} setToggleSidebar={() => {}}>\r
          <SidebarTitle title="Main" />\r
          <SidebarItem title="Dashboard" icon="home" fillIcon={false} />\r
          <SidebarItem title="Settings" icon="settings" fillIcon={false}>\r
            <SidebarSubItem title="Profile" active={true} onClick={() => {}} />\r
            <SidebarSubItem title="Account" active={false} onClick={() => {}} />\r
          </SidebarItem>\r
        </Sidebar>\r
\r
        <Page namePage="Profile settings" description="Update your personal information." withBackButton>\r
          <SavebarTrigger {...args} initialValues={saved} onSubmit={values => setSaved(values)}>\r
            <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "480px"
          }}>\r
              <Input name="name" label="Full name" />\r
              <Input name="email" label="Email" />\r
              <Input name="role" label="Role" />\r
            </div>\r
          </SavebarTrigger>\r
\r
          <div style={{
          marginTop: "32px",
          padding: "16px",
          background: "var(--s-color-fill-success-light)",
          borderRadius: "8px",
          border: "1px solid var(--s-color-border-success-light)"
        }}>\r
            <p style={{
            margin: "0 0 8px",
            fontSize: "12px",
            fontWeight: 700,
            color: "var(--s-color-content-success)"
          }}>\r
              Saved values (baseline for comparison)\r
            </p>\r
            {Object.entries(saved).map(([k, v]) => <p key={k} style={{
            margin: 0,
            fontSize: "13px",
            color: "var(--s-color-content-default)"
          }}>\r
                {k}: <strong>{v || "—"}</strong>\r
              </p>)}\r
          </div>\r
        </Page>\r
      </AppShell>;
  },
  args: {
    label: "Você tem alterações não salvas",
    labelSave: "Salvar",
    labelCancel: "Cancelar"
  }
}`,...S.parameters?.docs?.source},description:{story:`Full app layout. Edit any field to trigger the SaveBar.\r
Revert the field back to its original value — the SaveBar disappears.`,...S.parameters?.docs?.description}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Minimal (empty initial values)",
  render: args => {
    const [saved, setSaved] = useState<FormData>({
      username: "",
      bio: ""
    });
    return <div style={{
      padding: "32px",
      maxWidth: "400px"
    }}>\r
        <p style={{
        marginBottom: "16px",
        fontSize: "13px",
        color: "var(--s-color-content-default)"
      }}>\r
          Type in a field → SaveBar appears.\r
          <br />\r
          Clear the field → SaveBar disappears.\r
        </p>\r
        <SavebarTrigger {...args} initialValues={saved} onSubmit={values => setSaved(values)}>\r
          <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}>\r
            <Input name="username" label="Username" placeholder="your_username" />\r
            <Input name="bio" label="Bio" placeholder="Tell us about yourself" />\r
          </div>\r
        </SavebarTrigger>\r
      </div>;
  },
  args: {
    label: "Você tem alterações não salvas",
    labelSave: "Salvar",
    labelCancel: "Cancelar"
  }
}`,...b.parameters?.docs?.source},description:{story:`Minimal — no layout wrapper.\r
Fields start empty. Type anything to show the SaveBar.\r
Clear the field again to hide it.`,...b.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "With pre-filled values",
  render: args => {
    const [saved, setSaved] = useState<FormData>({
      name: "Jane Doe",
      email: "jane@example.com"
    });
    return <div style={{
      padding: "32px",
      maxWidth: "400px"
    }}>\r
        <SavebarTrigger {...args} initialValues={saved} onSubmit={values => setSaved(values)}>\r
          <div style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px"
        }}>\r
            <Input name="name" label="Name" />\r
            <Input name="email" label="Email" />\r
          </div>\r
        </SavebarTrigger>\r
      </div>;
  },
  args: {
    label: "Você tem alterações não salvas",
    labelSave: "Salvar",
    labelCancel: "Cancelar"
  },
  parameters: {
    docs: {
      description: {
        story: "Fields start with pre-filled values. The SaveBar only appears when a field is edited to something different from its initial value."
      }
    }
  }
}`,...g.parameters?.docs?.source},description:{story:`Pre-filled values. Shows that the SaveBar only appears when a value\r
actually differs from the initial state.`,...g.parameters?.docs?.description}}};export{S as Interactive,b as Minimal,g as WithPrefilledValues,me as __namedExportsOrder,de as default};
