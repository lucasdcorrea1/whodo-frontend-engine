import { Button, List, ListItem, Menu, MenuItem, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import Link from 'next/link';

export const MuiList = styled(List)`
	& {
		width: auto;
		display: flex;
		padding: 0;
		margin: 0;
	}
`;

export const MuiListItem = styled(ListItem)`
	padding: 0;
	margin: 0;
`;

export const MuiButton = styled(Button)`
	text-transform: none;
	gap: 6px;
	background-color: black;
	color: white;
	/* filter: invert(1) grayscale(1) brightness(1.3) contrast(10000); */
	padding: 8px 16px;
	font-size: 14px;
	border-radius: 0;
	min-width: 0;
	justify-content: flex-start;

	/* &:hover {
		background-color: #f5f5f5;
	} */
`;

export const MuiMenu = styled(Menu)`
	& .MuiPaper-root {
		background-color: black;
		color: white;
		border-radius: 0;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0);
	}
`;

export const MuiMenuItem = styled(MenuItem)`
	height: 36px;
	font-size: 14px;
	color: white;

	&:hover {
		background-color: #f5f5f5;
		color: black;
	}
`;

export const MuiPaper = styled(Paper)`
	padding: 8px 0;
	border-radius: 4px;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0);
`;

export const NextLink = styled(Link)`
	display: flex;
	align-items: center;
	padding: 8px 16px;
	text-decoration: none;
	font-size: 14px;
	color: white;

	&:hover {
		background-color: #f5f5f5;
		color: black;
	}
`;
