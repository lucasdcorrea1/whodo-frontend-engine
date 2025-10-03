import React from "react";
import { ComponentConfig } from "@measured/puck";
import { WithLayout, withLayout } from "../../../components/Layout";

export type FlexProps = WithLayout<{
  direction: "row" | "column";
  justify: "flex-start" | "center" | "flex-end" | "space-between" | "space-around" | "space-evenly";
  align: "flex-start" | "center" | "flex-end" | "stretch";
  gap: number;
  wrap: "nowrap" | "wrap" | "wrap-reverse";
  padding?: string;
  backgroundColor?: string;
  borderRadius?: string;
  minHeight?: string;
  children?: React.ReactNode;
}>;

const FlexInternal: ComponentConfig<FlexProps> = {
  label: "Flex Container",
  fields: {
    direction: {
      label: "Direção",
      type: "radio",
      options: [
        { label: "Linha (→)", value: "row" },
        { label: "Coluna (↓)", value: "column" },
      ],
    },
    justify: {
      label: "Justificar Conteúdo",
      type: "select",
      options: [
        { label: "Início", value: "flex-start" },
        { label: "Centro", value: "center" },
        { label: "Fim", value: "flex-end" },
        { label: "Espaço Entre", value: "space-between" },
        { label: "Espaço Ao Redor", value: "space-around" },
        { label: "Espaço Uniforme", value: "space-evenly" },
      ],
    },
    align: {
      label: "Alinhar Itens",
      type: "select",
      options: [
        { label: "Início", value: "flex-start" },
        { label: "Centro", value: "center" },
        { label: "Fim", value: "flex-end" },
        { label: "Esticar", value: "stretch" },
      ],
    },
    gap: {
      label: "Espaçamento (px)",
      type: "number",
      min: 0,
    },
    wrap: {
      label: "Quebrar Linha",
      type: "radio",
      options: [
        { label: "Não", value: "nowrap" },
        { label: "Sim", value: "wrap" },
        { label: "Reverso", value: "wrap-reverse" },
      ],
    },
    padding: {
      label: "Padding",
      type: "text",
      placeholder: "Ex: 20px ou 1rem 2rem",
    },
    backgroundColor: {
      label: "Cor de Fundo",
      type: "text",
      placeholder: "Ex: #ffffff ou transparent",
    },
    borderRadius: {
      label: "Borda Arredondada",
      type: "text",
      placeholder: "Ex: 8px",
    },
    minHeight: {
      label: "Altura Mínima",
      type: "text",
      placeholder: "Ex: 200px ou 50vh",
    },
  },
  defaultProps: {
    direction: "row",
    justify: "flex-start",
    align: "flex-start",
    gap: 16,
    wrap: "wrap",
    padding: "0",
    backgroundColor: "transparent",
    borderRadius: "0",
    minHeight: "auto",
  },
  render: ({ 
    direction, 
    justify, 
    align, 
    gap, 
    wrap, 
    padding,
    backgroundColor,
    borderRadius,
    minHeight,
    puck 
  }) => {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: direction,
          justifyContent: justify,
          alignItems: align,
          gap: `${gap}px`,
          flexWrap: wrap,
          padding: padding || "0",
          backgroundColor: backgroundColor || "transparent",
          borderRadius: borderRadius || "0",
          minHeight: minHeight || "auto",
          width: "100%",
          // No modo de edição, mostra uma borda pontilhada
          ...(puck?.isEditing ? {
            border: "2px dashed #ddd",
            minHeight: "80px"
          } : {})
        }}
      >
        {puck?.isEditing ? (
          <div style={{ 
            color: "#999", 
            fontSize: "12px", 
            padding: "8px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "100%"
          }}>
            ↓ Arraste componentes aqui ↓
          </div>
        ) : null}
        {/* Renderiza os children do slot */}
      </div>
    );
  },
};

export const Flex = withLayout(FlexInternal);





