import React from 'react';
import { ContainerBanner, ContainerBannerPrimary, MuiImage, Title, Subtitle, Button  } from './style';
import { Box } from '@mui/material';

interface BannerPrimaryProps {
  url: string;
  fullWidth?: boolean;
  title?: string;
  subtitle?: string;
  button?: {
    text: string;
    url: string;
  };
  height?: string;
  borderRadius?: string;
}

const BannerPrimary: React.FC<BannerPrimaryProps> = ({ url, fullWidth, title, subtitle, button, height, borderRadius }) => {
  if (!url) return null;

  return (
    <ContainerBanner fullWidth={fullWidth}>
      <ContainerBannerPrimary height={height}>
        {url && <MuiImage src={url} alt="Imagem banner" layout="fill" objectFit="cover" borderRadius={borderRadius} />}
        <Box sx={{ position: 'absolute', top: 0, left: '15%', width: '80%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'start', zIndex: 1 }}>
          <Title>{title}</Title>
          <Subtitle>{subtitle}</Subtitle>
          <Button href={button?.url} target="_blank" rel="noopener noreferrer">
            {button?.text}
          </Button>
        </Box>
      </ContainerBannerPrimary>
    </ContainerBanner>
  );
};

export default BannerPrimary; 