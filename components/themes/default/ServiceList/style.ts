import { Box, Container, Grid, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';

export const MuiPaper = styled(Paper)`
	/* margin: 16px; */
	background-color: transparent;
	padding: 16px 0;
`;

export const MuiContainer = styled(Container)`
	&& {
		padding: 16px;
	}
`;

export const MuiBox = styled(Box)`
	display: flex;
	align-items: center;
	margin: 0 16px;
`;

export const BoxService = styled(Box)`
	margin: 16px;
`;

export const MuiGrid = styled(Grid)``;

export const ServiceTitle = styled('p')`
	color: ${({ theme }) => (theme.palette.mode === 'dark' ? 'white' : '#2b3445')};

	font-weight: 100;
	margin: 0;
	font-size: 18px;
	padding: 0;
	font-weight: bold;
	display: flex;
	align-items: center;
`;

export const ServiceDescription = styled('p')`
	font-weight: 100;
	font-size: 14px;
	color: ${({ theme }) => (theme.palette.mode === 'dark' ? '#cbcbcb' : '#7d879c')};
	margin: 0;
	padding: 0;
	display: flex;
	align-items: center;
`;
