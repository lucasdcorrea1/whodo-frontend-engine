import React from 'react';
import { Typography, Box } from '@mui/material';

interface TextProps {
  content: string;
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'subtitle1' | 'subtitle2' | 'body1' | 'body2';
  align?: 'left' | 'center' | 'right' | 'justify';
  color?: string;
  style?: React.CSSProperties;
}

const Text: React.FC<TextProps> = ({
  content = 'Texto de exemplo',
  variant = 'body1',
  align = 'left',
  color,
  style = {}
}) => {
  return (
    <Box sx={{ width: '100%', p: 1 }}>
      <Typography
        variant={variant}
        align={align}
        sx={{
          color,
          ...style
        }}
      >
        {content}
      </Typography>
    </Box>
  );
};

export default Text; 