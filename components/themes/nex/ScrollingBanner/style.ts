import { styled } from '@mui/material/styles';
import { keyframes, css } from '@emotion/react';
import { Box } from '@mui/material';

const createMarqueeAnimation = () => keyframes`
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
`;

export const ScrollingBanner = styled(Box)`
  position: relative;
  overflow: hidden;
  background: linear-gradient(90deg, #0f2027 0%, #2c5364 100%);
  padding: 8px 0;
  height: 40px;
  display: flex;
  align-items: center;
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