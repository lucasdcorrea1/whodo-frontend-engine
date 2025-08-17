import React from 'react';
import { Box } from '@mui/material';
import Image from 'next/image';

interface ImageBlockProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  fit?: 'contain' | 'cover';
  align?: 'left' | 'center' | 'right';
  style?: React.CSSProperties;
}

const ImageBlock: React.FC<ImageBlockProps> = ({
  src = '/placeholder.jpg',
  alt = 'Imagem',
  width = 400,
  height = 300,
  fit = 'cover',
  align = 'center',
  style = {}
}) => {
  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: align === 'left' ? 'flex-start' : align === 'right' ? 'flex-end' : 'center',
        p: 1,
        ...style
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width,
          height,
          overflow: 'hidden',
          borderRadius: 1,
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          style={{ objectFit: fit }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Box>
    </Box>
  );
};

export default ImageBlock; 