import React, { useState, useEffect } from 'react';
import { ComponentConfig } from "@measured/puck";
import { Box, Container, Typography, Button, Stack, Badge, IconButton, Drawer, List, Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import { ShoppingCartOutlined, PersonOutlined, SearchOutlined, MenuOutlined, AccountCircleOutlined, Close, ArrowForwardIosSharp } from "@mui/icons-material";
import { useScrollBehavior, ScrollBehavior } from '../hooks/useScrollBehavior';
import HeaderApi from '@/service/api/HeaderApi';
import { Header, Item, Menu } from '@/models/HeaderInterface';

export interface HeaderEcommerceProps {
  logoText: string;
  logoImage: string;
  backgroundColor: string;
  textColor: string;
  height: number;
  scrollBehavior: ScrollBehavior;
  showSearch: boolean;
  showCart: boolean;
  showAccount: boolean;
  cartItemCount: number;
  fontSize: number;
  buttonActionText: string;
  buttonActionLink: string;
}

// Componente para item do menu mobile
const DrawerMenuItem = ({ item, level = 0, onClose }: { item: Item; level?: number; onClose?: () => void }) => {
  const [expanded, setExpanded] = useState<string | false>(false);

  const handleChange = (item: Item) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    if (item.subitem?.length) setExpanded(isExpanded ? item.name : false);
  };

  const handleItemClick = (route: string) => {
    if (!item.subitem || item.subitem.length === 0) {
      if (onClose) onClose();
      window.location.href = route;
    }
  };

  const isFinalItem = !item.subitem || item.subitem.length === 0;

  return (
    <Accordion 
      expanded={expanded === item.name} 
      onChange={handleChange(item)} 
      disableGutters 
      elevation={0}
      sx={{ 
        '&:before': { display: 'none' },
        boxShadow: 'none',
        background: 'transparent'
      }}
    >
      <AccordionSummary
        expandIcon={!isFinalItem ? <ArrowForwardIosSharp sx={{ fontSize: '0.9rem' }} /> : null}
        onClick={() => isFinalItem && handleItemClick(item.route || '/')}
        sx={{
          minHeight: '48px',
          '& .MuiAccordionSummary-content': {
            margin: '12px 0'
          }
        }}
      >
        <Typography>{item.name}</Typography>
      </AccordionSummary>
      {!isFinalItem && (
        <AccordionDetails sx={{ padding: '0 0 0 12px' }}>
          {item.subitem?.map((subItem: any) => (
            <DrawerMenuItem item={subItem} key={subItem.id} level={level + 1} onClose={onClose} />
          ))}
        </AccordionDetails>
      )}
    </Accordion>
  );
};

export const HeaderEcommerce: ComponentConfig<HeaderEcommerceProps> = {
  label: "Header E-commerce",
  fields: {
    logoText: {
      type: "text",
      label: "Nome da Loja"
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
    fontSize: {
      type: "number",
      label: "Tamanho da Fonte (px)"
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
    showSearch: {
      type: "radio",
      label: "Mostrar Busca",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false }
      ]
    },
    showCart: {
      type: "radio",
      label: "Mostrar Carrinho",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false }
      ]
    },
    showAccount: {
      type: "radio",
      label: "Mostrar Conta",
      options: [
        { label: "Sim", value: true },
        { label: "Não", value: false }
      ]
    },
    cartItemCount: {
      type: "number",
      label: "Itens no Carrinho (preview)"
    },
    buttonActionText: {
      type: "text",
      label: "Texto do Botão de Ação"
    },
    buttonActionLink: {
      type: "text",
      label: "Link do Botão de Ação"
    }
  },
  defaultProps: {
    logoText: "Loja Online",
    logoImage: "",
    backgroundColor: "#ffffff",
    textColor: "#000000",
    height: 80,
    fontSize: 16,
    scrollBehavior: "hybrid",
    showSearch: true,
    showCart: true,
    showAccount: true,
    cartItemCount: 0,
    buttonActionText: "Console",
    buttonActionLink: "/console"
  },
  render: ({ 
    logoText,
    logoImage,
    backgroundColor, 
    textColor, 
    height, 
    fontSize,
    scrollBehavior, 
    showSearch, 
    showCart, 
    showAccount, 
    cartItemCount,
    buttonActionText,
    buttonActionLink,
    puck 
  }) => {
    const [headerData, setHeaderData] = useState<Header | null>(null);
    const [loading, setLoading] = useState(true);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Hook para gerenciar comportamento do scroll
    const { getHeaderStyles } = useScrollBehavior({
      behavior: scrollBehavior,
      threshold: 100,
      hideThreshold: 150
    });

    // Buscar dados do menu
    useEffect(() => {
      const fetchMenuData = async () => {
        try {
          setLoading(true);
          const data = await HeaderApi.fetchMenu();
          setHeaderData(data);
        } catch (error) {
          console.error('Erro ao buscar dados do menu:', error);
          setHeaderData({ shopName: logoText, menu: { id: 0, item: [] } });
        } finally {
          setLoading(false);
        }
      };

      fetchMenuData();
    }, [logoText]);

    const handleMobileMenuToggle = () => {
      setMobileMenuOpen(!mobileMenuOpen);
    };

    const handleMobileMenuClose = () => {
      setMobileMenuOpen(false);
    };

    if (loading) {
      return (
        <Box
          component="header"
          sx={{
            ...getHeaderStyles(),
            backgroundColor,
            color: textColor,
            height: `${height}px`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          <Typography>Carregando...</Typography>
        </Box>
      );
    }

    const menuItems = headerData?.menu?.item || [];

    return (
      <>
        <Box
          component="header"
          sx={{
            ...getHeaderStyles(),
            backgroundColor,
            color: textColor,
            height: `${height}px`,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '1200px', px: 2 }}>
            {/* Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', minWidth: '200px' }}>
              {logoImage ? (
                <>
                  <img 
                    src={logoImage} 
                    alt={logoText}
                    style={{ height: '70px', marginRight: '8px' }}
                  />
                  <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', fontSize: `${fontSize}px` }}>
                    {logoText}
                  </Typography>
                </>
              ) : (
                <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', fontSize: `${fontSize}px` }}>
                  {logoText}
                </Typography>
              )}
            </Box>

            {/* Menu Categories - Desktop */}
            <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', lg: 'flex' }, flexGrow: 1, justifyContent: 'center' }}>
              {menuItems.map((item, index) => (
                <Button
                  key={item.id || index}
                  href={puck?.isEditing ? "#" : item.route}
                  variant="text"
                  color="inherit"
                  sx={{ 
                    color: textColor, 
                    textTransform: 'none',
                    fontSize: `${fontSize}px`,
                    fontWeight: 500,
                    background: 'none',
                    '&:hover': {
                      backgroundColor: 'rgba(0,0,0,0.04)',
                    }
                  }}
                >
                  {item.name}
                </Button>
              ))}
            </Stack>

            {/* Actions */}
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              {/* Button Action */}
              {buttonActionText && (
                <Button 
                  sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1,
                    fontSize: `${fontSize}px`
                  }} 
                  color="secondary"
                  href={puck?.isEditing ? "#" : buttonActionLink}
                >
                  <AccountCircleOutlined />
                  <Typography variant="body1" component="div" sx={{ fontWeight: 'bold', fontSize: `${fontSize}px` }}>
                    {buttonActionText}
                  </Typography>
                </Button>
              )}

              {/* Search */}
              {showSearch && (
                <IconButton sx={{ color: textColor }}>
                  <SearchOutlined />
                </IconButton>
              )}

              {/* Account */}
              {showAccount && (
                <IconButton sx={{ color: textColor }}>
                  <PersonOutlined />
                </IconButton>
              )}

              {/* Cart */}
              {showCart && (
                <IconButton sx={{ color: textColor }}>
                  <Badge badgeContent={cartItemCount} color="primary">
                    <ShoppingCartOutlined />
                  </Badge>
                </IconButton>
              )}

              {/* Mobile Menu */}
              <IconButton 
                sx={{ color: textColor, display: { lg: 'none' } }}
                onClick={handleMobileMenuToggle}
              >
                <MenuOutlined />
              </IconButton>
            </Stack>
          </Box>
        </Box>

        {/* Mobile Menu Drawer */}
        <Drawer 
          open={mobileMenuOpen} 
          onClose={handleMobileMenuClose} 
          anchor="left"
        >
          <Box sx={{ width: 280, height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header do Drawer */}
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee' }}>
              <Typography variant="h6" sx={{ fontSize: `${fontSize}px` }}>
                {logoText}
              </Typography>
              <IconButton onClick={handleMobileMenuClose}>
                <Close />
              </IconButton>
            </Box>

            {/* Menu Items */}
            <List component="nav" sx={{ flex: 1, p: 0 }}>
              {menuItems.map((menuItem) => (
                <DrawerMenuItem 
                  item={menuItem} 
                  key={menuItem.id} 
                  onClose={handleMobileMenuClose} 
                />
              ))}
            </List>

            {/* Footer do Drawer */}
            <Box sx={{ p: 2, borderTop: '1px solid #eee', textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Desenvolvido com ❤ por Whodo
              </Typography>
            </Box>
          </Box>
        </Drawer>
      </>
    );
  }
};