import{j as e,r}from"./iframe-CJ-C3lLC.js";import{D as t}from"./DatePicker-glqyUJb6.js";import{B as v}from"./Button-B1IQjmwM.js";import"./preload-helper-PPVm8Dsz.js";import"./Input-CxXqXwEB.js";import"./Skeleton-DgSfVPn6.js";import"./Icon-gu2B_zND.js";import"./ButtonIcon-BTdaTwEn.js";import"./Loading-BgaIwxnD.js";const k={title:"Components/DatePicker",component:t,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:`
O **DatePicker** é um campo de entrada de data com calendário dropdown integrado.

O usuário pode digitar a data diretamente (auto-mascarada como \`DD/MM/YYYY\`)
ou selecioná-la visualmente no calendário. O calendário suporta navegação por
mês/ano via setas e um painel dedicado de mês+ano para navegação rápida em
longos intervalos de tempo.

### Entrada por digitação
- Auto-mascara a entrada no formato \`DD/MM/YYYY\` à medida que o usuário digita
- Backspace remove o último dígito respeitando a máscara
- Exibe mensagem de erro inline para datas inválidas (ex: \`31/02/2025\`)

### Calendário
- Clique no ícone do calendário ou no campo para abrir/fechar
- Clique no mês/ano no cabeçalho para alternar para o painel de seleção rápida
- "Hoje" volta para a data atual; "Concluir" fecha o calendário

### Quando usar
- Formulários que requerem uma data específica (nascimento, prazo, agendamento)
- Quando tanto a entrada digitada quanto a visual são úteis ao usuário
- Quando feedback de validação inline é necessário

### Quando não usar
- Quando apenas mês ou ano é necessário — use selects simples
- Para intervalos de datas — use dois campos \`DatePicker\` independentes
        `}},design:{type:"figma",url:"https://www.figma.com/design/oxLCV1zqGHyB88OG91z86s/ZeroZ-Design-System?node-id=1320-551"}},argTypes:{label:{control:"text",description:"Label exibido acima do campo de entrada.",table:{type:{summary:"string"}}},value:{control:"text",description:"Valor controlado no formato `DD/MM/YYYY`. Sem `value` ou com texto vazio, o campo começa em branco.",table:{type:{summary:"string"}}},error:{control:"boolean",description:"Marca o campo como inválido. Use junto com `textError`.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},textError:{control:"text",description:"Mensagem exibida quando `error` é `true`.",table:{type:{summary:"string"}}},disabled:{control:"boolean",description:"Desativa o campo e impede a interação com o calendário.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},skeleton:{control:"boolean",description:"Renderiza o campo em estado de skeleton/carregamento.",table:{defaultValue:{summary:"false"},type:{summary:"boolean"}}},onChange:{action:"onChange",description:"Callback disparado quando a data muda. Recebe a string no formato `DD/MM/YYYY`.",table:{type:{summary:"(value: string) => void"}}}},decorators:[a=>e.jsx("div",{style:{minHeight:"400px",maxWidth:"480px"},children:e.jsx(a,{})})]},s={name:"Default",args:{label:"Selecione uma data",onChange:()=>{}}},i={name:"Estado — com valor inicial",args:{label:"Data de nascimento",value:"15/06/1990",onChange:()=>{}}},d={name:"Estado — desabilitado",args:{label:"Data (bloqueada)",value:"01/01/2025",disabled:!0,onChange:()=>{}}},l={name:"Estado — skeleton",args:{label:"Carregando data...",skeleton:!0,onChange:()=>{}}},c={name:"Controlado — com estado externo",render:()=>{const[a,o]=r.useState("01/01/2025");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[e.jsx(t,{label:"Data do agendamento",value:a,onChange:o}),e.jsxs("small",{children:["Valor atual: ",e.jsx("strong",{children:a})]})]})}},m={name:"Validação — data inválida",render:()=>{const[a,o]=r.useState("");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[e.jsx(t,{label:"Data de vencimento",value:a,onChange:o}),e.jsxs("small",{children:["Tente digitar: ",e.jsx("strong",{children:"31/02/2025"})]})]})}},u={name:"Validação — erro do formulário",args:{label:"Data de entrega",error:!0,textError:"Informe a data de entrega.",onChange:()=>{}}},p={name:"Contexto real — intervalo de datas",decorators:[a=>e.jsx("div",{style:{minHeight:"380px",maxWidth:"640px"},children:e.jsx(a,{})})],render:()=>{const[a,o]=r.useState(""),[n,g]=r.useState("");return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)"},children:[e.jsxs("div",{style:{display:"flex",gap:"var(--s-spacing-medium)"},children:[e.jsx(t,{label:"Data inicial",value:a,onChange:o}),e.jsx(t,{label:"Data final",value:n,onChange:g})]}),a&&n&&e.jsxs("small",{children:["Período: ",e.jsx("strong",{children:a})," até ",e.jsx("strong",{children:n})]})]})}},x={name:"Contexto real — em formulário",render:()=>{const[a,o]=r.useState(""),[n,g]=r.useState(!1);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"var(--s-spacing-x-small)",maxWidth:"320px"},children:[e.jsx(t,{label:"Data de nascimento",value:a,onChange:o}),e.jsx("div",{style:{width:"fit-content"},children:e.jsx(v,{onClick:()=>g(!0),disabled:a.length<10,children:"Continuar"})}),n&&e.jsxs("small",{children:["Nascimento registrado: ",e.jsx("strong",{children:a})]})]})}},q=["Default","WithValue","Disabled","Skeleton","Controlled","WithValidation","WithError","DateRange","InForm"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Default",
  args: {
    label: "Selecione uma data",
    onChange: () => {}
  }
}`,...s.parameters?.docs?.source},description:{story:`Estado base sem valor pré-preenchido.\r
O campo começa em branco.\r
Clique no campo ou no ícone de calendário para abrir o seletor.`,...s.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: "Estado — com valor inicial",
  args: {
    label: "Data de nascimento",
    value: "15/06/1990",
    onChange: () => {}
  }
}`,...i.parameters?.docs?.source},description:{story:"Campo com valor pré-preenchido via prop `value`.\r\nUse para inicializar o campo com uma data conhecida (ex: data de criação do registro).",...i.parameters?.docs?.description}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Estado — desabilitado",
  args: {
    label: "Data (bloqueada)",
    value: "01/01/2025",
    disabled: true,
    onChange: () => {}
  }
}`,...d.parameters?.docs?.source},description:{story:`Estado desabilitado — campo e calendário inativos.\r
Use quando a data não pode ser alterada no contexto atual.`,...d.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Estado — skeleton",
  args: {
    label: "Carregando data...",
    skeleton: true,
    onChange: () => {}
  }
}`,...l.parameters?.docs?.source},description:{story:`Estado skeleton — campo em carregamento.\r
Use enquanto os dados do formulário ainda estão sendo buscados.`,...l.parameters?.docs?.description}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Controlado — com estado externo",
  render: () => {
    const [date, setDate] = useState("01/01/2025");
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        <DatePicker label="Data do agendamento" value={date} onChange={setDate} />\r
        <small>\r
          Valor atual: <strong>{date}</strong>\r
        </small>\r
      </div>;
  }
}`,...c.parameters?.docs?.source},description:{story:"Uso totalmente controlado com `value` + `onChange`.\r\nO valor exibido abaixo do campo sincroniza em tempo real com\r\nqualquer alteração feita por digitação ou seleção no calendário.",...c.parameters?.docs?.description}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Validação — data inválida",
  render: () => {
    const [date, setDate] = useState("");
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        <DatePicker label="Data de vencimento" value={date} onChange={setDate} />\r
        <small>\r
          Tente digitar: <strong>31/02/2025</strong>\r
        </small>\r
      </div>;
  }
}`,...m.parameters?.docs?.source},description:{story:"Validação inline de data inválida.\r\nDigite uma data impossível (ex: `31/02/2025`) para ver a mensagem de erro.\r\nO erro é exibido ao completar os 10 caracteres da máscara.",...m.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Validação — erro do formulário",
  args: {
    label: "Data de entrega",
    error: true,
    textError: "Informe a data de entrega.",
    onChange: () => {}
  }
}`,...u.parameters?.docs?.source},description:{story:"Erro vindo de fora do campo, como uma regra do formulário.",...u.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — intervalo de datas",
  decorators: [Story => <div style={{
    minHeight: "380px",
    maxWidth: "640px"
  }}>\r
        <Story />\r
      </div>],
  render: () => {
    const [start, setStart] = useState("");
    const [end, setEnd] = useState("");
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)"
    }}>\r
        <div style={{
        display: "flex",
        gap: "var(--s-spacing-medium)"
      }}>\r
          <DatePicker label="Data inicial" value={start} onChange={setStart} />\r
          <DatePicker label="Data final" value={end} onChange={setEnd} />\r
        </div>\r
        {start && end && <small>\r
            Período: <strong>{start}</strong> até <strong>{end}</strong>\r
          </small>}\r
      </div>;
  }
}`,...p.parameters?.docs?.source},description:{story:`Seleção de intervalo de datas — dois campos independentes lado a lado.\r
Cada campo tem seu próprio estado e calendário.\r
Padrão comum em filtros de relatório e reservas.`,...p.parameters?.docs?.description}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Contexto real — em formulário",
  render: () => {
    const [birthdate, setBirthdate] = useState("");
    const [submitted, setSubmitted] = useState(false);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "var(--s-spacing-x-small)",
      maxWidth: "320px"
    }}>\r
        <DatePicker label="Data de nascimento" value={birthdate} onChange={setBirthdate} />\r
        <div style={{
        width: "fit-content"
      }}>\r
          <Button onClick={() => setSubmitted(true)} disabled={birthdate.length < 10}>\r
            Continuar\r
          </Button>\r
        </div>\r
        {submitted && <small>\r
            Nascimento registrado: <strong>{birthdate}</strong>\r
          </small>}\r
      </div>;
  }
}`,...x.parameters?.docs?.source},description:{story:`Campo de data em formulário de cadastro.\r
Demonstra o uso integrado com outros campos e o botão de submissão.`,...x.parameters?.docs?.description}}};export{c as Controlled,p as DateRange,s as Default,d as Disabled,x as InForm,l as Skeleton,u as WithError,m as WithValidation,i as WithValue,q as __namedExportsOrder,k as default};
