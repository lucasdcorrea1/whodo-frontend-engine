import { Box, Button, Paper, Rating, Typography } from '@mui/material';
import Image from 'next/image';
import { styled } from '@mui/material/styles';

export const MuiPaper = styled(Paper)`
	display: flex;
	flex-direction: column;
	border: 1px solid ${({ theme }) => theme.palette.divider};
	justify-content: space-between;
	align-items: center;
	padding: 16px;
	height: 450px;
	position: relative;
`;

export const TitleProduct = styled(Typography)`
	text-align: center;
	font-weight: 400;
	line-height: 1.25;
	margin-bottom: 8px;
	overflow: hidden;
	text-decoration: none;
	text-overflow: ellipsis;
	width: 100%;
	-webkit-line-clamp: 2;
	-webkit-box-orient: vertical;
	word-wrap: break-word;
	display: -webkit-box;
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: normal;
`;

export const PriceProduct = styled(Typography)`
	text-align: center;
	font-weight: 700;
`;

export const PriceDiscountProduct = styled(Typography)`
	text-align: center;
	margin: 0;
	text-decoration: line-through;
	&& {
		font-size: 12px;
	}
`;

export const MuiRatting = styled(Rating)``;

export const MuiButton = styled(Button)`
	&& {
		text-transform: none;
		color: ${({ theme }) => theme.palette.background.paper};
		/* filter: invert(1) grayscale(1) brightness(1.3) contrast(10000); */
		border-color: ${({ theme }) => (theme.palette.secondary.main)};
		margin-top: 4px;
		border-radius: 24px;
	}

	${({ theme }) => theme.breakpoints.up('md')} {
		font-size: 12px;
	}
`;

export const MuiContainer = styled(Box)`
	flex-grow: 1;
	width: 100%;
	position: relative;
`;

export const MuiImage = styled(Image)``;

export const ProductPrice = styled(Box)`
	/* display: flex; */
	align-items: center;
	gap: 8px;
`;
