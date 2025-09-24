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

// Componente React separado que usa hooks
const ColumnRenderer: React.FC<{
  gap: number;
  numColumns: number;
  items: any;
  justifyContent: "start" | "center" | "end";
}> = ({ 
  gap, 
  numColumns, 
  items: Items, 
  justifyContent 
}) => {
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => {
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  return (
    <Section style={{ display: "flex", justifyContent }}>
      <Items
        style={{
          display: isMobile ? "flex" : "grid",
          flexDirection: isMobile ? "column" : "row",
          width: "auto",
          minWidth: `calc(100vw / ${numColumns})`,
          gap,
          ...(isMobile ? {} : { gridTemplateColumns: `repeat(${numColumns}, minmax(64px, auto))`, gridAutoRows: `minmax(64px, auto)` }),
        }}
      />
    </Section>
  );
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

  // Agora a função render apenas retorna o componente React
  render: ({ gap, numColumns, items, justifyContent }) => (
    <ColumnRenderer 
      gap={gap}
      numColumns={numColumns}
      items={items}
      justifyContent={justifyContent}
    />
  ),
};

export const Column = withLayout(ColumnInternal);
