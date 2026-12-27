import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import Button from "../Button/Button";
import RadioGroup from "./RadioGroup";

const periodos = [
  { value: "manha", label: "Manhã, das 8h às 12h" },
  { value: "tarde", label: "Tarde, das 13h às 18h" },
  { value: "noite", label: "Noite, das 18h às 21h" },
];

const meta: Meta<typeof RadioGroup> = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
O **RadioGroup** deixa a pessoa escolher uma opção entre poucas, todas visíveis.

### Teclado
- **Tab** entra e sai do grupo uma vez só
- **Setas** mudam a opção marcada

### Quando usar
- De duas a cinco opções que vale a pena comparar

### Quando não usar
- Muitas opções: use \`InputSelect\`
- Ligar ou desligar algo: use \`Switch\`
        `,
      },
    },
  },
  args: { label: "Período da entrega", options: periodos },
  argTypes: {
    label: { control: "text", description: "Nome do grupo." },
    options: {
      control: "object",
      description: "Opções: `value`, `label` e `disabled`.",
    },
    value: { control: "text", description: "Valor controlado." },
    onChange: {
      action: "onChange",
      description: "Recebe o `value` da opção escolhida.",
    },
    direction: { control: "inline-radio", options: ["column", "row"] },
    disabled: { control: "boolean" },
    required: { control: "boolean" },
    error: { control: "boolean" },
    textError: { control: "text", description: "Como corrigir o erro." },
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Default: Story = {};

export const Row: Story = {
  name: "Direção — linha",
  args: { direction: "row" },
};

export const Selected: Story = {
  name: "Estado — com opção marcada",
  render: (args) => {
    const [periodo, setPeriodo] = useState("tarde");
    return <RadioGroup {...args} value={periodo} onChange={setPeriodo} />;
  },
};

export const DisabledOption: Story = {
  name: "Estado — opção indisponível",
  args: {
    options: periodos.map((periodo) => ({
      ...periodo,
      disabled: periodo.value === "noite",
    })),
  },
};

export const Disabled: Story = {
  name: "Estado — desabilitado",
  args: { disabled: true, value: "manha" },
};

export const Error: Story = {
  name: "Estado — erro",
  args: { error: true, textError: "Escolha um período para a entrega." },
};

export const InForm: Story = {
  name: "Contexto real — em formulário",
  render: (args) => {
    const [periodo, setPeriodo] = useState<string>();
    const [enviado, setEnviado] = useState(false);
    return (
      <form
        noValidate
        onSubmit={(evento) => {
          evento.preventDefault();
          setEnviado(true);
        }}
        style={{ display: "grid", gap: "var(--s-spacing-medium)" }}
      >
        <RadioGroup
          {...args}
          name="periodo"
          value={periodo}
          onChange={setPeriodo}
          required
          error={enviado && !periodo}
          textError="Escolha um período para a entrega."
        />
        <Button type="submit">Agendar entrega</Button>
      </form>
    );
  },
};
