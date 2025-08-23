import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Button as _Button } from "@mui/material";
import { IconField } from "../Text/customfield";
import { WithLayout, withLayout } from "../../components/Layout";

// Importações dinâmicas dos ícones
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

// Função para resolver ícones do react-icons
const getIconComponent = (iconName?: string) => {
  if (!iconName) return null;
  
  // Tenta encontrar o ícone em todas as bibliotecas
  const iconLibraries = [
    SiIcons, FaIcons, MdIcons, IoIcons, BsIcons, 
    AiIcons, BiIcons, FiIcons, HiIcons, RiIcons
  ];
  
  for (const library of iconLibraries) {
    const IconComponent = library[iconName as keyof typeof library];
    if (IconComponent && typeof IconComponent === 'function') {
      return IconComponent;
    }
  }
  
  return null;
};

export type ButtonProps = WithLayout<{
  label: string;
  href: string;
  variant: "contained" | "outlined" | "text";
  color: "primary" | "secondary";
  fullWidth: true | false;
  size: "small" | "medium" | "large";
  icon: string;
  align: "left" | "center" | "right";
  borderRadius: number;
  minWidth: number;
  alertMode: "none" | "simple" | "filled";
}>;

export const ButtonInternal: ComponentConfig<ButtonProps> = {
  label: "Button",
  fields: {
    label: { type: "text", label: "Texto do botão" },
    href: { type: "text", label: "Link" },
    icon: {
      type: "custom",
      render: ({ value, onChange }) => (
        <IconField
          label="Ícone"
          value={value}
          onChange={onChange}
        />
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
        { label: "primary", value: "primary" },
        { label: "secondary", value: "secondary" },
      ],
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
    icon: "FaHome", // Mudando para um ícone do react-icons
    align: "left",
    borderRadius: 8,
    minWidth: 0,
    alertMode: "none",
  },
  render: ({ href, variant, label, puck, color, fullWidth, size, icon, align, borderRadius, minWidth, alertMode }) => {
    const IconComponent = getIconComponent(icon);
    
    return (
      <div style={{ display: "flex", justifyContent: align }}>
        <_Button
          href={puck.isEditing ? "#" : href}
          variant={variant}
          color={color}
          size={size}
          fullWidth={fullWidth}
          tabIndex={puck.isEditing ? -1 : undefined}
          startIcon={IconComponent ? React.createElement(IconComponent) : undefined}
          sx={{ 
            borderRadius: borderRadius, 
            minWidth: minWidth,
            transform: alertMode === "simple" ? "translateY(-5px)" : "none",
            animation: alertMode === "simple" ? "simple 0.3s ease-in-out" : "none",
            "@keyframes simple": {
              "0%": { transform: "translateY(-5px)" },
              "100%": { transform: "translateY(0px)" },
            },
            animationDuration: alertMode === "simple" ? "0.3s" : "0s",
            animationTimingFunction: alertMode === "simple" ? "ease-in-out" : "none",
            animationIterationCount: alertMode === "simple" ? "infinite" : "none",
            animationDirection: alertMode === "simple" ? "alternate" : "none",
            animationFillMode: alertMode === "simple" ? "forwards" : "none",
            animationPlayState: alertMode === "simple" ? "running" : "paused",
          }}
        >
          {label}
        </_Button>
      </div>
    );
  },
};

export const Button = withLayout(ButtonInternal as ComponentConfig<ButtonProps>); 