import React, { useState, useEffect } from "react";
import { FieldLabel } from "@measured/puck";
import {
  Box,
  IconButton,
  Typography,
  useTheme,
  Input,
  Popover,
  Button,
  Grid,
  Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import ColorLensIcon from "@mui/icons-material/ColorLens";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";
import { alpha } from "@mui/material/styles";

interface ColorFieldProps {
  value?: string;
  onChange: (color: string) => void;
  label: string;
  defaultColor?: string;
  showTransparent?: boolean;
  presetColors?: string[];
}

const defaultPresetColors = [
  "#000000",
  "#FFFFFF",
  "#F44336",
  "#E91E63",
  "#9C27B0",
  "#673AB7",
  "#3F51B5",
  "#2196F3",
  "#03A9F4",
  "#00BCD4",
  "#009688",
  "#4CAF50",
  "#8BC34A",
  "#CDDC39",
  "#FFEB3B",
  "#FFC107",
  "#FF9800",
  "#FF5722",
  "#795548",
  "#9E9E9E",
];

const isValidHexColor = (color: string) => /^#([0-9A-F]{3}){1,2}$/i.test(color);

const ColorField: React.FC<ColorFieldProps> = ({
  value = "",
  onChange,
  label,
  defaultColor = "#000000",
  showTransparent = false,
  presetColors = defaultPresetColors,
}) => {
  const theme = useTheme();
  const [color, setColor] = useState(value || defaultColor);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [recentColors, setRecentColors] = useState<string[]>([]);

  useEffect(() => {
    if (value && isValidHexColor(value)) {
      setColor(value);
    }
  }, [value]);

  const handleColorChange = (newColor: string) => {
    setColor(newColor);
    onChange(newColor);
    
    // Adiciona à lista de cores recentes
    if (isValidHexColor(newColor)) {
      setRecentColors((prev) => {
        const updated = [newColor, ...prev.filter((c) => c !== newColor)].slice(0, 5);
        return updated;
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newColor = e.target.value;
    setColor(newColor); // Atualiza imediatamente para melhor UX
    if (isValidHexColor(newColor)) {
      handleColorChange(newColor);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    if (showTransparent) {
      handleColorChange("transparent");
    } else {
      handleColorChange(defaultColor);
    }
  };

  return (
    <FieldLabel label={label}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {/* Preview da cor */}
          <Button
            onClick={(e) => setAnchorEl(e.currentTarget)}
            sx={{
              width: 40,
              height: 40,
              minWidth: 40,
              p: 0,
              backgroundColor: color,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 1,
              "&:hover": {
                backgroundColor: color,
                opacity: 0.9,
              },
            }}
          >
            <ColorLensIcon
              sx={{
                opacity: 0,
                transition: "0.2s",
                color: theme.palette.getContrastText(color),
                "&:hover": { opacity: 1 },
              }}
            />
          </Button>

          {/* Input de texto */}
          <Input
            value={color}
            onChange={handleInputChange}
            sx={{
              width: 100,
              fontSize: "0.875rem",
            }}
          />

          {/* Botões de ação */}
          <Tooltip title={copied ? "Copiado!" : "Copiar cor"}>
            <IconButton size="small" onClick={handleCopy}>
              {copied ? <CheckIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
            </IconButton>
          </Tooltip>

          <Tooltip title="Limpar">
            <IconButton size="small" onClick={handleClear} color="error">
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>

        {/* Popover com seletor de cores */}
        <Popover
          open={Boolean(anchorEl)}
          anchorEl={anchorEl}
          onClose={() => setAnchorEl(null)}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "left",
          }}
        >
          <Box sx={{ p: 2, width: 280 }}>
            {/* Cores recentes */}
            {recentColors.length > 0 && (
              <>
                <Typography variant="caption" sx={{ mb: 1, display: "block" }}>
                  Cores recentes
                </Typography>
                <Grid container spacing={1} sx={{ mb: 2 }}>
                  {recentColors.map((recentColor) => (
                    <Grid item key={recentColor}>
                      <Tooltip title={recentColor}>
                        <Button
                          onClick={() => handleColorChange(recentColor)}
                          sx={{
                            width: 30,
                            height: 30,
                            minWidth: 30,
                            p: 0,
                            backgroundColor: recentColor,
                            border: `1px solid ${theme.palette.divider}`,
                            "&:hover": {
                              backgroundColor: recentColor,
                              opacity: 0.9,
                            },
                          }}
                        />
                      </Tooltip>
                    </Grid>
                  ))}
                </Grid>
              </>
            )}

            {/* Cores predefinidas */}
            <Typography variant="caption" sx={{ mb: 1, display: "block" }}>
              Cores predefinidas
            </Typography>
            <Grid container spacing={1}>
              {presetColors.map((presetColor) => (
                <Grid item key={presetColor}>
                  <Tooltip title={presetColor}>
                    <Button
                      onClick={() => handleColorChange(presetColor)}
                      sx={{
                        width: 30,
                        height: 30,
                        minWidth: 30,
                        p: 0,
                        backgroundColor: presetColor,
                        border: `1px solid ${theme.palette.divider}`,
                        "&:hover": {
                          backgroundColor: presetColor,
                          opacity: 0.9,
                        },
                      }}
                    />
                  </Tooltip>
                </Grid>
              ))}
            </Grid>

            {/* Seletor de cor nativo */}
            <Box sx={{ mt: 2 }}>
              <input
                type="color"
                value={color}
                onChange={(e) => handleColorChange(e.target.value)}
                onInput={(e) => {
                  const target = e.target as HTMLInputElement;
                  setColor(target.value);
                }}
                style={{
                  width: "100%",
                  height: "40px",
                  padding: 0,
                  border: "none",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              />
            </Box>
          </Box>
        </Popover>
      </Box>
    </FieldLabel>
  );
};

export default ColorField; 