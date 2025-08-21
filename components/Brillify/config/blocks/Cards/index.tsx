import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Box, Typography, Button, Grid, Card, CardContent, IconButton } from "@mui/material";
import { WithLayout, withLayout } from "../../components/Layout";
import IconField from "../Text/customfield/IconField";
import ColorField from "../Text/customfield/ColorField";
// Importar apenas ícones comuns para evitar EMFILE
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
  VisibilityOff
} from "@mui/icons-material";

// Mapeamento de ícones comuns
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
  VisibilityOff
};

export type CardsProps = WithLayout<{
  maxWidth?: string;
  cardsPerRow?: number;
  cards: Array<{
    icon?: string;
    iconColor?: string;
    title: string;
    description: string;
    backgroundColor?: string;
    action?: {
      text: string;
      url: string;
      variant?: "contained" | "outlined" | "text";
      color?: string;
    };
  }>;
}>;

const CardsComponent = ({ maxWidth = "1200px", cardsPerRow = 3, cards }: CardsProps) => {
  const getIconComponent = (iconName?: string) => {
    if (!iconName) return null;
    
    // Remove prefixos para buscar o ícone
    const cleanIconName = iconName.replace(/^(Fa|Si|Ai)/, "");
    const IconComponent = commonIcons[cleanIconName] || commonIcons[iconName];
    
    return IconComponent || null;
  };

  return (
    <Box sx={{ py: 4, maxWidth, mx: "auto" }}>
      <Grid container spacing={3}>
        {cards?.map((card, index) => {
          const IconComponent = getIconComponent(card.icon);
          
          return (
            <Grid item xs={12} sm={6} md={12 / cardsPerRow} key={index}>
              <Card 
                sx={{ 
                  height: "100%", 
                  display: "flex", 
                  flexDirection: "column",
                  transition: "all 0.3s ease",
                  backgroundColor: card.backgroundColor || "background.paper",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: (theme) => theme.shadows[8],
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: "center", p: 3 }}>
                  {IconComponent && (
                    <Box 
                      sx={{ 
                        display: "flex", 
                        justifyContent: "center", 
                        mb: 2 
                      }}
                    >
                      <Box
                        component={IconComponent}
                        sx={{
                          fontSize: 48,
                          color: card.iconColor || "primary.main",
                        }}
                      />
                    </Box>
                  )}
                  
                  <Typography variant="h5" component="h3" gutterBottom>
                    {card.title}
                  </Typography>
                  
                  <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    {card.description}
                  </Typography>
                  
                  {card.action && (
                    <Button
                      variant={card.action.variant || "contained"}
                      href={card.action.url}
                      sx={{ 
                        mt: "auto",
                        backgroundColor: card.action.color && card.action.variant === "contained" ? card.action.color : undefined,
                        color: card.action.color && card.action.variant !== "contained" ? card.action.color : undefined,
                        borderColor: card.action.color && card.action.variant === "outlined" ? card.action.color : undefined,
                        "&:hover": {
                          backgroundColor: card.action.color && card.action.variant === "contained" 
                            ? `${card.action.color}dd` 
                            : undefined,
                        }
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

const config = {
  fields: {
    maxWidth: {
      type: "text",
      label: "Largura Máxima (ex: 1200px, 100%)"
    },
    cardsPerRow: {
      type: "select",
      label: "Cards por Linha",
      options: [
        { label: "1", value: 1 },
        { label: "2", value: 2 },
        { label: "3", value: 3 },
        { label: "4", value: 4 },
        { label: "6", value: 6 }
      ]
    },
    cards: {
      type: "array",
      label: "Cards",
      min: 1,
      getItemSummary: (item: any) => item.title || "Card",
      arrayFields: {
        icon: {
          type: "custom",
          label: "Ícone",
          render: IconField
        },
        iconColor: {
          type: "custom",
          label: "Cor do Ícone",
          render: ColorField
        },
        title: {
          type: "text",
          label: "Título"
        },
        description: {
          type: "textarea",
          label: "Descrição"
        },
        backgroundColor: {
          type: "custom",
          label: "Cor de Fundo do Card",
          render: ColorField
        },
        action: {
          type: "object",
          label: "Ação (Botão)",
          objectFields: {
            text: {
              type: "text",
              label: "Texto do Botão"
            },
            url: {
              type: "text",
              label: "URL"
            },
            variant: {
              type: "select",
              label: "Estilo do Botão",
              options: [
                { label: "Preenchido", value: "contained" },
                { label: "Contornado", value: "outlined" },
                { label: "Texto", value: "text" }
              ]
            },
            color: {
              type: "custom",
              label: "Cor do Botão",
              render: ColorField
            }
          }
        }
      }
    }
  },
  defaultProps: {
    maxWidth: "1200px",
    cardsPerRow: 3,
    cards: [
      {
        icon: "FeaturedPlayList",
        iconColor: "#1976d2",
        title: "Recurso Um",
        description: "Interface de usuário intuitiva que inclui seleção e organização de elementos de interface.",
        backgroundColor: "#ffffff",
        action: {
          text: "Explorar Mais",
          url: "#",
          variant: "contained",
          color: "#1976d2"
        }
      },
      {
        icon: "Timeline",
        iconColor: "#1976d2",
        title: "Recurso Dois", 
        description: "Interface de usuário intuitiva que inclui seleção e organização de elementos de interface.",
        backgroundColor: "#ffffff",
        action: {
          text: "Explorar Mais",
          url: "#",
          variant: "contained",
          color: "#1976d2"
        }
      },
      {
        icon: "CloudUpload",
        iconColor: "#1976d2",
        title: "Recurso Três",
        description: "Interface de usuário intuitiva que inclui seleção e organização de elementos de interface.",
        backgroundColor: "#ffffff",
        action: {
          text: "Explorar Mais",
          url: "#",
          variant: "contained",
          color: "#1976d2"
        }
      }
    ],
    layout: {
      padding: "40px"
    }
  },
  render: CardsComponent
};

export const Cards = withLayout(config as ComponentConfig<CardsProps>);
