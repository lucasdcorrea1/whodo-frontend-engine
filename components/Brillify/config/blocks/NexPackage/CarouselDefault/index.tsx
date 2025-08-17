import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Box, Typography, Button } from "@mui/material";
import { WithLayout, withLayout } from "../../../components/Layout";

export type CarouselDefaultProps = WithLayout<{
  items: Array<{
    image: {
      url: string;
      alt?: string;
    };
    title?: string;
    subtitle?: string;
    text?: string;
    button?: {
      text: string;
      url: string;
    };
  }>;
  autoplay?: string;
  interval?: number;
}>;

const CarouselDefaultComponent = ({ items, autoplay, interval }: CarouselDefaultProps) => {
  const [currentSlide, setCurrentSlide] = React.useState(0);

  React.useEffect(() => {
    if (autoplay === "true" && interval) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % items.length);
      }, interval);
      return () => clearInterval(timer);
    }
  }, [autoplay, interval, items.length]);

  return (
    <Box sx={{ position: "relative", width: "100%", height: "600px" }}>
      {items.map((item, index) => (
        <Box
          key={index}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            opacity: index === currentSlide ? 1 : 0,
            transition: "opacity 0.5s ease-in-out",
            backgroundImage: `url(${item.image.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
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
              backgroundColor: "rgba(0,0,0,0.4)"
            }}
          >
            {item.title && (
              <Typography variant="h2" gutterBottom>
                {item.title}
              </Typography>
            )}
            {item.subtitle && (
              <Typography variant="h4" gutterBottom>
                {item.subtitle}
              </Typography>
            )}
            {item.text && (
              <Typography variant="body1" sx={{ mt: 2, maxWidth: "600px" }}>
                {item.text}
              </Typography>
            )}
            {item.button && (
              <Button
                variant="contained"
                color="primary"
                href={item.button.url}
                size="large"
                sx={{ mt: 4 }}
              >
                {item.button.text}
              </Button>
            )}
          </Box>
        </Box>
      ))}
      
      <Box
        sx={{
          position: "absolute",
          bottom: 20,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: 1
        }}
      >
        {items.map((_, index) => (
          <Box
            key={index}
            onClick={() => setCurrentSlide(index)}
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: index === currentSlide ? "primary.main" : "white",
              cursor: "pointer",
              transition: "background-color 0.3s ease"
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

const config = {
  fields: {
    items: {
      type: "array",
      label: "Slides",
      min: 1,
      max: 4,
      getItemSummary: (item: any) => item.title || "Slide",
      arrayFields: {
        image: {
          type: "object",
          label: "Imagem",
          objectFields: {
            url: { 
              type: "text", 
              label: "URL"
            },
            alt: { 
              type: "text", 
              label: "Texto Alternativo"
            }
          }
        },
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
        }
      }
    },
    autoplay: {
      type: "radio",
      label: "Reprodução Automática",
      options: [
        { label: "Sim", value: "true" },
        { label: "Não", value: "false" }
      ]
    },
    interval: {
      type: "number",
      label: "Intervalo (ms)"
    }
  },
  defaultProps: {
    items: [
      {
        image: {
          url: "/assets/images/banners/nex/primary.png",
          alt: "Slide 1"
        },
        title: "Título do Slide",
        subtitle: "Subtítulo do Slide",
        text: "Descrição do slide aqui",
        button: {
          text: "Saiba mais",
          url: "#"
        }
      }
    ],
    autoplay: "true",
    interval: 5000,
    layout: {
      padding: "0"
    }
  },
  render: CarouselDefaultComponent
};

export const CarouselDefault = withLayout(config as ComponentConfig<CarouselDefaultProps>); 