import React from "react";
import { ComponentConfig, Slot } from "@measured/puck";
import { Section } from "../../../components/Section";
import { withLayout } from "../../../components/Layout";

export type GridProps = {
  numColumns: number;
  gap: number;
  items: Slot;
  content: Slot;
};

export const GridInternal: ComponentConfig<GridProps> = {
  label: "Grade",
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
          // className={getClassName()}
          // disallow={["Hero", "Stats"]}
          // className={getClassName()}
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

export const Grid = withLayout(GridInternal);
