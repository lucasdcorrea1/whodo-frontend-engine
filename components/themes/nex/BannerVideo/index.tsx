import React from 'react';
import { ContainerBanner, ContainerBannerVideo, ContainerBannerText, ContainerTitle, ContainerSubtitle } from './style';

interface BannerVideoProps {
  video: {
    url: string;
    height?: string;
    opacity?: number;
  };
  height?: string;
  opacity?: number;
  contents?: {
    title?: string;
    subtitle?: string;
    text?: string;
    url?: string;
  }[];
}

const BannerVideo: React.FC<BannerVideoProps> = ({ video, contents }) => {
  if (!video?.url) return null;

  return (
    <ContainerBanner>
      {video.url && (
        <ContainerBannerVideo height={video.height} opacity={video.opacity}>
          <video src={video.url} autoPlay muted loop />
        </ContainerBannerVideo>
      )}
      {contents && contents.map((content, index) => (
        <ContainerBannerText key={index}>
          <ContainerTitle>{content.title}</ContainerTitle>
          <ContainerSubtitle>{content.subtitle}</ContainerSubtitle>
        </ContainerBannerText>
      ))}
    </ContainerBanner>
  );
};

export default BannerVideo; 