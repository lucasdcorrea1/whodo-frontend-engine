import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Button as _Button } from "@mui/material";
import { alpha } from "@mui/material/styles";
import { IconField } from "../Text/customfield";
import ColorField from "../Text/customfield/ColorField"; 
import { WithLayout, withLayout } from "../../components/Layout";

import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";
import * as IoIcons from "react-icons/io5";
import * as BsIcons from "react-icons/bs";
import * as AiIcons from "react-icons/ai";
import * as BiIcons from "react-icons/bi";
import * as FiIcons from "react-icons/fi";
import * as HiIcons from "react-icons/hi2";
import * as RiIcons from "react-icons/ri";
import * as SiIcons from "react-icons/si";

const getIconComponent = (iconName?: string) => {
  if (!iconName) return null;
  const iconLibraries = [
    SiIcons,
    FaIcons,
    MdIcons,
    IoIcons,
    BsIcons,
    AiIcons,
    BiIcons,
    FiIcons,
    HiIcons,
    RiIcons,
  ];
  for (const library of iconLibraries) {
    const IconComponent = (library as any)[iconName as keyof typeof library];
    if (IconComponent && typeof IconComponent === "function") {
      return IconComponent;
    }
  }
  return null;
};

const isValidHex = (c?: string) => !!c && /^#([0-9A-F]{3}){1,2}$/i.test(c);
const ensureHex = (c?: string, fallback = "#1976d2") => (isValidHex(c) ? (c as string) : fallback);

export type ButtonProps = WithLayout<{
  label: string;
  href: string;
  variant: "contained" | "outlined" | "text";
  color: "primary" | "secondary" | "custom";
  fullWidth: true | false;
  size: "small" | "medium" | "large";
  icon: string;
  align: "left" | "center" | "right";
  borderRadius: number;
  minWidth: number;
  alertMode: "none" | "simple" | "filled";
  customBgColor?: string;
  customTextColor?: string;
}>;

export const ButtonInternal: ComponentConfig<ButtonProps> = {
  label: "Botão",
  fields: {
    label: { type: "text", label: "Texto do botão" },
    href: { type: "text", label: "Link" },
    icon: {
      type: "custom",
      render: ({ value, onChange }) => (
        <IconField label="Ícone" value={value} onChange={onChange} />
      ),
    },
    alertMode: {
      label: "Modo de alerta",
      type: "radio",
      options: [
        { label: "none", value: "none" },
        { label: "simple", value: "simple" },
        { label: "filled", value: "filled" },
      ],
    },
    align: {
      label: "Alinhamento",
      type: "radio",
      options: [
        { label: "left", value: "left" },
        { label: "center", value: "center" },
        { label: "right", value: "right" },
      ],
    },
    variant: {
      label: "Variante",
      type: "radio",
      options: [
        { label: "contained", value: "contained" },
        { label: "outlined", value: "outlined" },
        { label: "text", value: "text" },
      ],
    },
    borderRadius: {
      label: "Borda",
      type: "number",
      placeholder: "8",
    },
    color: {
      label: "Cor",
      type: "radio",
      options: [
        { label: "Primária", value: "primary" },
        { label: "Secundária", value: "secondary" },
        { label: "Personalizada", value: "custom" },
      ],
    },
   // em cada field custom:
    customBgColor: {
      label: "Cor de fundo (custom)",
      type: "custom",
      render: ({ value, onChange }) => (
        <ColorField
          label="Fundo"
          value={value as string}
          onChange={onChange}
          defaultColor="#1976d2"
        />
      ),
    },
    customTextColor: {
      label: "Cor do texto (custom)",
      type: "custom",
      render: ({ value, onChange }) => (
        <ColorField
          label="Texto"
          value={value as string}
          onChange={onChange}
          defaultColor="#ffffff"
        />
      ),
    },

    fullWidth: {
      label: "Largura Total",
      type: "radio",
      options: [
        { label: "true", value: true },
        { label: "false", value: false },
      ],
    },
    size: {
      label: "Tamanho",
      type: "radio",
      options: [
        { label: "small", value: "small" },
        { label: "medium", value: "medium" },
        { label: "large", value: "large" },
      ],
    },
    minWidth: {
      label: "Largura Mínima",
      type: "number",
      placeholder: "0",
    },
  },
  defaultProps: {
    label: "Button",
    href: "#",
    variant: "contained",
    color: "primary",
    fullWidth: false,
    size: "medium",
    icon: "FaHome",
    align: "left",
    borderRadius: 8,
    minWidth: 0,
    alertMode: "none",
    customBgColor: "#1976d2",
    customTextColor: "#ffffff",
  },
  render: ({
    href,
    variant,
    label,
    puck,
    color,
    fullWidth,
    size,
    icon,
    align,
    borderRadius,
    minWidth,
    alertMode,
    customBgColor,
    customTextColor,
  }) => {
    const IconComponent = getIconComponent(icon);

    const isCustom = color === "custom";
    const bg = ensureHex(customBgColor, "#1976d2");
    const fg = ensureHex(customTextColor, "#ffffff");

    const alertStyles =
      alertMode === "simple"
        ? {
            transform: "translateY(-5px)",
            animation: "simple 0.6s ease-in-out infinite alternate",
            "@keyframes simple": {
              "0%": { transform: "translateY(-5px)" },
              "100%": { transform: "translateY(0px)" },
            },
          }
        : alertMode === "filled"
        ? {
            animation: "pulse 1.6s ease-in-out infinite",
            "@keyframes pulse": {
              "0%": { boxShadow: `0 0 0 0 ${alpha(isCustom ? bg : "currentColor", 0.4)}` },
              "70%": { boxShadow: `0 0 0 12px ${alpha(isCustom ? bg : "currentColor", 0)}` },
              "100%": { boxShadow: `0 0 0 0 ${alpha(isCustom ? bg : "currentColor", 0)}` },
            },
          }
        : {};

    const customSx = isCustom
      ? (
          variant === "contained"
            ? {
                backgroundColor: bg,
                color: fg,
                "&:hover": { filter: "brightness(0.9)" },
              }
            : variant === "outlined"
            ? {
                color: fg,
                borderColor: bg,
                "&:hover": {
                  backgroundColor: alpha(bg, 0.08),
                  borderColor: bg,
                },
              }
            : // text
              {
                color: fg,
                "&:hover": { backgroundColor: alpha(fg, 0.08) },
              }
        )
      : {};

    return (
      <div style={{ display: "flex", justifyContent: align }}>
        <_Button
          href={puck.isEditing ? "#" : href}
          variant={variant}
          color={isCustom ? undefined : (color as any)} // ⬅️ usa paleta do tema quando não for custom
          size={size}
          fullWidth={fullWidth}
          tabIndex={puck.isEditing ? -1 : undefined}
          startIcon={IconComponent ? React.createElement(IconComponent) : undefined}
          sx={{
            borderRadius,
            minWidth,
            ...customSx,
            ...alertStyles,
          }}
        >
          {label}
        </_Button>
      </div>
    );
  },
};

export const Button = withLayout(ButtonInternal as ComponentConfig<ButtonProps>);
