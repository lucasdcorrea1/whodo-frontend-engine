import { Box, Button, Typography } from '@mui/material';
import MuiContainer from '../../../shared/MuiContainer';
import { styled } from '@mui/material/styles';
import Image from 'next/image';

export const MuiTypography = styled(Typography)`
	padding: 12px 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
	color: ${({ theme }) => theme.palette.background.default};
	/* filter: invert(1) grayscale(1) brightness(1.3) contrast(10000); */
`;

export const MuiButton = styled(Button)`
	&& {
		color: ${({ theme }) => theme.palette.background.default};
		/* filter: invert(1) grayscale(1) brightness(1.3) contrast(10000); */
		/* mix-blend-mode: difference; */
		text-transform: none;
		font-weight: 300;
		padding: 12px;
	}
`;
export const MuiContainerBody = styled(MuiContainer)`
	&& {
		padding: 0;
	}
`;

export const MuiContainerPadding = styled(MuiContainer)`
	&& {
		padding: 18px 16px 0 16px;
	}
`;

export const MuiImage = styled(Image)``;
