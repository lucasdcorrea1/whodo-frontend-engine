import { styled } from '@mui/material/styles';
import { keyframes, css } from '@emotion/react';
import { Box } from '@mui/material';
import Image from 'next/image';

const createMarqueeAnimation = () => keyframes`
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
`;

export const Title = styled('h1')`
  font-size: 48px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0;
`;

export const Subtitle = styled('h2')`
  font-size: 24px;
  font-weight: 400;
  color: #fff;
  margin: 0;
`;

export const Button = styled('a')`
  font-size: 16px;
  font-weight: 500;
  margin-top: 10px;
  color: #fff;
  background-color: #fff;
  color: #000;
  text-decoration: none;
  padding: 5px 20px;
  border-radius: 40px;
  /* text-shadow: 0 2px 8px #000a; */
`;

export const ContainerBanner = styled(Box)<{ fullWidth?: boolean }>`
  padding: 40px 0;
  width: 100%;
  max-width: ${({ fullWidth }) => fullWidth ? '100%' : '1200px'};
  margin: 0 auto;
  background: black;
`;

export const ContainerBannerPrimary = styled(Box)<{ height?: string }>`
  height: ${({ height }) => height || '600px'};
  position: relative;
  width: 100%;

`;

export const MuiImage = styled(Image)<{ borderRadius?: string }>`
  object-fit: cover;
  width: 100%;
  height: 100%;
  border-radius: ${({ borderRadius }) => borderRadius || '40px'};

`;

interface ScrollingContentProps {
  bannerCount: number;
  factor: number;
  duration: number;
}

export const ScrollingContent = styled('div')<ScrollingContentProps>`
  display: inline-block;
  white-space: nowrap;
  ${({ duration }) => css`
    animation: ${createMarqueeAnimation()} ${duration}s linear infinite;
  `}
`;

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