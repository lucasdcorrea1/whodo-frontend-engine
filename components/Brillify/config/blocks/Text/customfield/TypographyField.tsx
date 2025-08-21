import React, { useCallback, useMemo } from "react";
import {
  Box,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  ToggleButtonGroup,
  ToggleButton,
} from "@mui/material";
import {
  FormatAlignLeft,
  FormatAlignCenter,
  FormatAlignRight,
  FormatAlignJustify,
} from "@mui/icons-material";
import ColorField from "./ColorField";
import { useFontManager, FontReference } from "./FontManager";

type TypographyFieldProps = {
  onChange: (value: TypographyConfig) => void;
  value?: TypographyConfig;
};

export type TypographyConfig = {
  fontFamily: string;
  weight: string;
  size: string;
  color: string;
  align: "left" | "center" | "right" | "justify";
  fontReference?: FontReference; // Referência completa da fonte para serialização
};

const defaultValue: TypographyConfig = {
  fontFamily: "Hero Section",
  weight: "Medium",
  size: "30px",
  color: "#000000",
  align: "left",
};

// Removido: agora usamos o FontManager para obter as opções de fonte

const fontWeightOptions = [
  "Light",
  "Regular",
  "Medium",
  "Semi Bold",
  "Bold",
  "Extra Bold",
];

const fontSizeOptions = [
  "12px",
  "14px",
  "16px",
  "18px",
  "20px",
  "24px",
  "30px",
  "36px",
  "48px",
  "60px",
  "72px",
];

const TypographyField = React.memo(({
  onChange,
  value = defaultValue,
}: TypographyFieldProps) => {
  const fontManager = useFontManager();
  
  const handleChange = useCallback((field: keyof TypographyConfig, newValue: string) => {
    const updatedValue = {
      ...value,
      [field]: newValue,
    };

    // Se mudou a fonte, cria/atualiza a referência
    if (field === 'fontFamily') {
      updatedValue.fontReference = fontManager.createFontReference(newValue);
      // Injeta a fonte para drag and drop se necessário
      fontManager.injectFontForDragDrop(newValue);
    }

    onChange(updatedValue);
  }, [onChange, value, fontManager]);

  const fontFamilySelect = useMemo(() => {
    const fontOptions = fontManager.getAllFonts();
    
    return (
      <FormControl fullWidth size="small">
        <InputLabel>Família da Fonte</InputLabel>
        <Select
          value={value.fontFamily}
          label="Família da Fonte"
          onChange={(e) => handleChange("fontFamily", e.target.value)}
        >
          {fontOptions.map((font) => (
            <MenuItem
              key={font.value}
              value={font.value}
              sx={{ 
                fontFamily: fontManager.getFontCSSValue(font.value),
                fontDisplay: 'swap'
              }}
            >
              {font.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }, [value.fontFamily, handleChange, fontManager]);

  const weightSelect = useMemo(() => (
    <FormControl fullWidth size="small">
      <InputLabel>Peso da Fonte</InputLabel>
      <Select
        value={value.weight}
        label="Peso da Fonte"
        onChange={(e) => handleChange("weight", e.target.value)}
      >
        {fontWeightOptions.map((weight) => (
          <MenuItem key={weight} value={weight}>
            {weight}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  ), [value.weight, handleChange]);

  const sizeSelect = useMemo(() => (
    <FormControl fullWidth size="small">
      <InputLabel>Tamanho</InputLabel>
      <Select
        value={value.size}
        label="Tamanho"
        onChange={(e) => handleChange("size", e.target.value)}
      >
        {fontSizeOptions.map((size) => (
          <MenuItem key={size} value={size}>
            {size}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  ), [value.size, handleChange]);

  const alignmentButtons = useMemo(() => (
    <FormControl fullWidth>
      <ToggleButtonGroup
        value={value.align}
        exclusive
        onChange={(_, newValue) => {
          if (newValue) handleChange("align", newValue);
        }}
        aria-label="text alignment"
        size="small"
        fullWidth
      >
        <ToggleButton value="left" aria-label="left aligned">
          <FormatAlignLeft />
        </ToggleButton>
        <ToggleButton value="center" aria-label="centered">
          <FormatAlignCenter />
        </ToggleButton>
        <ToggleButton value="right" aria-label="right aligned">
          <FormatAlignRight />
        </ToggleButton>
        <ToggleButton value="justify" aria-label="justified">
          <FormatAlignJustify />
        </ToggleButton>
      </ToggleButtonGroup>
    </FormControl>
  ), [value.align, handleChange]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      {fontFamilySelect}
      {weightSelect}
      {sizeSelect}
      <ColorField
        label="Cor"
        value={value.color}
        onChange={(newColor) => handleChange("color", newColor)}
      />
      {alignmentButtons}
    </Box>
  );
});

TypographyField.displayName = 'TypographyField';

export default TypographyField; 