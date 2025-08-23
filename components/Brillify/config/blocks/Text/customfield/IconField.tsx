import React, { useState, useMemo, useCallback, useRef, useEffect } from "react";
import { FieldLabel } from "@measured/puck";
import {
  Box,
  TextField,
  Popover,
  Grid,
  IconButton,
  InputAdornment,
  Typography,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
} from "@mui/material";
import { Search } from "@mui/icons-material";

// Importações dinâmicas dos ícones mais populares por categoria
import * as FaIcons from "react-icons/fa"; // Font Awesome
import * as MdIcons from "react-icons/md"; // Material Design
import * as IoIcons from "react-icons/io5"; // Ionicons
import * as BsIcons from "react-icons/bs"; // Bootstrap
import * as AiIcons from "react-icons/ai"; // Ant Design
import * as BiIcons from "react-icons/bi"; // Box Icons
import * as FiIcons from "react-icons/fi"; // Feather
import * as HiIcons from "react-icons/hi2"; // Heroicons
import * as RiIcons from "react-icons/ri"; // Remix Icon
import * as SiIcons from "react-icons/si"; // Simple Icons (marcas/logos)

interface IconInfo {
  name: string;
  fullName: string;
  Component: React.ComponentType<any>;
  category: string;
  tags: string[];
}

interface IconFieldProps {
  value?: string;
  onChange: (value: string) => void;
  label: string;
}

const ICONS_PER_PAGE = 48;

// Categorias de ícones com seus respectivos conjuntos
const iconCategories = {
  "Redes Sociais": {
    icons: SiIcons,
    filter: (name: string) => [
      'whatsapp', 'facebook', 'instagram', 'twitter', 'linkedin', 'youtube', 
      'tiktok', 'telegram', 'discord', 'snapchat', 'pinterest', 'reddit'
    ].some(social => name.toLowerCase().includes(social))
  },
  "Geral": {
    icons: FaIcons,
    filter: (name: string) => !name.startsWith('Fa6') // Evita duplicatas
  },
  "Material": {
    icons: MdIcons,
    filter: () => true
  },
  "Interface": {
    icons: IoIcons,
    filter: () => true
  },
  "Bootstrap": {
    icons: BsIcons,
    filter: () => true
  },
  "Minimalista": {
    icons: FiIcons,
    filter: () => true
  },
  "Heroicons": {
    icons: HiIcons,
    filter: () => true
  },
  "Box Icons": {
    icons: BiIcons,
    filter: () => true
  },
  "Remix": {
    icons: RiIcons,
    filter: () => true
  }
};

// Tags para melhor busca
const getIconTags = (iconName: string): string[] => {
  const name = iconName.toLowerCase();
  const tags: string[] = [];
  
  // Tags por nome
  if (name.includes('whatsapp')) tags.push('whatsapp', 'chat', 'mensagem', 'social');
  if (name.includes('facebook')) tags.push('facebook', 'social', 'rede social');
  if (name.includes('instagram')) tags.push('instagram', 'social', 'foto');
  if (name.includes('home')) tags.push('casa', 'início', 'home');
  if (name.includes('user') || name.includes('person')) tags.push('usuário', 'pessoa', 'perfil');
  if (name.includes('email') || name.includes('mail')) tags.push('email', 'correio', 'mensagem');
  if (name.includes('phone')) tags.push('telefone', 'contato', 'ligação');
  if (name.includes('cart') || name.includes('shop')) tags.push('carrinho', 'compras', 'loja');
  if (name.includes('heart')) tags.push('coração', 'favorito', 'curtir');
  if (name.includes('star')) tags.push('estrela', 'favorito', 'avaliação');
  if (name.includes('search')) tags.push('busca', 'procurar', 'pesquisar');
  if (name.includes('menu')) tags.push('menu', 'navegação', 'hambúrguer');
  if (name.includes('close') || name.includes('times')) tags.push('fechar', 'cancelar', 'x');
  if (name.includes('arrow')) tags.push('seta', 'direção', 'navegação');
  if (name.includes('check')) tags.push('confirmar', 'ok', 'sucesso');
  if (name.includes('edit')) tags.push('editar', 'modificar', 'lápis');
  if (name.includes('delete') || name.includes('trash')) tags.push('deletar', 'excluir', 'lixo');
  if (name.includes('download')) tags.push('baixar', 'download', 'salvar');
  if (name.includes('upload')) tags.push('enviar', 'upload', 'carregar');
  if (name.includes('play')) tags.push('reproduzir', 'play', 'vídeo');
  if (name.includes('pause')) tags.push('pausar', 'parar');
  if (name.includes('calendar')) tags.push('calendário', 'data', 'agenda');
  if (name.includes('clock') || name.includes('time')) tags.push('relógio', 'tempo', 'hora');
  if (name.includes('location') || name.includes('map')) tags.push('localização', 'mapa', 'endereço');
  if (name.includes('lock')) tags.push('cadeado', 'segurança', 'privado');
  if (name.includes('unlock')) tags.push('destravar', 'abrir', 'público');
  if (name.includes('eye')) tags.push('olho', 'visualizar', 'ver');
  if (name.includes('bell')) tags.push('sino', 'notificação', 'alerta');
  if (name.includes('settings') || name.includes('gear')) tags.push('configurações', 'ajustes');
  if (name.includes('info')) tags.push('informação', 'ajuda', 'detalhes');
  if (name.includes('warning')) tags.push('aviso', 'atenção', 'cuidado');
  if (name.includes('error')) tags.push('erro', 'problema', 'falha');
  if (name.includes('success')) tags.push('sucesso', 'confirmado', 'ok');
  
  return tags;
};

const IconField = ({ value = "", onChange, label }: IconFieldProps) => {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [page, setPage] = useState(1);
  const [allIcons, setAllIcons] = useState<IconInfo[]>([]);

  // Carrega todos os ícones na inicialização
  useEffect(() => {
    const loadIcons = () => {
      const icons: IconInfo[] = [];
      
      Object.entries(iconCategories).forEach(([category, { icons: iconSet, filter }]) => {
        Object.entries(iconSet).forEach(([iconName, IconComponent]) => {
          if (filter(iconName) && typeof IconComponent === 'function') {
            icons.push({
              name: iconName,
              fullName: iconName,
              Component: IconComponent,
              category,
              tags: getIconTags(iconName)
            });
          }
        });
      });
      
      setAllIcons(icons);
    };
    
    loadIcons();
  }, []);

  const handleClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
    setSearchTerm("");
    setSelectedCategory("Todos");
    setPage(1);
  }, []);

  const handleIconSelect = useCallback((iconName: string) => {
    onChange(iconName);
    handleClose();
  }, [onChange, handleClose]);

  const open = Boolean(anchorEl);
  const id = open ? "icon-popover" : undefined;

  // Filtra os ícones com base no termo de pesquisa e categoria
  const filteredIcons = useMemo<IconInfo[]>(() => {
    let filtered = allIcons;
    
    // Filtro por categoria
    if (selectedCategory !== "Todos") {
      filtered = filtered.filter(icon => icon.category === selectedCategory);
    }
    
    // Filtro por pesquisa
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter((icon) => {
        return (
          icon.name.toLowerCase().includes(term) ||
          icon.tags.some(tag => tag.includes(term))
        );
      });
    }
    
    return filtered;
  }, [allIcons, searchTerm, selectedCategory]);

  // Encontra o ícone selecionado
  const SelectedIcon = useMemo(() => {
    if (!value || !allIcons.length) return null;
    const icon = allIcons.find(icon => icon.name === value);
    return icon?.Component || null;
  }, [value, allIcons]);

  // Categorias disponíveis
  const categories = ["Todos", ...Object.keys(iconCategories)];

  return (
    <FieldLabel label={label}>
      <Box
        onClick={handleClick}
        sx={{
          cursor: "pointer",
          border: "1px solid",
          borderColor: "divider",
          borderRadius: 1,
          p: 1,
          display: "flex",
          alignItems: "center",
          gap: 1,
          bgcolor: "background.paper",
          minHeight: 48,
        }}
      >
        {SelectedIcon ? (
          <Box component={SelectedIcon} sx={{ fontSize: 24 }} />
        ) : (
          <Box
            sx={{
              width: 24,
              height: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px dashed",
              borderColor: "divider",
              borderRadius: 1,
            }}
          >
            <Typography variant="caption">?</Typography>
          </Box>
        )}
        <Typography>{value || "Selecione um ícone"}</Typography>
        {value && (
          <Chip 
            label={allIcons.find(icon => icon.name === value)?.category || "Desconhecido"}
            size="small"
            variant="outlined"
          />
        )}
      </Box>

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        slotProps={{
          paper: {
            sx: {
              width: 500,
              maxHeight: 600,
              p: 2,
            }
          }
        }}
      >
        {/* Filtros */}
        <Box sx={{ mb: 2, display: 'flex', gap: 2 }}>
          <TextField
            size="small"
            placeholder="Pesquisar (ex: whatsapp, casa, email)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{ flex: 1 }}
          />
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Categoria</InputLabel>
            <Select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setPage(1);
              }}
              label="Categoria"
            >
              {categories.map(category => (
                <MenuItem key={category} value={category}>
                  {category}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Informações */}
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            {filteredIcons.length} ícones encontrados
          </Typography>
          {searchTerm && (
            <Typography variant="body2" color="primary">
              Pesquisando por: &quot;{searchTerm}&quot;
            </Typography>
          )}
        </Box>

        {/* Grid de ícones */}
        <Box sx={{ height: 400, overflow: 'auto' }}>
          <Grid container spacing={0.5}>
            {filteredIcons
              .slice((page - 1) * ICONS_PER_PAGE, page * ICONS_PER_PAGE)
              .map((icon) => (
                <Grid item key={icon.fullName}>
                  <IconButton
                    onClick={() => handleIconSelect(icon.fullName)}
                    title={`${icon.name} (${icon.category})`}
                    sx={{
                      p: 1,
                      borderRadius: 1,
                      border: value === icon.fullName ? 2 : 0,
                      borderColor: "primary.main",
                      "&:hover": {
                        bgcolor: "action.hover",
                      },
                    }}
                  >
                    <Box
                      component={icon.Component}
                      sx={{
                        fontSize: 20,
                        color: value === icon.fullName ? "primary.main" : "inherit",
                      }}
                    />
                  </IconButton>
                </Grid>
              ))}
          </Grid>
          
          {filteredIcons.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography color="text.secondary">
                Nenhum ícone encontrado
              </Typography>
            </Box>
          )}
          
          {/* Paginação */}
          {filteredIcons.length > ICONS_PER_PAGE && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Pagination
                count={Math.ceil(filteredIcons.length / ICONS_PER_PAGE)}
                page={page}
                onChange={(_, newPage) => setPage(newPage)}
                size="small"
              />
            </Box>
          )}
        </Box>
      </Popover>
    </FieldLabel>
  );
};

export default IconField;
