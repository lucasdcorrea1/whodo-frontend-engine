import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Box, Typography } from "@mui/material";
import { WithLayout, withLayout } from "../../components/Layout";
import IconField from "../Text/customfield/IconField";
import ColorField from "../Text/customfield/ColorField";
import ImageUploadField from "../Text/customfield/ImageUploadField";
import { Home, Settings, Person, Email, Phone, LocationOn, Star, Favorite, ShoppingCart, Search, Menu, Close } from "@mui/icons-material";
// Mapeamento de ícones disponíveis
const iconLibraries: Record<string, React.ComponentType<any>> = {
  Home, Settings, Person, Email, Phone, LocationOn, Star, Favorite, ShoppingCart, Search, Menu, Close
};

export type ScrollBannerProps = WithLayout<{
  speed?: number;
  backgroundColor?: string;
  height?: string;
  gap?: number;
  maxImageWidth?: string; // Largura máxima para todas as imagens
  maxImageHeight?: string; // Altura máxima para todas as imagens
  items: Array<{
    type: "text" | "icon" | "image";
    content: string; // Texto, nome do ícone, ou URL da imagem
    color?: string; // Cor do texto ou ícone
    fontSize?: string; // Tamanho da fonte/ícone
    imageWidth?: string; // Largura da imagem (apenas para imagens)
    imageHeight?: string; // Altura da imagem (apenas para imagens)
    // Campos específicos para texto com ícone
    textIcon?: string; // Ícone para acompanhar o texto
    textIconPosition?: "left" | "right"; // Posição do ícone em relação ao texto
    textIconColor?: string; // Cor do ícone do texto
  }>;
}>;

const ScrollBannerComponent = ({ 
  speed = 50, 
  backgroundColor = "#000000", 
  height = "60px",
  gap = 40,
  maxImageWidth = "120px",
  maxImageHeight = "50px",
  items 
}: ScrollBannerProps) => {
  const getIconComponent = (iconName?: string) => {
    if (!iconName) return null;
    
    // Remove prefixos para buscar o ícone
    const cleanIconName = iconName.replace(/^(Fa|Si|Ai)/, "");
    const IconComponent = iconLibraries[cleanIconName] || iconLibraries[iconName];
    
    return IconComponent || null;
  };

  const renderItem = (item: ScrollBannerProps['items'][0], index: number) => {
    const key = `item-${index}`;
    
    switch (item.type) {
      case "text":
        const TextIconComponent = getIconComponent(item.textIcon);
        
        return (
          <Box
            key={key}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              gap: 1,
              mr: `${gap}px`,
              whiteSpace: "nowrap"
            }}
          >
            {TextIconComponent && item.textIconPosition === "left" && (
              <Box
                component={TextIconComponent}
                sx={{
                  color: item.textIconColor || item.color || "#FFFFFF",
                  fontSize: item.fontSize || "1.25rem"
                }}
              />
            )}
            <Typography
              variant="h6"
              component="span"
              sx={{
                color: item.color || "#FFFFFF",
                fontSize: item.fontSize || "1.25rem",
                whiteSpace: "nowrap"
              }}
            >
              {item.content}
            </Typography>
            {TextIconComponent && item.textIconPosition === "right" && (
              <Box
                component={TextIconComponent}
                sx={{
                  color: item.textIconColor || item.color || "#FFFFFF",
                  fontSize: item.fontSize || "1.25rem"
                }}
              />
            )}
          </Box>
        );
      
      case "icon":
        const IconComponent = getIconComponent(item.content);
        if (!IconComponent) return null;
        
        return (
          <Box
            key={key}
            component={IconComponent}
            sx={{
              color: item.color || "#FFFFFF",
              fontSize: item.fontSize || "1.5rem",
              display: "inline-flex",
              alignItems: "center",
              mr: `${gap}px`
            }}
          />
        );
      
      case "image":
        // Usa imageUpload se disponível, senão usa content como fallback
        const imageSrc = (item as any).imageUpload || item.content;
        if (!imageSrc) return null;
        
        return (
          <Box
            key={key}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              mr: `${gap}px`,
              flexShrink: 0,
              width: item.imageWidth && item.imageWidth !== "auto" ? 
                `min(${item.imageWidth}, ${maxImageWidth})` : 
                maxImageWidth,
              height: item.imageHeight && item.imageHeight !== "40px" ? 
                `min(${item.imageHeight}, ${maxImageHeight})` : 
                maxImageHeight,
              overflow: "hidden"
            }}
          >
            <Box
              component="img"
              src={imageSrc}
              alt={`Banner item ${index + 1}`}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block"
              }}
            />
          </Box>
        );
      
      default:
        return null;
    }
  };

  // Triplica os itens para criar efeito infinito sem gaps
  const triplicatedItems = [...items, ...items, ...items];

  return (
    <Box
      sx={{
        width: "100%",
        height,
        overflow: "hidden",
        backgroundColor,
        display: "flex",
        alignItems: "center",
        position: "relative"
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          whiteSpace: "nowrap",
          animation: `scrollBanner ${items.length * (60 / speed)}s linear infinite`,
          "@keyframes scrollBanner": {
            "0%": { 
              transform: "translateX(0%)" 
            },
            "100%": { 
              transform: "translateX(-33.333%)" 
            }
          }
        }}
      >
        {triplicatedItems.map((item, index) => renderItem(item, index))}
      </Box>
    </Box>
  );
};

const config = {
  fields: {
    label: "Banner Animado",
    speed: {
      type: "number",
      label: "Velocidade (1-100)",
      min: 1,
      max: 100
    },
    backgroundColor: {
      type: "custom",
      label: "Cor de Fundo",
      render: ColorField
    },
    height: {
      type: "text",
      label: "Altura (ex: 60px, 4rem)"
    },
    gap: {
      type: "number",
      label: "Espaçamento entre itens (px)"
    },
    maxImageWidth: {
      type: "text",
      label: "Largura Máxima das Imagens (ex: 120px, 8rem)"
    },
    maxImageHeight: {
      type: "text",
      label: "Altura Máxima das Imagens (ex: 50px, 3rem)"
    },
    items: {
      type: "array",
      label: "Itens do Banner",
      min: 1,
      getItemSummary: (item: any) => {
        switch (item.type) {
          case "text":
            return `📝 ${item.content || "Texto"}`;
          case "icon":
            return `🔵 ${item.content || "Ícone"}`;
          case "image":
            return `🖼️ Imagem`;
          default:
            return "Item";
        }
      },
      arrayFields: {
        type: {
          type: "select",
          label: "Tipo",
          options: [
            { label: "Texto", value: "text" },
            { label: "Ícone", value: "icon" },
            { label: "Imagem", value: "image" }
          ]
        },
        content: {
          type: "text",
          label: "Conteúdo"
        },
        color: {
          type: "custom",
          label: "Cor",
          render: ColorField
        },
        fontSize: {
          type: "text",
          label: "Tamanho da Fonte/Ícone"
        },
        // Campos específicos para texto
        textIcon: {
          type: "custom",
          label: "Ícone do Texto",
          render: IconField
        },
        textIconPosition: {
          type: "select",
          label: "Posição do Ícone",
          options: [
            { label: "Esquerda", value: "left" },
            { label: "Direita", value: "right" }
          ]
        },
        textIconColor: {
          type: "custom",
          label: "Cor do Ícone do Texto",
          render: ColorField
        },
        // Campos específicos para imagem
        imageUpload: {
          type: "custom",
          label: "Upload de Imagem",
          render: ImageUploadField
        },
        imageWidth: {
          type: "text",
          label: "Largura da Imagem"
        },
        imageHeight: {
          type: "text",
          label: "Altura da Imagem"
        }
      }
    }
  },
  defaultProps: {
    speed: 50,
    backgroundColor: "#000000",
    height: "60px",
    gap: 40,
    maxImageWidth: "120px",
    maxImageHeight: "50px",
    items: [
      {
        type: "text",
        content: "Oferta especial!",
        color: "#FFFFFF",
        fontSize: "1.25rem",
        textIcon: "LocalOffer",
        textIconPosition: "left",
        textIconColor: "#FFD700"
      },
      {
        type: "icon",
        content: "LocalShipping",
        color: "#00FF00",
        fontSize: "1.5rem"
      },
      {
        type: "text",
        content: "Frete grátis para todo o Brasil",
        color: "#FFFFFF",
        fontSize: "1.25rem"
      },
      {
        type: "text",
        content: "Desconto de até 50%",
        color: "#FFFFFF",
        fontSize: "1.25rem",
        textIcon: "Percent",
        textIconPosition: "right",
        textIconColor: "#FF6B6B"
      }
    ],
    layout: {
      padding: "0"
    }
  },
  render: ScrollBannerComponent
};

export const ScrollBanner = withLayout(config as ComponentConfig<ScrollBannerProps>);
