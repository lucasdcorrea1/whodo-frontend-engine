import React, { useState, useCallback, useRef, useEffect } from "react";
import { FieldLabel } from "@measured/puck";
import { TextField as MuiTextField } from "@mui/material";

interface TextFieldProps {
  value?: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
}

const TextField = ({
  value = "",
  onChange,
  label,
  placeholder,
  multiline = true,
  rows = 4,
}: TextFieldProps) => {
  // Mantém um estado local para o valor
  const [localValue, setLocalValue] = useState(value);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  
  // Atualiza o estado local quando o valor da prop muda
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Gerencia as mudanças localmente antes de propagar
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      setLocalValue(newValue);
      onChange(newValue);
    },
    [onChange]
  );

  // Mantém o foco no campo após cada mudança
  useEffect(() => {
    if (inputRef.current) {
      const length = localValue.length;
      inputRef.current.focus();
      inputRef.current.setSelectionRange(length, length);
    }
  }, [localValue]);

  return (
    <FieldLabel label={label}>
      <MuiTextField
        inputRef={inputRef}
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        multiline={multiline}
        rows={rows}
        fullWidth
        size="small"
        variant="outlined"
        sx={{
          "& .MuiOutlinedInput-root": {
            backgroundColor: "background.paper",
          },
        }}
      />
    </FieldLabel>
  );
};

export default TextField; 