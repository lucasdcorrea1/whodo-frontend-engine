import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Box, Typography, Button } from "@mui/material";
import { WithLayout, withLayout } from "../../../components/Layout";

export type ContentInfoProps = WithLayout<{
  contents: Array<{
    title?: string;
    subtitle?: string;
    text?: string;
    url?: string;
    button?: {
      text: string;
      url: string;
    };
    image?: {
      url: string;
      height?: string;
    };
  }>;
}>;

const ContentInfoComponent = ({ contents }: ContentInfoProps) => {
  return (
    <Box sx={{ maxWidth: "1200px", mx: "auto" }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(auto-fit, minmax(300px, 1fr))"
          },
          gap: 4
        }}
      >
        {contents.map((content, index) => (
          <Box key={index}>
            {content.image && (
              <Box
                sx={{
                  width: "100%",
                  height: content.image.height || "300px",
                  backgroundImage: `url(${content.image.url})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  mb: 3,
                  borderRadius: 1
                }}
              />
            )}
            
            {content.title && (
              <Typography variant="h4" gutterBottom>
                {content.title}
              </Typography>
            )}
            
            {content.subtitle && (
              <Typography variant="h6" color="text.secondary" gutterBottom>
                {content.subtitle}
              </Typography>
            )}
            
            {content.text && (
              <Typography variant="body1" sx={{ mt: 2 }}>
                {content.text}
              </Typography>
            )}
            
            {content.button && (
              <Button
                variant="contained"
                color="primary"
                href={content.button.url}
                sx={{ mt: 3 }}
              >
                {content.button.text}
              </Button>
            )}
          </Box>
        ))}
      </Box>
    </Box>
  );
};

const config = {
  fields: {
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
        image: {
          type: "object",
          label: "Imagem",
          objectFields: {
            url: { 
              type: "text", 
              label: "URL"
            },
            height: { 
              type: "text", 
              label: "Altura"
            }
          }
        }
      }
    }
  },
  defaultProps: {
    contents: [
      {
        title: "Título da Seção",
        subtitle: "Subtítulo da Seção",
        text: "Descrição detalhada da seção aqui.",
        button: {
          text: "Saiba mais",
          url: "#"
        }
      }
    ],
    layout: {
      padding: "40px"
    }
  },
  render: ContentInfoComponent
};

export const ContentInfo = withLayout(config as ComponentConfig<ContentInfoProps>); 