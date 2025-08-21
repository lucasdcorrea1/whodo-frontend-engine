import { ComponentConfig } from "@measured/puck";
import { Section } from "../../components/Section";
import { WithLayout, withLayout } from "../../components/Layout";
import { TypographyConfig } from "./customfield/TypographyField";
import TypographyField from "./customfield/TypographyField";
import { CustomAccordion } from "../../../../fields/AccordeonField/AccordeonField";
import { TextFields } from "@mui/icons-material";

export type TextProps = WithLayout<{
  typography: TypographyConfig;
  text?: string;
  maxWidth?: string;
}>;

const TextInner: ComponentConfig<TextProps> = {
  label: "Texto",
  fields: {
    text: {
      type: "text",
      label: "Texto",
      placeholder: "Digite seu texto aqui..."
    },
    typography: {
      type: "custom",
      label: "Tipografia",
      render: ({ onChange, value }) => (
        <CustomAccordion
          label="Tipografia"
          icon={<TextFields />}
          panelId={`panel-typography`}
        >
          <TypographyField onChange={onChange} value={value} />
        </CustomAccordion>
      ),
    },
    maxWidth: {
      type: "text",
      label: "Largura máxima",
      placeholder: "Largura máxima"
    },
  },
  defaultProps: {
    text: "Digite seu texto aqui...",
    typography: {
      fontFamily: "Hero Section",
      weight: "Medium",
      size: "30px",
      color: "#000000",
      align: "left",
    },
  },
  render: ({ typography, text, maxWidth }) => {
    const getTextWeight = () => {
      switch (typography.weight) {
        case "Semi Bold":
          return 600;
        case "Extra Bold":
          return 800;
        case "Bold":
          return 700;
        case "Medium":
          return 500;
        case "Regular":
          return 400;
        default:
          return 300; // Light
      }
    };

    return (
      <Section maxWidth={maxWidth}>
        <span
          style={{
            lineHeight: 1.5,
            padding: "8px",
            color: typography.color,
            display: "flex",
            textAlign: typography.align,
            width: "100%",
            fontSize: typography.size,
            fontFamily: typography.fontFamily,
            fontWeight: getTextWeight(),
            maxWidth,
            justifyContent:
              typography.align === "center"
                ? "center"
                : typography.align === "right"
                ? "flex-end"
                : "flex-start",
          }}
        >
          {text}
        </span>
      </Section>
    );
  },
};

export const Text = withLayout(TextInner);

