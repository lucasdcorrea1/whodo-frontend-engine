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
};

const defaultValue: TypographyConfig = {
  fontFamily: "Hero Section",
  weight: "Medium",
  size: "30px",
  color: "#000000",
  align: "left",
};

const fontFamilyOptions = [
  { value: "Hero Section", label: "Hero Section" },
  { value: "Roboto", label: "Roboto" },
  { value: "Open Sans", label: "Open Sans" },
  { value: "Montserrat", label: "Montserrat" },
  { value: "Lato", label: "Lato" },
  { value: "Poppins", label: "Poppins" },
  { value: "Inter", label: "Inter" },
  { value: "Playfair Display", label: "Playfair Display" },
  { value: "Source Sans Pro", label: "Source Sans Pro" },
  { value: "Raleway", label: "Raleway" },
];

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
  const handleChange = useCallback((field: keyof TypographyConfig, newValue: string) => {
    onChange({
      ...value,
      [field]: newValue,
    });
  }, [onChange, value]);

  const fontFamilySelect = useMemo(() => (
    <FormControl fullWidth size="small">
      <InputLabel>Família da Fonte</InputLabel>
      <Select
        value={value.fontFamily}
        label="Família da Fonte"
        onChange={(e) => handleChange("fontFamily", e.target.value)}
      >
        {fontFamilyOptions.map((font) => (
          <MenuItem
            key={font.value}
            value={font.value}
            sx={{ fontFamily: font.value }}
          >
            {font.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  ), [value.fontFamily, handleChange]);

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