import React from 'react';
import { ComponentConfig } from "@measured/puck";
import { Box, Container, Typography, Button, Stack } from "@mui/material";
import { useScrollBehavior, ScrollBehavior } from '../hooks/useScrollBehavior';

export interface HeaderWithMenuProps {
  logoText: string;
  logoImage: string;
  backgroundColor: string;
  textColor: string;
  height: number;
  scrollBehavior: ScrollBehavior;
  showCTA: boolean;
  ctaText: string;
  ctaColor: string;
  // Menu items como strings simples para evitar problemas com array
  menuItem1Label: string;
  menuItem1Href: string;
  menuItem2Label: string;
  menuItem2Href: string;
  menuItem3Label: string;
  menuItem3Href: string;
  menuItem4Label: string;
  menuItem4Href: string;
}

export const HeaderWithMenu: ComponentConfig<HeaderWithMenuProps> = {
  label: "Header com Menu",
  fields: {
    logoText: {
      type: "text",
      label: "Texto do Logo"
    },
    logoImage: {
      type: "text",
      label: "URL da Imagem (opcional)"
    },
    backgroundColor: {
      type: "text",
      label: "Cor de Fundo"
    },
    textColor: {
      type: "text", 
      label: "Cor do Texto"
    },
    height: {
      type: "number",
      label: "Altura (px)"
    },
    scrollBehavior: {
      type: "select",
      label: "Comportamento do Scroll",
      options: [
        { label: "Estático (nunca fixed)", value: "static" },
        { label: "Fixo (sempre fixed)", value: "fixed" },
        { label: "Híbrido (esconde/mostra)", value: "hybrid" }
      ]
    },
    showCTA: {
      type: "radio",
      label: "Mostrar Botão CTA",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false }
      ]
    },
    ctaText: {
      type: "text",
      label: "Texto do Botão CTA"
    },
    ctaColor: {
      type: "select",
      label: "Cor do Botão CTA",
      options: [
        { label: "Primária", value: "primary" },
        { label: "Secundária", value: "secondary" }
      ]
    },
    // Menu Items
    menuItem1Label: {
      type: "text",
      label: "Menu 1 - Texto"
    },
    menuItem1Href: {
      type: "text",
      label: "Menu 1 - Link"
    },
    menuItem2Label: {
      type: "text",
      label: "Menu 2 - Texto"
    },
    menuItem2Href: {
      type: "text",
      label: "Menu 2 - Link"
    },
    menuItem3Label: {
      type: "text",
      label: "Menu 3 - Texto"
    },
    menuItem3Href: {
      type: "text",
      label: "Menu 3 - Link"
    },
    menuItem4Label: {
      type: "text",
      label: "Menu 4 - Texto"
    },
    menuItem4Href: {
      type: "text",
      label: "Menu 4 - Link"
    }
  },
  defaultProps: {
    logoText: "Minha Marca",
    logoImage: "",
    backgroundColor: "#ffffff",
    textColor: "#000000",
    height: 80,
    scrollBehavior: "hybrid",
    showCTA: true,
    ctaText: "Começar",
    ctaColor: "primary",
    menuItem1Label: "Home",
    menuItem1Href: "/",
    menuItem2Label: "Sobre",
    menuItem2Href: "/sobre",
    menuItem3Label: "Serviços",
    menuItem3Href: "/servicos",
    menuItem4Label: "Contato",
    menuItem4Href: "/contato"
  },
  render: ({ 
    logoText, 
    logoImage, 
    backgroundColor, 
    textColor, 
    height, 
    scrollBehavior, 
    showCTA, 
    ctaText, 
    ctaColor,
    menuItem1Label,
    menuItem1Href,
    menuItem2Label,
    menuItem2Href,
    menuItem3Label,
    menuItem3Href,
    menuItem4Label,
    menuItem4Href,
    puck 
  }) => {
    const { getHeaderStyles } = useScrollBehavior({
      behavior: scrollBehavior,
      threshold: 100,
      hideThreshold: 150
    });

    const menuItems = [
      { label: menuItem1Label, href: menuItem1Href },
      { label: menuItem2Label, href: menuItem2Href },
      { label: menuItem3Label, href: menuItem3Href },
      { label: menuItem4Label, href: menuItem4Href }
    ].filter(item => item.label && item.label.trim() !== '');

    return (
      <Box
        component="header"
        sx={{
          ...getHeaderStyles(),
          backgroundColor,
          color: textColor,
          height: `${height}px`,
          display: 'flex',
          alignItems: 'center',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}
      >
        <Container
          maxWidth="lg"
          sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            {logoImage ? (
              <>
                <img 
                  src={logoImage} 
                  alt={logoText}
                  style={{ height: '70px', marginRight: '16px' }}
                />
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
                  {logoText}
                </Typography>
              </>
            ) : (
              <Typography variant="h5" component="div" sx={{ fontWeight: 'bold' }}>
                {logoText}
              </Typography>
            )}
          </Box>

          {/* Menu */}
          <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {menuItems.map((item, index) => (
              <Button
                key={index}
                href={puck?.isEditing ? "#" : item.href}
                sx={{ 
                  color: textColor, 
                  textTransform: 'none',
                  fontSize: '16px',
                  fontWeight: 500
                }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>

          {/* CTA Button */}
          {showCTA && (
            <Button 
              variant="contained" 
              color={ctaColor as any}
              sx={{ display: { xs: 'none', md: 'block' } }}
            >
              {ctaText}
            </Button>
          )}
        </Container>
      </Box>
    );
  }
};