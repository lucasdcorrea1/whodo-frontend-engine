import React from 'react';
import { Typography, Box } from '@mui/material';

interface CanvasTextProps {
  content: string;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2';
  align?: 'left' | 'center' | 'right' | 'justify';
  color?: string;
  style?: React.CSSProperties;
}

const CanvasText: React.FC<CanvasTextProps> = ({
  content = 'Texto de exemplo',
  variant = 'body1',
  align = 'left',
  color,
  style = {}
}) => {
  return (
    <Box sx={{ 
      minWidth: '100px',
      padding: '8px',
      cursor: 'move',
      '&:hover': {
        outline: '1px dashed rgba(0,0,0,0.2)'
      }
    }}>
      <Typography
        variant={variant}
        align={align}
        sx={{
          color,
          userSelect: 'none',
          ...style
        }}
      >
        {content}
      </Typography>
    </Box>
  );
};

export default CanvasText; 