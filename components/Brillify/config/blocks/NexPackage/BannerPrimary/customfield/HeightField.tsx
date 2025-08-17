import React from "react";
import { FieldLabel } from "@measured/puck";
import { Box, Slider, Typography, Input } from "@mui/material";

type HeightFieldProps = {
  onChange: (value: string) => void;
  value?: string;
  label: string;
};

const HeightField = ({ onChange, value = "0", label }: HeightFieldProps) => {
  const handleSliderChange = (_event: Event, newValue: number | number[]) => {
    onChange(`${newValue}px`);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = event.target.value;
    if (newValue.endsWith("px")) {
      newValue = newValue.slice(0, -2);
    }
    const numValue = Number(newValue);
    if (!isNaN(numValue) && numValue >= 0) {
      onChange(`${numValue}px`);
    }
  };

  const numericValue = Number(value.replace("px", ""));

  return (
    <FieldLabel label={label}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <Box sx={{ width: "100%" }}>
          <Input
            value={value}
            size="small"
            onChange={handleInputChange}
            inputProps={{
              step: 1,
              min: 0,
              max: 500,
              type: "text",
              "aria-label": label
            }}
          />
          <Slider
            value={numericValue}
            onChange={handleSliderChange}
            min={0}
            max={500}
            step={1}
            aria-label={label}
          />
        </Box>
      </Box>
    </FieldLabel>
  );
};

export default HeightField; 