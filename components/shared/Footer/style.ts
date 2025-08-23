import { styled } from '@mui/material/styles';

import { keyframes } from '@emotion/react';
import { Box, Button, Chip, Container, Grid, IconButton, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';

export const MuiContainerBackground = styled('div')`
	background-color: #2b3445;
`;
export const MuiContainer = styled(Container)`
	background-color: #2b3445;
	padding: 80px 0 60px 0;
	color: white;
`;

export const MuiGrid = styled(Grid)`
	padding-left: 18px;
`;

export const MuiGridContainer = styled(Grid)``;

export const NextImage = styled(Image)``;

export const NextLink = styled(Link)`
	text-decoration: none;
	color: #aeb4be;
	margin-bottom: 4px;
	font-size: 14px;
`;

export const MuiTypographyTitle = styled(Typography)`
	margin-top: 12px;
`;

export const MuiTypography = styled(Typography)`
	color: #aeb4be;
	white-space: normal;
	line-break: anywhere;
`;

export const MuiBox = styled(Box)`
	margin-top: 16px;
`;

export const MuiIconButton = styled(IconButton)`
	background-color: rgba(0, 0, 0, 0.2);
	svg {
		fill: white;
	}
`;

export const MuiContainerDevelopment = styled(Container)`
	display: flex;
	background-color: transparent;
	align-items: center;
	justify-content: center;
`;

export const MuiButtonDevelopment = styled(Button)`
	color: white;
	font-weight: 400;
	font-size: 12px;
	white-space: nowrap;
	text-transform: none;
	border-radius: 0;
`;
