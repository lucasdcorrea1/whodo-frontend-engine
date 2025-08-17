import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Box, Typography } from "@mui/material";
import { WithLayout, withLayout } from "../../../components/Layout";

export type BannerVideoProps = WithLayout<{
  video: {
    url: string;
    height?: string;
    opacity?: number;
  };
  contents: Array<{
    title?: string;
    subtitle?: string;
    text?: string;
    url?: string;
  }>;
}>;

const BannerVideoComponent = ({ video, contents }: BannerVideoProps) => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: video.height || "700px",
        overflow: "hidden"
      }}
    >
      <Box
        component="video"
        autoPlay
        muted
        loop
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: video.opacity || 1
        }}
      >
        <source src={video.url} type="video/mp4" />
      </Box>
      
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
          zIndex: 1
        }}
      >
        {contents?.map((content, index) => (
          <Box key={index} sx={{ maxWidth: "800px", mx: "auto" }}>
            {content.title && (
              <Typography variant="h2" gutterBottom>
                {content.title}
              </Typography>
            )}
            {content.subtitle && (
              <Typography variant="h4" gutterBottom>
                {content.subtitle}
              </Typography>
            )}
            {content.text && (
              <Typography variant="body1" sx={{ mt: 2 }}>
                {content.text}
              </Typography>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

const config = {
  fields: {
    video: {
      type: "object",
      label: "Vídeo",
      objectFields: {
        url: { 
          type: "text", 
          label: "URL do Vídeo"
        },
        height: { 
          type: "text", 
          label: "Altura"
        },
        opacity: { 
          type: "number", 
          label: "Opacidade"
        }
      }
    },
    contents: {
      type: "array",
      label: "Conteúdo",
      min: 1,
      max: 4,
      getItemSummary: (item: any) => item.title || "Conteúdo",
      arrayFields: {
        title: { 
          type: "text", 
          label: "Título" 
        },
        subtitle: { 
          type: "text", 
          label: "Subtítulo" 
        },
        text: { 
          type: "textarea", 
          label: "Texto" 
        },
        url: { 
          type: "text", 
          label: "Link" 
        }
      }
    }
  },
  defaultProps: {
    video: {
      url: "/assets/videos/presentation_01.mp4",
      height: "700px",
      opacity: 0.5
    },
    contents: [
      {
        title: "Título do Banner",
        subtitle: "Subtítulo do Banner",
        text: "Descrição do banner aqui"
      }
    ],
    layout: {
      padding: "0"
    }
  },
  render: BannerVideoComponent
};

export const BannerVideo = withLayout(config as ComponentConfig<BannerVideoProps>); 