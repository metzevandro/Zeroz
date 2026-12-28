import{r as n,j as e}from"./iframe-adQB1mLF.js";import{I}from"./Icon-Co4Sd6Nz.js";import{L as k}from"./Loading-UL9cyR5p.js";import{B as R}from"./ButtonIcon-BCwoaOje.js";import"./preload-helper-PPVm8Dsz.js";import"./Skeleton-gSZTHGNN.js";function W(a){return new Promise((i,r)=>{const o=new FileReader;o.onload=()=>{typeof o.result=="string"?i(o.result):r(new Error("Failed to convert file to data URL."))},o.onerror=r,o.readAsDataURL(a)})}function L(a,i){const r=new DataTransfer;return Array.from(a??[]).forEach(o=>r.items.add(o)),i.forEach(o=>r.items.add(o)),r.files}function J(a,i){const r=new DataTransfer;return Array.from(a??[]).filter((o,c)=>c!==i).forEach(o=>r.items.add(o)),r.files}function V(a){return a*1024*1024}function $({value:a,onChange:i,maxFileSize:r,multiple:o,disabled:c}){const[s,S]=n.useState(a??null),[M,f]=n.useState([]),[N,u]=n.useState(!1),[G,d]=n.useState(null),v=n.useRef(null),b=r!==void 0?V(r):void 0;n.useEffect(()=>{S(a??null)},[a]),n.useEffect(()=>{if(!s){f([]);return}Promise.all(Array.from(s).map(W)).then(f).catch(t=>{console.error("Error loading image previews:",t),f([])})},[s]);const g=n.useCallback(t=>{S(t),i(t)},[i]),x=n.useCallback(t=>t.filter(l=>l.type.startsWith("image/")?b&&l.size>b?(d(`"${l.name}" passa do limite de ${r} MB. Escolha um arquivo menor.`),!1):!0:(d(`"${l.name}" não é uma imagem. Escolha outro arquivo.`),!1)),[r,b]),B=n.useCallback(()=>{v.current?.click()},[]),U=n.useCallback(async t=>{const l=Array.from(t.target.files??[]);if(l.length){u(!0),d(null);try{const p=x(l);p.length&&g(L(s,p)),t.target.value=""}catch{d("Não foi possível ler os arquivos. Tente de novo.")}finally{u(!1)}}},[s,x,g]),w=n.useCallback(t=>{g(J(s,t))},[s,g]),j=n.useCallback(t=>{t.preventDefault()},[]),h=n.useCallback(async t=>{if(t.preventDefault(),c)return;const l=Array.from(t.dataTransfer.files);if(l.length){u(!0),d(null);try{const p=o?l:[l[0]],T=x(p);T.length&&g(L(o?s:null,T))}catch{d("Não foi possível ler os arquivos. Tente de novo.")}finally{u(!1)}}},[s,o,c,x,g]);return{selectedFiles:s,imagePreviews:M,isLoading:N,errorMessage:G,fileInputRef:v,handleButtonClick:B,handleFileChange:U,handleRemoveFile:w,handleDragOver:j,handleDrop:h}}const _=({proportion:a,description:i,title:r,disabled:o=!1,multiple:c=!1,maxFileSize:s,labelDropzone:S,iconDropzone:M,onChange:f,value:N})=>{const{selectedFiles:u,imagePreviews:G,isLoading:d,errorMessage:v,fileInputRef:b,handleButtonClick:g,handleFileChange:x,handleRemoveFile:B,handleDragOver:U,handleDrop:w}=$({value:N,onChange:f,maxFileSize:s,multiple:c,disabled:o}),j=u&&u.length>0,h=`calc(${a})`,t=c||!j;return e.jsxs("div",{className:"zz-image-uploader",onDragOver:U,onDrop:w,children:[r&&e.jsx("p",{className:"image-uploader-title",children:r}),e.jsxs("div",{className:"image-previews",children:[j&&!d&&Array.from(u).map((l,p)=>e.jsxs("div",{className:"image-uploader-item",children:[e.jsx("div",{className:"delete-button-container",children:e.jsx("div",{className:"delete-button",children:e.jsx(R,{size:"sm",appearance:"default",variant:"secondary",icon:"delete",type:"button","aria-label":`Remover imagem ${p+1}`,onClick:()=>B(p),disabled:o})})}),e.jsx("img",{style:{aspectRatio:h},src:G[p]??"",alt:`Pré-visualização da imagem ${p+1}`,className:"image-preview"})]},p)),t&&e.jsxs("div",{className:`image-uploader-content ${o?"image-uploader-content-disabled":""}`,style:{aspectRatio:h},children:[e.jsx("input",{type:"file",accept:"image/*",ref:b,disabled:o,multiple:c,onChange:x,style:{display:"none"}}),!d&&e.jsx("div",{className:"uploader-item",children:e.jsxs("button",{type:"button",disabled:o,onClick:g,style:{aspectRatio:h},className:`image-uploader-dropzone ${o?"image-uploader-dropzone-disabled":""}`,children:[e.jsx(I,{icon:M,size:"md"}),e.jsx("p",{children:S})]})}),d&&e.jsx("div",{className:"loading-screen",children:e.jsx(k,{variant:"default",label:"Carregando imagem"})})]})]}),v&&e.jsx("p",{className:"image-uploader-error-message",role:"alert",children:v}),i&&e.jsx("p",{className:"image-uploader-description",children:i})]})};_.displayName="ImageUploader";const Y={title:"Components/ImageUploader",component:_,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
O **ImageUploader** é um componente para upload de imagens via clique ou drag-and-drop.
Suporta múltiplos arquivos, validação de tamanho, preview inline e remoção individual.

### Comportamento
- **Clique** — abre o seletor de arquivos nativo
- **Drag-and-drop** — arraste imagens diretamente sobre o componente
- **Preview** — exibe miniaturas das imagens selecionadas com botão de remoção individual
- **Loading** — exibe spinner enquanto os previews são gerados via \`FileReader\`
- **Erro** — exibe mensagem quando um arquivo excede o \`maxFileSize\`

### Proporções disponíveis
| proportion | uso recomendado                                 |
|------------|-------------------------------------------------|
| \`"16/9"\`  | Banners, capas de artigo, thumbnails landscape  |
| \`"1/1"\`   | Avatares, fotos de produto, thumbnails quadrados |
| \`"9/16"\`  | Stories, posts verticais, fotos de perfil        |

### Quando usar
- Upload de imagens em formulários (avatar, galeria, banner)
- Cenários onde o usuário precisa visualizar as imagens antes de enviar

### Quando não usar
- Upload de arquivos não-imagem — use um componente \`FileUploader\` genérico
- Upload direto para storage sem preview — considere uma solução mais simples

### Uso controlado
O componente é **totalmente controlado** — o estado de arquivos deve ser gerenciado
externamente via \`value\` + \`onChange\`:

\`\`\`tsx
const [files, setFiles] = useState<FileList | null>(null);

<ImageUploader
  proportion="16/9"
  labelDropzone="Clique ou arraste"
  iconDropzone="upload"
  value={files}
  onChange={setFiles}
/>
\`\`\`
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=2474-364"}},argTypes:{proportion:{control:"select",options:["1/1","16/9","9/16"],description:"Proporção (aspect ratio) aplicada à dropzone e aos previews das imagens.",table:{defaultValue:{summary:'"16/9"'},type:{summary:'"16/9" | "1/1" | "9/16"'}}},labelDropzone:{control:"text",description:"Texto exibido dentro da dropzone.",table:{type:{summary:"string"}}},iconDropzone:{control:"text",description:"Nome do ícone Material Symbol exibido na dropzone.",table:{type:{summary:"string"}}},title:{control:"text",description:"Título exibido acima do uploader.",table:{type:{summary:"string"}}},description:{control:"text",description:"Texto descritivo exibido abaixo do uploader.",table:{type:{summary:"string"}}},disabled:{control:"boolean",description:"Desabilita toda interação com o componente.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},multiple:{control:"boolean",description:"Permite seleção e upload de múltiplos arquivos.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},maxFileSize:{control:"number",description:"Tamanho máximo permitido por arquivo em MB. Arquivos que excedem o limite exibem mensagem de erro.",table:{type:{summary:"number"}}},value:{control:!1,description:"Lista de arquivos controlada externamente.",table:{type:{summary:"FileList | null"}}},onChange:{control:!1,description:"Callback disparado sempre que a lista de arquivos é alterada.",table:{type:{summary:"(files: FileList | null) => void"}}}},decorators:[a=>e.jsx("div",{children:e.jsx(a,{})})]},m=a=>{const[i,r]=n.useState(null);return e.jsx(_,{...a,value:i,onChange:r})},y={name:"Default",render:m,args:{proportion:"16/9",labelDropzone:"Clique ou arraste uma imagem",iconDropzone:"upload",disabled:!1,multiple:!1}},D={name:"Proporção — 1:1 (quadrada)",render:m,args:{proportion:"1/1",labelDropzone:"Adicionar foto",iconDropzone:"add_photo_alternate"}},z={name:"Proporção — 9:16 (vertical)",render:m,args:{proportion:"9/16",labelDropzone:"Adicionar imagem",iconDropzone:"upload"}},E={name:"Com título e descrição",render:m,args:{proportion:"16/9",labelDropzone:"Clique ou arraste uma imagem",iconDropzone:"upload",title:"Foto de capa",description:"Formatos aceitos: JPG, PNG. Tamanho máximo: 2 MB."}},q={name:"Múltiplos arquivos",render:m,args:{proportion:"1/1",labelDropzone:"Adicionar imagens",iconDropzone:"add_photo_alternate",multiple:!0,title:"Galeria de fotos",description:"Selecione até 8 imagens para a galeria."}},F={name:"Validação — limite de tamanho (1 MB)",render:m,args:{proportion:"16/9",labelDropzone:"Clique ou arraste uma imagem",iconDropzone:"upload",maxFileSize:1,description:"Tamanho máximo: 1 MB por arquivo."}},C={name:"Estado — desabilitado",render:m,args:{proportion:"1/1",labelDropzone:"Adicionar foto",iconDropzone:"add_photo_alternate",multiple:!0,title:"Fotos do produto",description:"Adicione até 8 fotos. Formatos aceitos: JPG, PNG. Máximo 5 MB por arquivo.",maxFileSize:5,disabled:!0}},P={name:"Contexto real — upload de avatar",render:m,decorators:[a=>e.jsx("div",{style:{maxWidth:"440px"},children:e.jsx(a,{})})],args:{proportion:"1/1",labelDropzone:"Foto de perfil",iconDropzone:"person",title:"Avatar",description:"JPG ou PNG, mín. 200×200px."}},A={name:"Contexto real — galeria de produto",render:m,decorators:[a=>e.jsx("div",{style:{maxWidth:"600px"},children:e.jsx(a,{})})],args:{proportion:"1/1",labelDropzone:"Adicionar foto",iconDropzone:"add_photo_alternate",multiple:!0,title:"Fotos do produto",description:"Adicione até 8 fotos. Formatos aceitos: JPG, PNG. Máximo 5 MB por arquivo.",maxFileSize:5}},ee=["Default","SquareProportion","VerticalProportion","WithTitleAndDescription","Multiple","WithFileSizeLimit","Disabled","AvatarUpload","ProductGallery"];y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Default",
  render: Controlled,
  args: {
    proportion: "16/9",
    labelDropzone: "Clique ou arraste uma imagem",
    iconDropzone: "upload",
    disabled: false,
    multiple: false
  }
}`,...y.parameters?.docs?.source},description:{story:`Estado base com dropzone em 16/9.\r
Clique na dropzone ou arraste uma imagem para testar o upload.`,...y.parameters?.docs?.description}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Proporção — 1:1 (quadrada)",
  render: Controlled,
  args: {
    proportion: "1/1",
    labelDropzone: "Adicionar foto",
    iconDropzone: "add_photo_alternate"
  }
}`,...D.parameters?.docs?.source},description:{story:`Proporção 1:1 — quadrada.\r
Use para avatares, fotos de produto e thumbnails quadrados.`,...D.parameters?.docs?.description}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "Proporção — 9:16 (vertical)",
  render: Controlled,
  args: {
    proportion: "9/16",
    labelDropzone: "Adicionar imagem",
    iconDropzone: "upload"
  }
}`,...z.parameters?.docs?.source},description:{story:`Proporção 9:16 — vertical.\r
Use para stories, posts verticais e fotos de perfil.`,...z.parameters?.docs?.description}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Com título e descrição",
  render: Controlled,
  args: {
    proportion: "16/9",
    labelDropzone: "Clique ou arraste uma imagem",
    iconDropzone: "upload",
    title: "Foto de capa",
    description: "Formatos aceitos: JPG, PNG. Tamanho máximo: 2 MB."
  }
}`,...E.parameters?.docs?.source},description:{story:"Uploader com título acima e descrição de instruções abaixo.\r\nUse `title` para identificar o campo e `description` para orientar o usuário\r\nsobre formatos aceitos e limites de tamanho.",...E.parameters?.docs?.description}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "Múltiplos arquivos",
  render: Controlled,
  args: {
    proportion: "1/1",
    labelDropzone: "Adicionar imagens",
    iconDropzone: "add_photo_alternate",
    multiple: true,
    title: "Galeria de fotos",
    description: "Selecione até 8 imagens para a galeria."
  }
}`,...q.parameters?.docs?.source},description:{story:"Upload de múltiplos arquivos — `multiple: true`.\r\nCada arquivo selecionado gera um preview individual em grid de 4 colunas.\r\nA dropzone permanece visível para adicionar mais imagens.",...q.parameters?.docs?.description}}};F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Validação — limite de tamanho (1 MB)",
  render: Controlled,
  args: {
    proportion: "16/9",
    labelDropzone: "Clique ou arraste uma imagem",
    iconDropzone: "upload",
    maxFileSize: 1,
    description: "Tamanho máximo: 1 MB por arquivo."
  }
}`,...F.parameters?.docs?.source},description:{story:"Limite de tamanho por arquivo via `maxFileSize`.\r\nTente fazer upload de um arquivo maior que 1 MB para ver a mensagem de erro.",...F.parameters?.docs?.description}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  render: Controlled,
  args: {
    proportion: "1/1",
    labelDropzone: "Adicionar foto",
    iconDropzone: "add_photo_alternate",
    multiple: true,
    title: "Fotos do produto",
    description: "Adicione até 8 fotos. Formatos aceitos: JPG, PNG. Máximo 5 MB por arquivo.",
    maxFileSize: 5,
    disabled: true
  }
}`,...C.parameters?.docs?.source},description:{story:"Estado desabilitado — `disabled: true`.\r\nA dropzone fica visualmente inativa e toda interação é bloqueada.",...C.parameters?.docs?.description}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — upload de avatar",
  render: Controlled,
  decorators: [Story => <div style={{
    maxWidth: "440px"
  }}>\r
        <Story />\r
      </div>],
  args: {
    proportion: "1/1",
    labelDropzone: "Foto de perfil",
    iconDropzone: "person",
    title: "Avatar",
    description: "JPG ou PNG, mín. 200×200px."
  }
}`,...P.parameters?.docs?.source},description:{story:`Campo de upload de avatar — proporção quadrada com título e instrução.\r
Padrão típico em formulários de perfil e configurações de conta.`,...P.parameters?.docs?.description}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — galeria de produto",
  render: Controlled,
  decorators: [Story => <div style={{
    maxWidth: "600px"
  }}>\r
        <Story />\r
      </div>],
  args: {
    proportion: "1/1",
    labelDropzone: "Adicionar foto",
    iconDropzone: "add_photo_alternate",
    multiple: true,
    title: "Fotos do produto",
    description: "Adicione até 8 fotos. Formatos aceitos: JPG, PNG. Máximo 5 MB por arquivo.",
    maxFileSize: 5
  }
}`,...A.parameters?.docs?.source},description:{story:`Galeria de produto com múltiplos uploads em proporção quadrada.\r
Padrão comum em formulários de cadastro de produto em e-commerce.`,...A.parameters?.docs?.description}}};export{P as AvatarUpload,y as Default,C as Disabled,q as Multiple,A as ProductGallery,D as SquareProportion,z as VerticalProportion,F as WithFileSizeLimit,E as WithTitleAndDescription,ee as __namedExportsOrder,Y as default};
