# 01 · Começar

Do zero até a primeira tela. Testado com Vite 7 (React 18) e Next.js 15 (React 19, App Router e Pages Router).

## 1. Instalar

```bash
npm install design-system-zeroz
```

Precisa de React 18 ou 19. Os tipos TypeScript já vêm no pacote.

Os estilos vêm junto com os componentes. Não é preciso importar CSS nem alterar o `<html>`.

> **Os estilos não apareceram?** Algumas ferramentas não carregam CSS de pacotes. Importe uma vez, no arquivo de entrada: `import "design-system-zeroz/styles.css";`

O Zeroz só estiliza os próprios componentes e o que você coloca dentro deles, como um `<h2>` em um `Card`. As classes começam com `zz-`, para não se misturar com as suas.

Em um projeto novo, vale aplicar a mesma base à página inteira: zera margens e estiliza `h1`–`h6`, `p`, `label`, `strong` e `small`.

```ts
import "design-system-zeroz/reset.css";
```

Em um projeto que já tem estilos, deixe o reset de fora.

## 2. Preparar a página

O Zeroz não pinta o fundo da página. Adicione ao seu CSS:

```css
body {
  background: var(--s-color-background-default);
}
```

Marca e tema são atributos opcionais do `<html>`:

| Atributo | Valores |
|---|---|
| `data-company` | ausente = `zeroz` (roxo); `whitelabel` (azul) ou um nome seu, como em [03 · Identidade visual](03-identidade-visual.md) |
| `data-theme` | ausente = claro; `dark` = escuro |

## 3. Primeira tela

```tsx
import { useState } from "react";
import { Button, Input, Page } from "design-system-zeroz";

export function CadastroDeMotorista() {
  const [nome, setNome] = useState("");
  const [enviado, setEnviado] = useState(false);
  const semNome = enviado && nome.trim() === "";

  return (
    <Page namePage="Novo motorista">
      <form
        noValidate
        onSubmit={(evento) => {
          evento.preventDefault();
          setEnviado(true);
        }}
      >
        <Input
          label="Nome completo"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
          error={semNome}
          textError="Informe o nome como aparece na CNH."
        />
        <Button type="submit">Cadastrar motorista</Button>
      </form>
    </Page>
  );
}
```

## Next.js

Importe direto, inclusive em Server Components. Não é preciso criar arquivo com `"use client"` nem desligar o SSR.

```tsx
import { Button } from "design-system-zeroz/Button";
```

No App Router, prefira o caminho do componente, como acima. Importar de `design-system-zeroz` também funciona, mas uma página de servidor passa a carregar todos os componentes.

Em Server Components, use `CardHeader`, `CardContent` e `CardFooter`. A forma com ponto (`Card.Header`) só funciona em arquivos com `"use client"`.

## Modo escuro

O tema não segue o sistema sozinho. Para respeitar a preferência da pessoa:

```ts
const consulta = window.matchMedia("(prefers-color-scheme: dark)");

function aplicarTema() {
  if (consulta.matches) document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
}

aplicarTema();
consulta.addEventListener("change", aplicarTema);
```

## React Hook Form

`Input` recebe a referência por `inputRef`, não por `ref`:

```tsx
const { ref, ...campo } = register("email");

<Input {...campo} inputRef={ref} label="E-mail" />
```

Os campos que não entregam o evento nativo (`InputSelect`, `InputNumber`, `DatePicker`, `InputTime`, `Checkbox`, `Switch`, `RadioGroup`) precisam do `Controller`.

## O que o `onChange` entrega

É a maior fonte de erro ao começar. Confira:

| Você recebe | Componentes |
|---|---|
| O evento (`evento.target.value`) | `Input`, `TextArea` |
| O valor direto | `InputSelect`, `InputNumber`, `DatePicker`, `InputTime`, `Slider`, `InputSearch`, `FileUploader`, `ImageUploader`, `RadioGroup` |
| `true` ou `false` | `Checkbox`, `Switch` |
| Nada: o `onChange` só avisa que a opção foi escolhida | `RadioButton` |

## Problemas comuns

| Sintoma | Causa e solução |
|---|---|
| Componentes sem estilo | Importe `design-system-zeroz/styles.css` no arquivo de entrada |
| Nome do ícone aparece escrito (`arrow_back`) | A fonte Material Symbols, vinda do Google Fonts, não carregou. Verifique a rede e a CSP (`fonts.googleapis.com` e `fonts.gstatic.com`) |
| `useRef is not a function` ou `document is not defined` | A versão instalada é a 0.3.96 ou anterior. Atualize |
| O botão não envia o formulário | `Button` e `ButtonIcon` são `type="button"` por padrão. Passe `type="submit"` |
| `Checkbox` ou `Switch` não muda ao clicar | Com `checked`, ele mostra só o que você passa. Atualize o valor no `onChange` |
| Aviso `is deprecated` no console | A prop mudou de nome. O aviso diz qual usar; a antiga ainda funciona |
| Margem em volta da página | É a do navegador. Importe `design-system-zeroz/reset.css` |

Próximo passo: [02 · Componentes](02-componentes.md).
