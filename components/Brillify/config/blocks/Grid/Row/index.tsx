import React from "react";
import { ComponentConfig, Slot } from "@measured/puck";
import { Section } from "../../../components/Section";
import { withLayout } from "../../../components/Layout";

export type RowProps = {
  numRows: number;
  gap: number;
  items: Slot;
  content: Slot;
};

export const RowInternal: ComponentConfig<RowProps> = {
  label: "Linhas",
  fields: {
    numRows: {
      type: "number",
      label: "Número de Linhas",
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
    numRows: 4,
    gap: 24,
    items: [],
    content: []
  },
  
  render: ({ gap, numRows, items: Items, content: Content, puck }) => {
    return (
      <Section style={{ display: "flex", justifyContent: "center" }}>
        <Items
          style={{
            display: "grid",
            flexDirection: "row",
            width: "auto",
            minHeight: 120,
            gap,
            gridTemplateRows: `repeat(${numRows}, minmax(64px, auto))`,
          }}
        />
      </Section>
    );
  },
};

export const Row = withLayout(RowInternal);
