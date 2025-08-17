import React from "react";
import { ComponentConfig } from "@measured/puck";
import { Box, Typography } from "@mui/material";
import { WithLayout, withLayout } from "../../../components/Layout";

export type ScrollingBannerProps = WithLayout<{
  text: string;
  speed?: number;
  backgroundColor?: string;
  textColor?: string;
}>;

const ScrollingBannerComponent = ({ text, speed = 10, backgroundColor = "#000000", textColor = "#FFFFFF" }: ScrollingBannerProps) => {
  return (
    <Box
      sx={{
        width: "100%",
        overflow: "hidden",
        backgroundColor,
        py: 2
      }}
    >
      <Box
        sx={{
          display: "flex",
          whiteSpace: "nowrap",
          animation: `scrollText ${30/speed}s linear infinite`,
          "@keyframes scrollText": {
            "0%": { transform: "translateX(100%)" },
            "100%": { transform: "translateX(-100%)" }
          }
        }}
      >
        <Typography
          variant="h6"
          component="div"
          sx={{
            color: textColor,
            px: 2,
            display: "inline-block"
          }}
        >
          {text}
        </Typography>
      </Box>
    </Box>
  );
};

const config = {
  fields: {
    text: { 
      type: "text", 
      label: "Texto"
    },
    speed: { 
      type: "number", 
      label: "Velocidade"
    },
    backgroundColor: { 
      type: "text", 
      label: "Cor de Fundo"
    },
    textColor: { 
      type: "text", 
      label: "Cor do Texto"
    }
  },
  defaultProps: {
    text: "Texto do banner rolante aqui",
    speed: 10,
    backgroundColor: "#000000",
    textColor: "#FFFFFF",
    layout: {
      padding: "0"
    }
  },
  render: ScrollingBannerComponent
};

export const ScrollingBanner = withLayout(config as ComponentConfig<ScrollingBannerProps>); 