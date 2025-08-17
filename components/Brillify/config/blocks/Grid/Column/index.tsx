import React from "react";
import { ComponentConfig, Slot } from "@measured/puck";
import { Section } from "../../../components/Section";
import { withLayout } from "../../../components/Layout";

export type ColumnProps = {
  numColumns: number;
  gap: number;
  items: Slot;
  content: Slot;
};

export const ColumnInternal: ComponentConfig<ColumnProps> = {
  label: "Colunas",
  fields: {
    numColumns: {
      type: "number",
      label: "Número de Colunas",
      min: 1,
      max: 12,
    },
    gap: {
      label: "Espaçamento",
      type: "number",
      min: 0,
    },
    items: {
      type: "slot",
    },
    content: {
      type: "slot"
    }
  },
  defaultProps: {
    numColumns: 4,
    gap: 24,
    items: [],
    content: []
  },
  
  render: ({ gap, numColumns, items: Items, content: Content, puck }) => {
    return (
      <Section>
        <Items
          style={{
            display: "grid",
            flexDirection: "column",
            width: "auto",
            gap,
            gridTemplateColumns: `repeat(${numColumns}, 1fr)`,
          }}
        />
      </Section>
    );
  },
};

export const Column = withLayout(ColumnInternal);
