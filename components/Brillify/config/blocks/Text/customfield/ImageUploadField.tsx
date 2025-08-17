import React, { useRef, useState } from "react";
import { FieldLabel } from "@measured/puck";
import { Box, Button, IconButton, CircularProgress, Typography, useTheme, Avatar, ToggleButtonGroup, ToggleButton, Input } from "@mui/material";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import ColorLensIcon from '@mui/icons-material/ColorLens';

interface ImageUploadFieldProps {
  value?: string;
  onChange: (url: string) => void;
  label: string;
}

const API_URL = "https://cdn.api.whodo.com.br/api/v1/upload/image";

const isColor = (val?: string) => !!val && /^#([0-9a-f]{3}){1,2}$/i.test(val);

const ImageUploadField: React.FC<ImageUploadFieldProps> = ({ value, onChange, label }) => {
  const theme = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'image' | 'color'>(isColor(value) ? 'color' : 'image');
  const [color, setColor] = useState<string>(isColor(value) ? value! : '#cccccc');

  React.useEffect(() => {
    if (isColor(value)) {
      setMode('color');
      setColor(value!);
    } else if (value) {
      setMode('image');
    }
  }, [value]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(API_URL, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Erro ao fazer upload");
      const data = await res.json();
      if (data.objectURL) {
        onChange(data.objectURL);
      } else {
        setError("Resposta inválida do servidor");
      }
    } catch (err: any) {
      setError(err.message || "Erro desconhecido");
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = () => {
    onChange("");
    setError(null);
  };

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setColor(e.target.value);
    onChange(e.target.value);
  };

  const handleModeChange = (_: any, newMode: 'image' | 'color') => {
    if (!newMode) return;
    setMode(newMode);
    if (newMode === 'color') {
      onChange(color);
    } else {
      onChange("");
    }
  };

  return (
    <FieldLabel label={label}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <ToggleButtonGroup
          value={mode}
          exclusive
          onChange={handleModeChange}
          size="small"
          sx={{ mb: 1, alignSelf: 'flex-start' }}
        >
          <ToggleButton value="image" sx={{ px: 2 }}>
            <CloudUploadIcon fontSize="small" sx={{ mr: 1 }} /> Imagem
          </ToggleButton>
          <ToggleButton value="color" sx={{ px: 2 }}>
            <ColorLensIcon fontSize="small" sx={{ mr: 1 }} /> Cor
          </ToggleButton>
        </ToggleButtonGroup>
        {mode === 'image' ? (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            {value ? (
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Avatar
                  src={value}
                  alt="preview"
                  variant="rounded"
                  sx={{ width: 56, height: 56, border: `1px solid ${theme.palette.divider}` }}
                />
                <IconButton onClick={handleRemove} color="error" size="small">
                  <DeleteIcon />
                </IconButton>
              </Box>
            ) : (
              <Button
                variant="outlined"
                startIcon={loading ? <CircularProgress size={18} /> : <CloudUploadIcon />}
                component="span"
                onClick={() => fileInputRef.current?.click()}
                disabled={loading}
                sx={{ minWidth: 120 }}
              >
                {loading ? "Enviando..." : "Selecionar imagem"}
              </Button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
          </Box>
        ) : (
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                border: `1px solid ${theme.palette.divider}`,
                background: color,
                boxShadow: theme.shadows[1],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
            <Input
              type="color"
              value={color}
              onChange={handleColorChange}
              sx={{ width: 40, height: 40, p: 0, minWidth: 0, border: 'none', background: 'none' }}
              inputProps={{ style: { width: 40, height: 40, padding: 0, border: 'none', background: 'none' } }}
            />
            <IconButton onClick={handleRemove} color="error" size="small">
              <DeleteIcon />
            </IconButton>
          </Box>
        )}
        {error && <Typography color="error" variant="caption">{error}</Typography>}
        {mode === 'image' && value && (
          <Typography variant="caption" sx={{ wordBreak: 'break-all', mt: 0.5 }}>{value}</Typography>
        )}
        {mode === 'color' && color && (
          <Typography variant="caption" sx={{ mt: 0.5 }}>{color}</Typography>
        )}
      </Box>
    </FieldLabel>
  );
};

export default ImageUploadField; 