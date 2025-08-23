import { Switch, Accordion, AccordionDetails, AccordionSummary, Container, Drawer, IconButton, Paper, Typography } from '@mui/material';
import css from 'styled-jsx/css';

import { styled } from '@mui/material/styles';

export const MuiPaper = styled(Paper)`
	&& {
		padding: 12px;
		border-width: 1.5px;
	}
`;
export const MuiDrawer = styled(Drawer)``;

export const MuiAccordion = styled(Accordion)`
	&:before {
		display: none;
	}
`;

export const MuiAccordionSummary = styled(AccordionSummary)`
	& .MuiAccordionSummary-content {
		margin: 0;
	}

	&.Mui-expanded {
		& .MuiTypography-root {
			font-weight: bold;
			color: ${({ theme }: any) => theme.palette.primary.main};
		}
	}

	& .MuiAccordionSummary-expandIconWrapper.Mui-expanded {
		transform: rotate(90deg);
	}

	&& {
		min-height: 38px;
	}
`;

export const MuiAccordionDetails = styled(AccordionDetails)``;
export const MuiIconButton = styled(IconButton)``;

export const MuiContainer = styled(Container)`
	&& {
		margin-top: 16px;
		display: flex;
		justify-content: end;
	}
`;

export const MuiTypographyFinalItem = styled('p')`
	font-weight: 100;
	cursor: pointer;
	padding: 0 16px;
	margin: 4px 0 0 0;
	color: ${({ theme }) => theme.palette.primary.main};
	height: 38px;
	align-items: center;
	display: flex;
`;

// FOOTER

export const MuiContainerFooter = styled(Container)`
	&& {
		margin-top: auto;
		display: flex;
		flex-direction: column;
		justify-content: center;
	}
`;

export const MuiContainerDarkMode = styled(Container)`
	&& {
		margin-top: auto;
		display: flex;
		width: 100%;
		justify-content: end;
		align-items: center;
		flex-direction: column;
	}

	&& {
		padding: 0;
	}
`;

export const MuiTypographyFooter = styled(Typography)`
	/* color: ${({ theme }) => theme?.palette?.primary?.main || 'black'}; */
	font-weight: 100;
	font-size: 12px;
	line-height: 13px;
	cursor: pointer;
	padding: 16px;
	/* margin: 8px 0; */
	/* color: rgba(0, 0, 0, 0.8); */
	/* height: 38px; */
	align-items: center;
	display: flex;
	text-align: center;
	justify-content: center;
`;

const backgroundSwitch = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' height='20' width='20' viewBox='0 0 20 20'><path fill='${encodeURIComponent(
	'#fff'
)}' d='M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z'/></svg>");`;

const backgroundSwitch2 = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' height='20' width='20' viewBox='0 0 20 20'><path fill='${encodeURIComponent(
	'#fff'
)}' d='M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z'/></svg>");
`;

export const MaterialUISwitch = styled(Switch)`
	height: 34px;
	padding: 7px;
	& .MuiSwitch-switchBase {
		margin: 1px;
		padding: 0;
		transform: translateX(6px);

		& .Mui-checked {
			color: #fff;
			transform: translateX(22px);

			& .MuiSwitch-thumb:before {
				background-image: ${backgroundSwitch};

				& + .MuiSwitch-track {
					opacity: 1;
					background-color: ${({ theme }) => theme.palette.primary.main};
				}
			}
		}
	}
	& .MuiSwitch-thumb {
		background-color: ${({ theme }) => theme.palette.primary.main};

		width: 32px;
		height: 32px;

		&::before {
			content: '';
			position: absolute;
			width: 100%;
			height: 100%;
			left: 0;
			top: 0;
			background-repeat: no-repeat;
			background-position: center;
			background-image: ${backgroundSwitch2};
		}
	}

	& .MuiSwitch-track {
		opacity: 1;
		background-color: ${({ theme }) => theme.palette.primary.main};
		border-radius: 20px;
	}
`;

// export const MaterialUISwitch = styled(Switch)(({ theme }) => ({
// 	height: 34,
// 	padding: 7,
// 	'& .MuiSwitch-switchBase': {
// 		margin: 1,
// 		padding: 0,
// 		transform: 'translateX(6px)',
// 		'&.Mui-checked': {
// 			color: '#fff',
// 			transform: 'translateX(22px)',
// 			'& .MuiSwitch-thumb:before': {
// 				backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
// 					'#fff'
// 				)}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
// 			},
// 			'& + .MuiSwitch-track': {
// 				opacity: 1,
// 				backgroundColor: theme.palette.mode === 'dark' ? '#8796A5' : '#aab4be',
// 			},
// 		},
// 	},
// 	'& .MuiSwitch-thumb': {
// 		backgroundColor: theme.palette.mode === 'dark' ? '#003892' : '#001e3c',
// 		width: 32,
// 		height: 32,
// 		'&::before': {
// 			content: "''",
// 			position: 'absolute',
// 			width: '100%',
// 			height: '100%',
// 			left: 0,
// 			top: 0,
// 			backgroundRepeat: 'no-repeat',
// 			backgroundPosition: 'center',
// 			backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
// 				'#fff'
// 			)}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
// 		},
// 	},
// 	'& .MuiSwitch-track': {
// 		opacity: 1,
// 		backgroundColor: theme.palette.mode === 'dark' ? '#8796A5' : '#aab4be',
// 		borderRadius: 20 / 2,
// 	},
// }));
