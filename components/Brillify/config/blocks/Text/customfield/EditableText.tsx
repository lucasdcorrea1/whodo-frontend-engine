import React, { useState, useRef, useEffect } from "react";
import { Box, ClickAwayListener, TextareaAutosize } from "@mui/material";
import { TypographyConfig } from "./TypographyField";
import EditIcon from "@mui/icons-material/Edit";

interface EditableTextProps {
  text: string;
  typography: TypographyConfig;
  onChange: (text: string) => void;
  maxWidth?: string;
}

const EditableText = ({ text, typography, onChange, maxWidth }: EditableTextProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localText, setLocalText] = useState(text);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setLocalText(text);
  }, [text]);

  useEffect(() => {
    if (isEditing && textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.setSelectionRange(
        textareaRef.current.value.length,
        textareaRef.current.value.length
      );
    }
  }, [isEditing]);

  const handleClick = () => {
    setIsEditing(true);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setLocalText(newValue);
    onChange(newValue);
  };

  const handleClickAway = () => {
    setIsEditing(false);
  };

  const getTextWeight = () => {
    switch (typography.weight) {
      case "Semi Bold":
        return 600;
      case "Extra Bold":
        return 800;
      case "Bold":
        return 700;
      case "Medium":
        return 500;
      case "Regular":
        return 400;
      default:
        return 300; // Light
    }
  };

  const sharedStyles = {
    width: "100%",
    maxWidth,
    fontSize: typography.size,
    fontFamily: typography.fontFamily,
    fontWeight: getTextWeight(),
    color: typography.color,
    lineHeight: 1.5,
    textAlign: typography.align as any,
    display: "block",
    margin: 0,
    padding: "8px",
  };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box
        sx={{
          position: "relative",
          width: "100%",
          cursor: "pointer",
          "&:hover": {
            "& .edit-icon": {
              opacity: 1,
            },
          },
        }}
      >
        {isEditing ? (
          <TextareaAutosize
            ref={textareaRef}
            value={localText}
            onChange={handleChange}
            style={{
              ...sharedStyles,
              background: "transparent",
              border: "1px solid",
              borderColor: "rgba(0,0,0,0.2)",
              borderRadius: "4px",
              resize: "none",
              minHeight: "100px",
              outline: "none",
              cursor: "text",
            }}
          />
        ) : (
          <Box
            onClick={handleClick}
            sx={{
              ...sharedStyles,
              position: "relative",
              whiteSpace: "pre-wrap",
              borderRadius: "4px",
              transition: "all 0.2s",
              "&:hover": {
                backgroundColor: "rgba(0,0,0,0.04)",
              },
            }}
          >
            {localText || "Clique para editar"}
            <Box
              className="edit-icon"
              sx={{
                position: "absolute",
                top: "50%",
                right: -36,
                transform: "translateY(-50%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 32,
                height: 32,
                borderRadius: "50%",
                backgroundColor: "action.selected",
                color: "text.secondary",
                opacity: 0,
                transition: "opacity 0.2s",
              }}
            >
              <EditIcon fontSize="small" />
            </Box>
          </Box>
        )}
      </Box>
    </ClickAwayListener>
  );
};

export default EditableText; 