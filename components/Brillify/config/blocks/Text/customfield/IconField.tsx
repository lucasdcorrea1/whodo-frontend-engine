import React, { useState, useMemo, useCallback, useRef } from "react";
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
} from "@mui/material";

import { 
  Home, Settings, Person, Email, Phone, LocationOn, Star, Favorite, 
  ShoppingCart, Search, Menu, Close, ArrowBack, ArrowForward, 
  Check, Add, Remove, Edit, Delete, Visibility, VisibilityOff,
  AccountCircle, Business, Work, School, Restaurant, Hotel, 
  LocalShipping, Payment, Security, Help, Info, Warning, Error
} from "@mui/icons-material";

interface IconInfo {
  name: string;
  fullName: string;
  Component: React.ComponentType<any>;
}

// Lista de ícones disponíveis para evitar importações massivas
const availableIcons = {
  Home, Settings, Person, Email, Phone, LocationOn, Star, Favorite, 
  ShoppingCart, Search, Menu, Close, ArrowBack, ArrowForward, 
  Check, Add, Remove, Edit, Delete, Visibility, VisibilityOff,
  AccountCircle, Business, Work, School, Restaurant, Hotel, 
  LocalShipping, Payment, Security, Help, Info, Warning, Error
};

interface IconFieldProps {
  value?: string;
  onChange: (value: string) => void;
  label: string;
}

const ICONS_PER_PAGE = 30;

const IconField = ({ value = "", onChange, label }: IconFieldProps) => {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  const searchTimeoutRef = useRef<number>();

  // Lista simplificada de ícones disponíveis
  const allIcons = useMemo<IconInfo[]>(() => {
    return Object.keys(availableIcons).map(name => ({
      name,
      fullName: name,
      Component: availableIcons[name as keyof typeof availableIcons]
    }));
  }, []);

  const handleClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  }, []);

  const handleClose = useCallback(() => {
    setAnchorEl(null);
    setSearchTerm("");
    setPage(1);
  }, []);

  const handleIconSelect = useCallback((iconName: string) => {
    onChange(iconName);
    handleClose();
  }, [onChange, handleClose]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    searchTimeoutRef.current = window.setTimeout(() => {
      setSearchTerm(value);
    }, 300);
  }, []);

  const open = Boolean(anchorEl);
  const id = open ? "icon-popover" : undefined;

  // Filtra os ícones com base no termo de pesquisa (memoizado)
  const filteredIcons = useMemo<IconInfo[]>(() => {
    if (!searchTerm) return allIcons;
    return allIcons.filter((icon) =>
      icon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [allIcons, searchTerm]);

  // Encontra o ícone selecionado
  const SelectedIcon = useMemo(() => {
    if (!value) return null;
    return availableIcons[value as keyof typeof availableIcons] || null;
  }, [value]);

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
              width: 400,
              maxHeight: 400,
              p: 2,
            }
          }
        }}
        TransitionProps={{
          timeout: 0
        }}
      >

        <TextField
          fullWidth
          size="small"
          placeholder="Pesquisar ícones..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />
        <Box sx={{ height: 300, overflow: 'auto' }}>
          <Grid container spacing={1} sx={{ p: 1 }}>
            {filteredIcons
              .slice((page - 1) * ICONS_PER_PAGE, page * ICONS_PER_PAGE)
              .map((icon) => {
                return (
                  <Grid item key={icon.fullName}>
                    <IconButton
                      onClick={() => handleIconSelect(icon.fullName)}
                      sx={{
                        p: 1,
                        borderRadius: 1,
                        "&:hover": {
                          bgcolor: "action.hover",
                        },
                      }}
                    >
                      <Box
                        component={icon.Component}
                        sx={{
                          fontSize: 24,
                          color: value === icon.fullName ? "primary.main" : "inherit",
                        }}
                      />
                    </IconButton>
                  </Grid>
                );
              })}
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <Pagination
              count={Math.ceil(filteredIcons.length / ICONS_PER_PAGE)}
              page={page}
              onChange={(_, newPage) => setPage(newPage)}
              size="small"
            />
          </Box>
        </Box>
      </Popover>
    </FieldLabel>
  );
};

export default IconField;
