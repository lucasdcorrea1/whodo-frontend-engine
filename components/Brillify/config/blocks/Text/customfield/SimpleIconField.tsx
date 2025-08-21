import React, { useState, useCallback } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  Grid,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";

import { 
  Home, Settings, Person, Email, Phone, LocationOn, Star, Favorite, 
  ShoppingCart, Search, Menu, Close, ArrowBack, ArrowForward, 
  Check, Add, Remove, Edit, Delete, Visibility, VisibilityOff,
  AccountCircle, Business, Work, School, Restaurant, Hotel, 
  LocalShipping, Payment, Security, Help, Info, Warning, Error
} from "@mui/icons-material";

// Lista de ícones disponíveis
const availableIcons = {
  Home, Settings, Person, Email, Phone, LocationOn, Star, Favorite, 
  ShoppingCart, Search, Menu, Close, ArrowBack, ArrowForward, 
  Check, Add, Remove, Edit, Delete, Visibility, VisibilityOff,
  AccountCircle, Business, Work, School, Restaurant, Hotel, 
  LocalShipping, Payment, Security, Help, Info, Warning, Error
};

interface SimpleIconFieldProps {
  value?: string;
  onChange: (value: string) => void;
  label: string;
}

const SimpleIconField = ({ value = "", onChange, label }: SimpleIconFieldProps) => {
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const handleOpen = useCallback(() => setOpen(true), []);
  const handleClose = useCallback(() => {
    setOpen(false);
    setSearchTerm("");
  }, []);

  const handleIconSelect = useCallback((iconName: string) => {
    onChange(iconName);
    handleClose();
  }, [onChange, handleClose]);

  const filteredIcons = Object.entries(availableIcons).filter(([name]) =>
    name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const SelectedIcon = value ? availableIcons[value as keyof typeof availableIcons] : null;

  return (
    <Box>
      <Typography variant="body2" sx={{ mb: 1 }}>
        {label}
      </Typography>
      <Button
        variant="outlined"
        onClick={handleOpen}
        startIcon={SelectedIcon ? <SelectedIcon /> : null}
        sx={{ mb: 1 }}
      >
        {value || "Selecionar ícone"}
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>
          Selecionar Ícone
          <IconButton
            onClick={handleClose}
            sx={{ position: 'absolute', right: 8, top: 8 }}
          >
            <Close />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            placeholder="Buscar ícone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ mb: 2 }}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
            }}
          />
          <Grid container spacing={1}>
            {filteredIcons.map(([name, IconComponent]) => (
              <Grid item xs={2} sm={1.5} md={1} key={name}>
                <IconButton
                  onClick={() => handleIconSelect(name)}
                  sx={{
                    width: '100%',
                    aspectRatio: '1',
                    border: value === name ? 2 : 1,
                    borderColor: value === name ? 'primary.main' : 'divider',
                    borderStyle: 'solid',
                    borderRadius: 1,
                    '&:hover': {
                      borderColor: 'primary.main',
                    }
                  }}
                >
                  <IconComponent />
                </IconButton>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default SimpleIconField;
