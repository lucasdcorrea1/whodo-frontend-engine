import styled from '@emotion/styled';

export const ContainerBanner = styled.div`
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
  padding: 10px 0 20px 0;
  position: relative;
`;

export const ContainerBannerVideo = styled.div<{ height?: string; opacity?: number }>`
  width: 100%;
  height: ${({ height }) => height || '500px'};
  overflow: hidden;
  border-radius: 8px;
  position: relative;
  background-color: #000;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, ${({ opacity }) => opacity || 0});
    z-index: 1;
  }

  video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: relative;
    z-index: 0;
  }
`; 

export const ContainerBannerText = styled.div`
  position: absolute;
  top: 50%;
  left: 20%;
  transform: translate(-20%, -50%);
  z-index: 2;
`;

export const ContainerTitle = styled.h1`
  font-size: 48px;
  font-weight: bold;
  line-height: 1.2;
  margin-bottom: -25px; /* TODO: Ajuste para o espaço do texto */
`;

export const ContainerSubtitle = styled.h2`
  font-size: 24px;
  font-weight: normal;
  color: #666;
  padding: 0px 0px 0px 0px;
`;
