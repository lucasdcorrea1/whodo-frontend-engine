import styled from '@emotion/styled';
import Image from 'next/image';

export const ContainerBanner = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  @media (min-width: 768px) {
    flex-direction: row;
  }
`;

export const ContainerInfo = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 40px;
  width: 80vw;
  height: 100%;
  position: relative;

  @media (min-width: 768px) {
    flex-direction: row;
  }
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

export const ContainerTitleSubtitle = styled.div`
  display: flex;
  flex-direction: column;
  /* align-items: center; */
  /* justify-content: center; */
`;

export const ContainerPadding = styled.div`
  width: 70%;
`;

export const ContainerText = styled.p`
  padding: 0px 0px 0px 0px;
  margin: 0;
  font-size: 14px;
  font-weight: normal;
  color: #666;
`;

export const MuiImage = styled(Image)<{ borderRadius?: string }>`
  border-radius: ${({ borderRadius }) => borderRadius || '40px'};
  width: 100%;
  height: 400px;
`;

interface ScrollingContentProps {
  bannerCount: number;
  factor: number;
  duration: number;
}



export const ScrollingItem = styled('div')`
  display: inline-block;
  margin-right: 40px;
  font-size: 14px;
  color: #fff;
  font-weight: bold;
  text-shadow: 0 2px 8px #000a;
  opacity: 1;
  text-align: center;
  box-sizing: border-box;
`; 