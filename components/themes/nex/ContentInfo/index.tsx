import React from 'react';
import {
  ContainerBanner,
  ContainerInfo,
  ContainerTitle,
  ContainerSubtitle,
  MuiImage,
  ContainerText,
  ContainerTitleSubtitle,
  ContainerPadding
} from './style';

import { Button } from '@mui/material';

interface ContentInfoProps {
  contents: Array<{
    title?: string;
    subtitle?: string;
    text?: string;
    url?: string;
    height?: string;
    button?: {
      text: string;
      url: string;
    };
  }>;
  borderRadius?: string;
}

const ContentInfo: React.FC<ContentInfoProps> = ({ contents, borderRadius }) => {
  if (!contents) return null;

  return (
    <ContainerBanner>
      {contents.map((content, index) => (
        <ContainerInfo key={index}>
          <ContainerPadding>
            {content.title && content.subtitle && (
              <ContainerTitleSubtitle>
                <ContainerTitle>{content.title}</ContainerTitle>
                <ContainerSubtitle>{content.subtitle}</ContainerSubtitle>
              </ContainerTitleSubtitle>
            )}
            {content.text && (
              <ContainerTitleSubtitle>
                <ContainerText>{content.text}</ContainerText>
              </ContainerTitleSubtitle>
            )}
            {content.url && (
              <div style={{ width: '100%', height: content.height || '400px' }}>
                <MuiImage 
                  key={index}
                  src={content.url} 
                  borderRadius={borderRadius}
                  alt="Imagem banner" 
                  layout="fill" 
                  objectFit="cover" 
                />
              </div>
            )}
            {content.button && content.button.text && (
              <Button style={{ marginTop: '20px' }} variant="contained" color="primary" href={content.button.url}>{content.button.text}</Button>
            )}
          </ContainerPadding>
        </ContainerInfo>
      ))}

    </ContainerBanner>
  );
};

export default ContentInfo; 