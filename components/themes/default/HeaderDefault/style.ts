import { Avatar, Badge, Button, Container, Grid, IconButton, Menu, MenuItem, Box } from '@mui/material';
import { styled } from '@mui/material/styles';
import Image from 'next/image';

export const MuiContainer = styled(Container)`
	height: 80px;
	align-items: center;
	display: flex;
	background-color: black;
`;

export const MuiGrid = styled(Grid)`
	& {
		display: flex;
		height: 80px;
		align-items: center;
	}
`;

export const MuiGridContainer = styled(Grid)`
	& {
		display: flex;
		height: 80px;
		align-items: center;
	}
`;

export const MuiButton = styled(IconButton)`
	& {
		align-items: center;
		/* color: ${({ theme }) => theme.palette.background.default}; */
		/* filter: invert(1) grayscale(1) brightness(1.3) contrast(10000); */
		/* mix-blend-mode: luminosity; */
	}
`;

export const MuiButtonSearch = styled(Button)`
	& {
		/* color: ${({ theme }) => theme.palette.primary.contrastText}; */
		text-transform: none;
		align-items: center;
	}
`;

export const MuiBadge = styled(Badge)``;

export const MuiAvatar = styled(Avatar)`
	width: 30px;
	height: 30px;
`;
export const MuiMenuItem = styled(MenuItem)``;
export const MuiMenu = styled(Menu)``;
export const NextImage = styled(Image)``;
export const BoxTitle = styled(Box)`
	padding: 0 14px;
	& .MuiTypography-root {
		font-size: 14px;
		& span {
			font-weight: bold;
		}
	}
`;
