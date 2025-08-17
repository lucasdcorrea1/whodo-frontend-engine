import React from "react";

import { ComponentConfig } from "@measured/puck";
import { Typography as _Heading } from "@mui/material";
import type { TypographyProps as _HeadingProps } from "@mui/material";
import { Section } from "../../components/Section";
import { WithLayout, withLayout } from "../../components/Layout";

export type HeadingProps = WithLayout<{
  align: "left" | "center" | "right";
  text?: string;
  variant: _HeadingProps["variant"];
}>;

const variantOptions = [
  { value: "h1", label: "Título 1" },
  { value: "h2", label: "Título 2" },
  { value: "h3", label: "Título 3" },
  { value: "h4", label: "Título 4" },
  { value: "h5", label: "Título 5" },
  { value: "h6", label: "Título 6" },
  { value: "subtitle1", label: "Subtítulo 1" },
  { value: "subtitle2", label: "Subtítulo 2" },
  { value: "body1", label: "Texto Normal" },
  { value: "body2", label: "Texto Pequeno" },
];

const HeadingInternal: ComponentConfig<HeadingProps> = {
  fields: {
    text: {
      type: "textarea",
      label: "Texto"
    },
    variant: {
      type: "select",
      options: variantOptions,
      label: "Estilo"
    },
    align: {
      type: "radio",
      options: [
        { label: "Esquerda", value: "left" },
        { label: "Centro", value: "center" },
        { label: "Direita", value: "right" },
      ],
      label: "Alinhamento"
    },
  },
  defaultProps: {
    align: "left",
    text: "Título",
    variant: "h1",
    layout: {
      padding: "8px",
    },
  },
  render: ({ align, text, variant }) => {
    return (
      <Section>
        <_Heading variant={variant}>
          <span style={{ display: "block", textAlign: align, width: "100%" }}>
            {text}
          </span>
        </_Heading>
      </Section>
    );
  },
};

export const Heading = withLayout(HeadingInternal);
