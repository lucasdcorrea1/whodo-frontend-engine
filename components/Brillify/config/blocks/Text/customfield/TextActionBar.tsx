import React from "react";
import { Box, IconButton, Tooltip } from "@mui/material";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

interface TextActionBarProps {
  onDuplicate: () => void;
  onDelete: () => void;
  onEdit?: () => void;
  showEditButton?: boolean;
}

const TextActionBar = ({
  onDuplicate,
  onDelete,
  onEdit,
  showEditButton = true,
}: TextActionBarProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 0.5,
        backgroundColor: "background.paper",
        borderRadius: 1,
        padding: "4px",
        boxShadow: 1,
      }}
    >
      <Tooltip title="Duplicar">
        <IconButton
          size="small"
          onClick={onDuplicate}
          sx={{ color: "action.active" }}
        >
          <ContentCopyIcon fontSize="small" />
        </IconButton>
      </Tooltip>

      {showEditButton && onEdit && (
        <Tooltip title="Editar">
          <IconButton
            size="small"
            onClick={onEdit}
            sx={{ color: "primary.main" }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      )}

      <Tooltip title="Excluir">
        <IconButton
          size="small"
          onClick={onDelete}
          sx={{ color: "error.main" }}
        >
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default TextActionBar; 