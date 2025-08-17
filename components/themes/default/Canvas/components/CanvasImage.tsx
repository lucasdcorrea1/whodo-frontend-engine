import React from 'react';
import { Box } from '@mui/material';
import Image from 'next/image';

interface CanvasImageProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

const CanvasImage: React.FC<CanvasImageProps> = ({
  src = '/placeholder.jpg',
  alt = 'Imagem',
  width = 200,
  height = 150,
  style = {}
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width,
        height,
        cursor: 'move',
        overflow: 'hidden',
        borderRadius: 1,
        '&:hover': {
          outline: '1px dashed rgba(0,0,0,0.2)'
        },
        ...style
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        style={{ objectFit: 'cover' }}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </Box>
  );
};

export default CanvasImage; 