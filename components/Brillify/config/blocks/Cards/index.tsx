import React from "react";
import { ComponentConfig } from "@measured/puck";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
} from "@mui/material";
import { WithLayout, withLayout } from "../../components/Layout";
import IconField from "../Text/customfield/IconField";
import ColorField from "../Text/customfield/ColorField";
import { ImageUploadField } from "../Text/customfield";

// Ícones comuns + os que você já usava em defaults
import {
  Home,
  Settings,
  Person,
  Email,
  Phone,
  LocationOn,
  Star,
  Favorite,
  ShoppingCart,
  Search,
  Menu,
  Close,
  ArrowBack,
  ArrowForward,
  Check,
  Add,
  Remove,
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
  // adicionados
  FeaturedPlayList,
  Timeline,
  CloudUpload,
  Info,
  Build,
  TrendingUp,
  Security,
  Bolt,
  InsertChart,
  CheckCircle,
  Done,
  ArrowUpward,
  ArrowDownward,
} from "@mui/icons-material";

const commonIcons: Record<string, React.ComponentType<any>> = {
  Home,
  Settings,
  Person,
  Email,
  Phone,
  LocationOn,
  Star,
  Favorite,
  ShoppingCart,
  Search,
  Menu,
  Close,
  ArrowBack,
  ArrowForward,
  Check,
  Add,
  Remove,
  Edit,
  Delete,
  Visibility,
  VisibilityOff,
  // extras mapeados
  FeaturedPlayList,
  Timeline,
  CloudUpload,
  Info,
  Build,
  TrendingUp,
  Security,
  Bolt,
  InsertChart,
  CheckCircle,
  Done,
  ArrowUpward,
  ArrowDownward,
};

export type CardsProps = WithLayout<{
  maxWidth?: string;
  outerPaddingY?: number; // NOVO: padding vertical do wrapper
  cardsPerRow?: number;
  sectionTitle?: string;
  sectionSubtitle?: string;

  // Estilo global dos cards
  cardPadding?: number; // px
  borderRadius?: number; // px
  elevation?: number; // 0..24
  hoverLift?: boolean;
  hoverShadow?: number; // 0..24
  showBorder?: boolean;
  borderColor?: string;

  // Cores globais
  globalBg?: string; // cor/gradiente
  titleColor?: string;
  descriptionColor?: string;
  iconBg?: string;
  iconColor?: string;

  // Layout de header do card
  headerAlign?: "left" | "center";

  cards: Array<{
    logoUrl?: string;       // via upload
    icon?: string;          // nome do ícone MUI (exatamente como no import)
    iconColor?: string;
    iconBg?: string;
    iconSize?: number;

    title: string;
    titleColor?: string;

    description: string;
    descriptionColor?: string;

    backgroundColor?: string;
    action?: {
      text: string;
      url: string;
      variant?: "contained" | "outlined" | "text";
      color?: string;
    };
  }>;
}>;

const normalizeIconKey = (name?: string) => {
  if (!name) return "";
  // remove espaços e prefixos comuns de outras libs
  return name.replace(/\s+/g, "").replace(/^(Fa|Si|Ai)/, "");
};

const CardsComponent = ({
  maxWidth = "1200px",
  outerPaddingY = 0, // default sem padding “misterioso”
  cardsPerRow = 3,
  sectionTitle,
  sectionSubtitle,

  cardPadding = 24,
  borderRadius = 16,
  elevation = 3,
  hoverLift = true,
  hoverShadow = 8,
  showBorder = false,
  borderColor = "#e5e7eb",

  globalBg,
  titleColor,
  descriptionColor,
  iconBg,
  iconColor,

  headerAlign = "center",
  cards,
}: CardsProps) => {
  const getIconComponent = (iconName?: string) => {
    if (!iconName) return null;
    const key = normalizeIconKey(iconName);
    return commonIcons[key] || null;
  };

  const alignProps =
    headerAlign === "left"
      ? { textAlign: "left", alignItems: "flex-start" as const }
      : { textAlign: "center", alignItems: "center" as const };

  // Coerção defensiva para evitar NaN no MUI sx
  const safePadding = Number.isFinite(cardPadding) ? cardPadding : 24;
  const safeOuterPy = Number.isFinite(outerPaddingY) ? outerPaddingY : 0;

  return (
    <Box sx={{ py: safeOuterPy, maxWidth, mx: "auto" }}>
      {(sectionTitle || sectionSubtitle) && (
        <Box sx={{ mb: 4, textAlign: "center" }}>
          {sectionTitle && (
            <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
              {sectionTitle}
            </Typography>
          )}
          {sectionSubtitle && (
            <Typography variant="subtitle1" color="text.secondary">
              {sectionSubtitle}
            </Typography>
          )}
        </Box>
      )}

      <Grid container spacing={3}>
        {cards?.map((card, index) => {
          const IconComponent = getIconComponent(card.icon);
          const bg = card.backgroundColor || globalBg || "background.paper";
          const tColor = card.titleColor || titleColor;
          const dColor = card.descriptionColor || descriptionColor;
          const badgeBg = card.iconBg || iconBg || "#F1F5F9";
          const iColor = card.iconColor || iconColor || "primary.main";
          const iSize = Number.isFinite(card.iconSize) && card.iconSize! > 0 ? card.iconSize! : 40;

          return (
            <Grid item xs={12} sm={6} md={12 / cardsPerRow} key={index}>
              <Card
                elevation={elevation}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "all 0.25s ease",
                  background: bg,
                  borderRadius,
                  border: showBorder ? `1px solid ${borderColor}` : "none",
                  "&:hover": hoverLift
                    ? {
                        transform: "translateY(-4px)",
                        boxShadow: (theme) => theme.shadows[hoverShadow],
                      }
                    : undefined,
                }}
              >
                <CardContent
                  sx={{
                    flexGrow: 1,
                    p: { xs: safePadding * 0.75, md: safePadding },
                    display: "flex",
                    flexDirection: "column",
                    ...alignProps,
                  }}
                >
                  {/* Logo OU Ícone */}
                  {(card.logoUrl || IconComponent) && (
                    <Box
                      sx={{
                        mb: 2.5,
                        display: "flex",
                        justifyContent:
                          headerAlign === "left" ? "flex-start" : "center",
                        width: "100%",
                      }}
                    >
                      {card.logoUrl ? (
                        <Box
                          component="img"
                          src={card.logoUrl}
                          alt={card.title}
                          sx={{
                            width: iSize + 8,
                            height: iSize + 8,
                            objectFit: "contain",
                            borderRadius: 2,
                          }}
                        />
                      ) : IconComponent ? (
                        <Box
                          sx={{
                            width: iSize + 24,
                            height: iSize + 24,
                            borderRadius: "9999px",
                            display: "grid",
                            placeItems: "center",
                            backgroundColor: badgeBg,
                          }}
                        >
                          <Box
                            component={IconComponent}
                            sx={{ fontSize: iSize, color: iColor }}
                          />
                        </Box>
                      ) : (
                        // fallback visual leve caso o nome do ícone não exista
                        <Box
                          sx={{
                            width: iSize + 24,
                            height: iSize + 24,
                            borderRadius: "9999px",
                            backgroundColor: badgeBg,
                          }}
                        />
                      )}
                    </Box>
                  )}

                  <Typography
                    variant="h5"
                    component="h3"
                    gutterBottom
                    sx={{ color: tColor, fontWeight: 700, lineHeight: 1.2 }}
                  >
                    {card.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      mb: 3,
                      color: dColor || "text.secondary",
                      lineHeight: 1.65,
                    }}
                  >
                    {card.description}
                  </Typography>

                  {card.action && card.action.text && card.action.url && (
                    <Button
                      variant={card.action.variant || "contained"}
                      href={card.action.url}
                      sx={{
                        mt: "auto",
                        alignSelf:
                          headerAlign === "left" ? "flex-start" : "center",
                        backgroundColor:
                          card.action.color &&
                          card.action.variant === "contained"
                            ? card.action.color
                            : undefined,
                        color:
                          card.action.color &&
                          card.action.variant !== "contained"
                            ? card.action.color
                            : undefined,
                        borderColor:
                          card.action.color &&
                          card.action.variant === "outlined"
                            ? card.action.color
                            : undefined,
                        "&:hover": {
                          backgroundColor:
                            card.action.color &&
                            card.action.variant === "contained"
                              ? `${card.action.color}dd`
                              : undefined,
                        },
                      }}
                    >
                      {card.action.text}
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

// ===================== Puck config =====================

const config = {
  fields: {
    maxWidth: { type: "text", label: "Largura Máxima (ex: 1200px, 100%)" },
    outerPaddingY: { type: "number", label: "Padding vertical externo (px)" }, // NOVO
    cardsPerRow: {
      type: "select",
      label: "Cards por Linha",
      options: [
        { label: "1", value: 1 },
        { label: "2", value: 2 },
        { label: "3", value: 3 },
        { label: "4", value: 4 },
        { label: "6", value: 6 },
      ],
    },

    sectionTitle: { type: "text", label: "Título da Seção" },
    sectionSubtitle: { type: "text", label: "Subtítulo da Seção" },

    // Estilo global
    cardPadding: { type: "number", label: "Padding interno (px)" },
    borderRadius: { type: "number", label: "Raio da borda (px)" },
    elevation: {
      type: "select",
      label: "Elevação (sombra)",
      options: Array.from({ length: 25 }).map((_, i) => ({
        label: String(i),
        value: i,
      })),
    },
    hoverLift: {
      type: "select",
      label: "Levantar no hover?",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false },
      ],
    },
    hoverShadow: {
      type: "select",
      label: "Sombra no hover",
      options: Array.from({ length: 25 }).map((_, i) => ({
        label: String(i),
        value: i,
      })),
    },
    showBorder: {
      type: "select",
      label: "Borda",
      options: [
        { label: "Sem borda", value: false },
        { label: "Com borda", value: true },
      ],
    },
    borderColor: { type: "custom", label: "Cor da borda", render: ColorField },

    // Cores globais
    globalBg: { type: "text", label: "Fundo global (cor ou gradient CSS)" },
    titleColor: { type: "custom", label: "Cor do Título", render: ColorField },
    descriptionColor: {
      type: "custom",
      label: "Cor da Descrição",
      render: ColorField,
    },
    iconBg: { type: "custom", label: "Fundo do Ícone", render: ColorField },
    iconColor: { type: "custom", label: "Cor do Ícone", render: ColorField },

    headerAlign: {
      type: "select",
      label: "Alinhamento do conteúdo",
      options: [
        { label: "Centralizado", value: "center" },
        { label: "À esquerda", value: "left" },
      ],
    },

    // Lista de cards
    cards: {
      type: "array",
      label: "Cards",
      min: 1,
      getItemSummary: (item: any) =>
        item?.title ? `Card: ${item.title}` : "Card",
      arrayFields: {
        logoUrl: {
          type: "custom",
          label: "Logo/Imagem (upload)",
          render: ImageUploadField, // deve retornar string (URL)
        },
        icon: {
          type: "custom",
          label: "Ícone (se não usar logo)",
          render: IconField,
        },
        iconColor: {
          type: "custom",
          label: "Cor do Ícone (local)",
          render: ColorField,
        },
        iconBg: {
          type: "custom",
          label: "Fundo do Ícone (local)",
          render: ColorField,
        },
        iconSize: { type: "number", label: "Tamanho do Ícone (px)" },

        title: { type: "text", label: "Título" },
        titleColor: {
          type: "custom",
          label: "Cor do Título (local)",
          render: ColorField,
        },

        description: { type: "textarea", label: "Descrição" },
        descriptionColor: {
          type: "custom",
          label: "Cor da Descrição (local)",
          render: ColorField,
        },

        backgroundColor: {
          type: "text",
          label: "Fundo do Card (cor ou gradient CSS)",
        },

        action: {
          type: "object",
          label: "Ação (Botão)",
          objectFields: {
            text: { type: "text", label: "Texto do Botão" },
            url: { type: "text", label: "URL" },
            variant: {
              type: "select",
              label: "Estilo do Botão",
              options: [
                { label: "Preenchido", value: "contained" },
                { label: "Contornado", value: "outlined" },
                { label: "Texto", value: "text" },
              ],
            },
            color: {
              type: "custom",
              label: "Cor do Botão",
              render: ColorField,
            },
          },
        },
      },
    },
  },
  defaultProps: {
    maxWidth: "1200px",
    outerPaddingY: 0, // sem padding externo por padrão
    cardsPerRow: 3,
    sectionTitle: "Nossos Recursos",
    sectionSubtitle: "Uma coleção de benefícios pensados para você",

    cardPadding: 24,
    borderRadius: 16,
    elevation: 3,
    hoverLift: true,
    hoverShadow: 10,
    showBorder: false,
    borderColor: "#e5e7eb",

    globalBg: "",
    titleColor: "",
    descriptionColor: "",
    iconBg: "#F1F5F9",
    iconColor: "#1976d2",

    headerAlign: "center",

    cards: [
      {
        logoUrl: "",
        icon: "FeaturedPlayList",
        title: "Recurso Um",
        description:
          "UI intuitiva com seleção e organização de elementos de interface.",
        backgroundColor: "#ffffff",
        action: {
          text: "Explorar Mais",
          url: "#",
          variant: "contained",
          color: "#1976d2",
        },
      },
      {
        logoUrl: "",
        icon: "Timeline",
        title: "Recurso Dois",
        description:
          "Configurações poderosas, mantendo a simplicidade no uso diário.",
        backgroundColor: "#ffffff",
        action: {
          text: "Explorar Mais",
          url: "#",
          variant: "contained",
          color: "#1976d2",
        },
      },
      {
        logoUrl: "",
        icon: "CloudUpload",
        title: "Recurso Três",
        description:
          "Integrações ágeis e upload robusto para vários cenários.",
        backgroundColor: "#ffffff",
        action: {
          text: "Explorar Mais",
          url: "#",
          variant: "contained",
          color: "#1976d2",
        },
      },
    ],
    layout: {
      padding: "40px",
    },
  },
  render: CardsComponent,
};

export const Cards = withLayout(config as ComponentConfig<CardsProps>);
