import React from "react";
import { ComponentConfig, Slot } from "@measured/puck";
import { WithLayout, withLayout } from "../../../components/Layout";

export type BoxProps = WithLayout<{
  width?: string;
  height?: string;
  minWidth?: string;
  minHeight?: string;
  maxWidth?: string;
  maxHeight?: string;
  padding?: string;
  margin?: string;
  backgroundColor?: string;
  border?: string;
  borderRadius?: string;
  boxShadow?: string;
  display?: "block" | "inline-block" | "flex" | "inline-flex" | "grid";
  items: Slot;
}>;

const BoxInternal: ComponentConfig<BoxProps> = {
  label: "Box",
  fields: {
    width: {
      label: "Largura",
      type: "text",
      placeholder: "Ex: 100%, 300px, auto",
    },
    height: {
      label: "Altura",
      type: "text",
      placeholder: "Ex: 100px, auto",
    },
    minWidth: {
      label: "Largura Mínima",
      type: "text",
      placeholder: "Ex: 200px",
    },
    minHeight: {
      label: "Altura Mínima",
      type: "text",
      placeholder: "Ex: 100px",
    },
    maxWidth: {
      label: "Largura Máxima",
      type: "text",
      placeholder: "Ex: 1200px",
    },
    maxHeight: {
      label: "Altura Máxima",
      type: "text",
      placeholder: "Ex: 500px",
    },
    padding: {
      label: "Padding",
      type: "text",
      placeholder: "Ex: 20px ou 1rem 2rem",
    },
    margin: {
      label: "Margin",
      type: "text",
      placeholder: "Ex: 20px ou 1rem 2rem",
    },
    backgroundColor: {
      label: "Cor de Fundo",
      type: "text",
      placeholder: "Ex: #ffffff, transparent",
    },
    border: {
      label: "Borda",
      type: "text",
      placeholder: "Ex: 1px solid #ccc",
    },
    borderRadius: {
      label: "Borda Arredondada",
      type: "text",
      placeholder: "Ex: 8px",
    },
    boxShadow: {
      label: "Sombra",
      type: "text",
      placeholder: "Ex: 0 2px 4px rgba(0,0,0,0.1)",
    },
    display: {
      label: "Display",
      type: "select",
      options: [
        { label: "Block", value: "block" },
        { label: "Inline Block", value: "inline-block" },
        { label: "Flex", value: "flex" },
        { label: "Inline Flex", value: "inline-flex" },
        { label: "Grid", value: "grid" },
      ],
    },
    items: {
      type: "slot",
    },
  },
  defaultProps: {
    width: "auto",
    height: "auto",
    padding: "0",
    margin: "0",
    backgroundColor: "transparent",
    display: "block",
    items: [],
  },
  render: ({ 
    width,
    height,
    minWidth,
    minHeight,
    maxWidth,
    maxHeight,
    padding,
    margin,
    backgroundColor,
    border,
    borderRadius,
    boxShadow,
    display,
    items: Items,
    puck
  }) => {
    return (
      <div
        style={{
          width: width || "auto",
          height: height || "auto",
          minWidth: minWidth || "unset",
          minHeight: minHeight || "unset",
          maxWidth: maxWidth || "none",
          maxHeight: maxHeight || "none",
          padding: padding || "0",
          margin: margin || "0",
          backgroundColor: backgroundColor || "transparent",
          border: border || "none",
          borderRadius: borderRadius || "0",
          boxShadow: boxShadow || "none",
          display: display || "block",
          // No modo de edição, mostra indicador visual
          ...(puck?.isEditing ? {
            outline: "1px dashed #ccc",
            minHeight: minHeight || "40px"
          } : {})
        }}
      >
        <Items />
      </div>
    );
  },
};

export const Box = withLayout(BoxInternal);





