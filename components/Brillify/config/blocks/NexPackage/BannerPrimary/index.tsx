import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Box, Typography, Button } from "@mui/material";
import { WithLayout, withLayout } from "../../../components/Layout";
import BorderRadiusField from "./customfield/BorderRadiusField";
import HeightField from "./customfield/HeightField";
import ImageUploadField from "./customfield/ImageUploadField";

export type BannerPrimaryProps = WithLayout<{
  url: string;
  title?: string;
  subtitle?: string;
  button?: {
    text: string;
    url: string;
  };
  fullWidth?: string;
  height?: string;
  borderRadius?: string;
}>;

const BannerPrimaryComponent = ({ url, title, subtitle, button, fullWidth, height, borderRadius }: BannerPrimaryProps) => {
  // Verifica se é cor ou imagem
  const isColor = url && /^#([0-9a-f]{3}){1,2}$/i.test(url);

  console.log(url);

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: height || "500px",
        overflow: "hidden",
        maxWidth: fullWidth === "true" ? "none" : "1200px",
        mx: "auto",
        borderRadius: borderRadius
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundImage: isColor ? undefined : `url('${url}')`,
          backgroundColor: isColor ? url : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      
      <Box
        sx={{
          position: "relative",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "white",
          p: 4,
          zIndex: 1,
          // backgroundColor: "rgba(0,0,0,0.4)"
        }}
      >
        <Box sx={{ maxWidth: "800px", mx: "auto" }}>
          {title && (
            <Typography variant="h2" gutterBottom>
              {title}
            </Typography>
          )}
          {subtitle && (
            <Typography variant="h4" gutterBottom>
              {subtitle}
            </Typography>
          )}
          {button && (
            <Button
              variant="contained"
              color="primary"
              href={button.url}
              size="large"
              sx={{ mt: 4 }}
            >
              {button.text}
            </Button>
          )}
        </Box>
      </Box>
    </Box>
  );
};

const config = {
  fields: {
    url: { 
      type: "custom", 
      label: "URL da Imagem",
      render: ImageUploadField
    },
    title: { 
      type: "text", 
      label: "Título"
    },
    subtitle: { 
      type: "text", 
      label: "Subtítulo"
    },
    button: {
      type: "object",
      label: "Botão",
      objectFields: {
        text: { 
          type: "text", 
          label: "Texto"
        },
        url: { 
          type: "text", 
          label: "Link"
        }
      }
    },
    fullWidth: {
      type: "radio",
      label: "Largura Total",
      options: [
        { label: "Sim", value: "true" },
        { label: "Não", value: "false" }
      ]
    },
    height: {
      type: "custom",
      label: "Altura",
      render: HeightField
    },
    borderRadius: {
      type: "custom",
      label: "Raio de Borda",
      render: BorderRadiusField
    }
  },
  defaultProps: {
    url: "/assets/images/banners/nex/primary.png",
    title: "Título do Banner",
    subtitle: "Subtítulo do Banner",
    button: {
      text: "Saiba mais",
      url: "#"
    },
    fullWidth: "false",
    height: "500px",
    layout: {
      padding: "0"
    },
    borderRadius: "0"
  },
  render: BannerPrimaryComponent
};

export const BannerPrimary = withLayout(config as ComponentConfig<BannerPrimaryProps>); 