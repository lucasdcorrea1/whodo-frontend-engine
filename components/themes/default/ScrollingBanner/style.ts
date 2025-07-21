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
	background-color: ${({ theme }) => theme.palette.primary.main};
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
	font-size: 12px;
	/* color: ${({ theme }) => theme.palette.primary.main}; */
	/* filter: invert(1) grayscale(1) brightness(1.3) contrast(10000); */
	mix-blend-mode: luminosity;
	opacity: 1;
	text-align: center;
	box-sizing: border-box;
`;
