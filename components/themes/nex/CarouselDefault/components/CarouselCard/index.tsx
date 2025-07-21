import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { DescriptionCarousel, MuiContainer, MuiImage, MuiPaper, TitleCarousel, RoundedButton } from './style';

type CarouselCardProps = {
  title?: string;
  description?: string;
  imgUrl: string;
  imgBackground?: boolean;
  backgroundPositionX?: 'start' | 'center' | 'end';
  backgroundPositionY?: 'top' | 'center' | 'bottom';
  textColor?: 'black' | 'white';
  buttonLink?: string;
  buttonText?: string;
};

const CarouselCard: React.FC<CarouselCardProps> = ({
  title,
  description,
  imgUrl,
  imgBackground,
  backgroundPositionX,
  backgroundPositionY,
  textColor,
  buttonLink,
  buttonText,
}) => {
  const theme = useTheme();
  console.log(imgUrl);
  return (
    <MuiPaper
      sx={{
        backgroundImage: imgBackground ? `url(${imgUrl})` : undefined,
        backgroundSize: imgBackground ? 'cover' : undefined,
        backgroundRepeat: imgBackground ? 'no-repeat' : undefined,
        backgroundPositionX: imgBackground ? (backgroundPositionX ? backgroundPositionX : 'center') : undefined,
        backgroundPositionY: imgBackground ? (backgroundPositionY ? backgroundPositionY : 'center') : undefined,
        color: theme.palette.common.white,
        p: 4,
      }}
    >
      <MuiContainer>
        {title && (
          <TitleCarousel variant="h4" gutterBottom color={textColor ? textColor : 'white'}>
            {title}
          </TitleCarousel>
        )}
        {description && (
          <DescriptionCarousel variant="subtitle1" gutterBottom theme={theme} color={textColor ? textColor : 'white'}>
            {description}
          </DescriptionCarousel>
        )}
        {buttonLink && buttonText && (
          <Box sx={{ display: 'flex', justifyContent: 'start', alignItems: 'start', width: '100%' }}>
            <RoundedButton variant="contained" color="primary" href={buttonLink}>
              {buttonText}
            </RoundedButton>
          </Box>
        )}
        {!imgBackground && (
          <MuiContainer>
            <MuiImage src={imgUrl} alt="Imagem banner" layout="fill" objectFit="contain" />
          </MuiContainer>
        )}
      </MuiContainer>
    </MuiPaper>
  );
};

export default CarouselCard; 