import React from "react";
import { ComponentConfig, Slot } from "@measured/puck";
import { Section } from "../../../components/Section";
import { withLayout } from "../../../components/Layout";

export type StackProps = {
  direction: "vertical" | "horizontal";
  spacing: number;
  align: "start" | "center" | "end" | "stretch";
  justify: "start" | "center" | "end" | "space-between";
  items: Slot;
};

export const StackInternal: ComponentConfig<StackProps> = {
  label: "Stack",
  fields: {
    direction: {
      type: "radio",
      label: "Direção",
      options: [
        { label: "Vertical", value: "vertical" },
        { label: "Horizontal", value: "horizontal" },
      ],
    },
    spacing: {
      type: "number",
      label: "Espaçamento",
      min: 0,
    },
    align: {
      type: "radio",
      label: "Alinhamento",
      options: [
        { label: "Início", value: "start" },
        { label: "Centro", value: "center" },
        { label: "Fim", value: "end" },
        { label: "Esticar", value: "stretch" },
      ],
    },
    justify: {
      type: "radio",
      label: "Justificação",
      options: [
        { label: "Início", value: "start" },
        { label: "Centro", value: "center" },
        { label: "Fim", value: "end" },
        { label: "Espaço Entre", value: "space-between" },
      ],
    },
    items: {
      type: "slot",
    },
  },
  defaultProps: {
    direction: "vertical",
    spacing: 16,
    align: "start",
    justify: "start",
    items: [],
  },
  render: ({ direction, spacing, align, justify, items: Items }) => {
    return (
      <Section>
        <Items
          style={{
            display: "flex",
            flexDirection: direction === "vertical" ? "column" : "row",
            gap: spacing,
            alignItems: align,
            justifyContent: justify,
            width: "100%",
          }}
        />
      </Section>
    );
  },
};

export const Stack = withLayout(StackInternal); 