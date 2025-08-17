import React from "react";
import { ComponentConfig, Slot } from "@measured/puck";
import { Section } from "../../../components/Section";
import { WithLayout, withLayout } from "../../../components/Layout";


export type ContainerProps = WithLayout<{
  justifyContent: "start" | "center" | "end";
  // direction: "row" | "column";
  gap: number;
  wrap: "wrap" | "nowrap";
  items: Slot;
}>;

const ContainerInternal: ComponentConfig<ContainerProps> = {
  label: "Container",
  fields: {
    // direction: {
    //   label: "Direction",
    //   type: "radio",
    //   options: [
    //     { label: "Row", value: "row" },
    //     { label: "Column", value: "column" },
    //   ],
    // },
    justifyContent: {
      label: "Justify Content",
      type: "radio",
      options: [
        { label: "Start", value: "start" },
        { label: "Center", value: "center" },
        { label: "End", value: "end" },
      ],
    },
    gap: {
      label: "Gap",
      type: "number",
      min: 0,
    },
    wrap: {
      label: "Wrap",
      type: "radio",
      options: [
        { label: "true", value: "wrap" },
        { label: "false", value: "nowrap" },
      ],
    },
    items: {
      type: "slot",
    },
  },
  defaultProps: {
    justifyContent: "start",
    // direction: "row",
    gap: 24,
    wrap: "wrap",
    layout: {
      grow: true,
    },
    items: [],
  },
  render: ({ justifyContent, gap, wrap, items: Items }) => {
    return (
      <Section>
        <Items
          style={{
            display: "flex",
            width: "auto",
            justifyContent,
            // flexDirection: direction,
            gap,
            // flex: 1,
            // flexWrap: wrap,
          }}
          disallow={["Hero", "Stats"]}
        />
      </Section>
    );
  },
};

export const Container = withLayout(ContainerInternal);
