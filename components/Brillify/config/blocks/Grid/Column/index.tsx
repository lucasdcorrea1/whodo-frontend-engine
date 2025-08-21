import React from "react";
import { ComponentConfig, Slot } from "@measured/puck";
import { Section } from "../../../components/Section";
import { withLayout } from "../../../components/Layout";

export type ColumnProps = {
  numColumns: number;
  gap: number;
  items: Slot;
  justifyContent: "start" | "center" | "end";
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
    justifyContent: {
      label: "Alinhamento",
      type: "radio",
      options: [
        { label: "Start", value: "start" },
        { label: "Center", value: "center" },
        { label: "End", value: "end" },
      ],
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
      type: "slot",
    },
    
  },
  defaultProps: {
    numColumns: 4,
    gap: 24,
    items: [],
    content: [],
    justifyContent: "center",
  },

  render: ({ gap, numColumns, items: Items, content: Content, puck, justifyContent }) => {
    return (
      <Section style={{ display: "flex", justifyContent }}>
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
