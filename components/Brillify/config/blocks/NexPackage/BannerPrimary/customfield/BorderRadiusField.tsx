import React, { useState } from "react";
import { FieldLabel } from "@measured/puck";
import { Box, Input, IconButton, Tooltip, useTheme, Typography } from "@mui/material";
import CropSquareRoundedIcon from '@mui/icons-material/CropSquareRounded';
import AllOutRoundedIcon from '@mui/icons-material/AllOutRounded';

const CORNERS = ["TL", "TR", "BR", "BL"] as const;
type Corner = typeof CORNERS[number];

type BorderRadiusFieldProps = {
  onChange: (value: string) => void;
  value?: string;
  label: string;
};

function parseRadius(value: string): Record<Corner, string> {
  // Aceita: "10px" ou "10px 20px 30px 40px"
  const arr = value.trim().split(/\s+/);
  if (arr.length === 1) {
    return { TL: arr[0], TR: arr[0], BR: arr[0], BL: arr[0] };
  }
  return {
    TL: arr[0] || "0px",
    TR: arr[1] || arr[0] || "0px",
    BR: arr[2] || arr[0] || "0px",
    BL: arr[3] || arr[0] || "0px"
  };
}

function joinRadius(r: Record<Corner, string>): string {
  // Se todos iguais, retorna um só
  if (r.TL === r.TR && r.TR === r.BR && r.BR === r.BL) return r.TL;
  return `${r.TL} ${r.TR} ${r.BR} ${r.BL}`;
}

const BorderRadiusField = ({ onChange, value = "0px", label }: BorderRadiusFieldProps) => {
  const theme = useTheme();
  const [individual, setIndividual] = useState(() => {
    const r = parseRadius(value);
    return !(r.TL === r.TR && r.TR === r.BR && r.BR === r.BL);
  });
  const [radius, setRadius] = useState<Record<Corner, string>>(() => parseRadius(value));

  // Sincroniza com valor externo
  React.useEffect(() => {
    setRadius(parseRadius(value));
  }, [value]);

  const handleInput = (corner: Corner, v: string) => {
    let val = v.replace(/[^\d]/g, "");
    if (val.length > 3) val = val.slice(0, 3);
    const px = val ? `${parseInt(val, 10)}px` : "0px";
    const next = { ...radius, [corner]: px };
    setRadius(next);
    onChange(joinRadius(next));
  };

  const handleGlobalInput = (v: string) => {
    let val = v.replace(/[^\d]/g, "");
    if (val.length > 3) val = val.slice(0, 3);
    const px = val ? `${parseInt(val, 10)}px` : "0px";
    const next = { TL: px, TR: px, BR: px, BL: px };
    setRadius(next);
    onChange(joinRadius(next));
  };

  const toggleMode = () => {
    setIndividual((prev) => {
      if (!prev) {
        // indo para individual, mantém todos iguais
        setRadius((r) => ({ TL: r.TL, TR: r.TL, BR: r.TL, BL: r.TL }));
        onChange(joinRadius({ TL: radius.TL, TR: radius.TL, BR: radius.TL, BL: radius.TL }));
      } else {
        // indo para global, pega o TL
        setRadius((r) => ({ TL: r.TL, TR: r.TL, BR: r.TL, BL: r.TL }));
        onChange(radius.TL);
      }
      return !prev;
    });
  };

  return (
    <FieldLabel label={label}>
      <Box sx={{
        display: "flex",
        alignItems: "center",
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        p: 1,
        background: theme.palette.mode === "dark" ? "#232323" : "#fafbfc"
      }}>
        <Box sx={{ display: "flex", flex: 1, gap: 0.5 }}>
          {individual ? (
            CORNERS.map((corner, idx) => (
              <Box key={corner} sx={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
                <Input
                  value={parseInt(radius[corner], 10) || ""}
                  onChange={e => handleInput(corner, e.target.value)}
                  inputProps={{
                    style: { textAlign: "center", fontSize: 15, width: 32, padding: 0 },
                    maxLength: 3,
                    min: 0,
                    max: 150,
                    "aria-label": corner
                  }}
                  sx={{ width: 32, fontSize: 15, p: 0, background: 'transparent', borderRadius: 1, border: '1px solid #e0e0e0', mb: 0.5 }}
                  type="text"
                  disableUnderline
                />
                <Typography variant="caption" sx={{ fontSize: 11, color: 'text.secondary', mt: -0.5 }}>{corner}</Typography>
              </Box>
            ))
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
              <Input
                value={parseInt(radius.TL, 10) || ""}
                onChange={e => handleGlobalInput(e.target.value)}
                inputProps={{
                  style: { textAlign: "center", fontSize: 15, width: 32, padding: 0 },
                  maxLength: 3,
                  min: 0,
                  max: 150,
                  "aria-label": "Global border radius"
                }}
                sx={{ width: 32, fontSize: 15, p: 0, background: 'transparent', borderRadius: 1, border: '1px solid #e0e0e0', mb: 0.5 }}
                type="text"
                disableUnderline
              />
              <Typography variant="caption" sx={{ fontSize: 11, color: 'text.secondary', mt: -0.5 }}>Global</Typography>
            </Box>
          )}
        </Box>
        <Tooltip title={individual ? "Global" : "Individual"} placement="top">
          <IconButton
            onClick={toggleMode}
            sx={{ ml: 1, border: `2px solid ${theme.palette.primary.main}`, borderRadius: 2, background: individual ? theme.palette.primary.main : 'transparent', color: individual ? '#fff' : theme.palette.primary.main, width: 40, height: 40 }}
          >
            {individual ? <CropSquareRoundedIcon /> : <AllOutRoundedIcon />}
          </IconButton>
        </Tooltip>
      </Box>
    </FieldLabel>
  );
};

export default BorderRadiusField; 