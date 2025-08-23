import React, { useState } from 'react';

import {
	MaterialUISwitch,
	MuiAccordion,
	MuiAccordionSummary,
	MuiContainer,
	MuiContainerDarkMode,
	MuiContainerFooter,
	MuiDrawer,
	MuiIconButton,
	MuiPaper,
	MuiTypographyFooter,
} from './style';
import MuiAccordionDetails from '@mui/material/AccordionDetails';

import Link from 'next/link';
import List from '@mui/material/List';
import MuiMenu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';

import { Typography, useTheme } from '@mui/material';
import { useRouter } from 'next/router';
import { Close } from '@mui/icons-material';
import { useStoreTheme } from '@/themes/default/Provider/ThemeProvider';
import { Item, Menu, SubItem } from '@/models/HeaderInterface';

type DrawerDefaultProps = {
	open: boolean;
	menu: Menu;
	onClose?: () => void;
};
const DrawerMenuItem = ({ item, level = 0, onClose }: any) => {
	const router = useRouter();

	const [expanded, setExpanded] = useState<string | false>(false);

	const handleChange = (item: Item) => (event: React.SyntheticEvent, isExpanded: boolean) => {
		if (item.subitem?.length) setExpanded(isExpanded ? item.name : false);
	};

	const handleItemClick = (route: string) => {
		if (!item.subitem || item.subitem.length === 0) {
			if (onClose) onClose();
			router.push(route, undefined, { shallow: true });
		}
	};

	const isFinalItem = !item.subitem || item.subitem.length === 0;

	return (
		<MuiAccordion expanded={expanded === item.name} onChange={handleChange(item)} disableGutters elevation={0}>
			<MuiAccordionSummary
				expandIcon={!isFinalItem ? <ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem' }} /> : null}
				onClick={() => isFinalItem && handleItemClick(item.route)}
				aria-controls="panel1d-content"
				id="panel1d-header"
			>
				<Typography>{item.name}</Typography>
			</MuiAccordionSummary>
			{!isFinalItem && (
				<MuiAccordionDetails sx={{ padding: '0 0 0 12px' }}>
					{item.subitem.map((subItem: any) => (
						<DrawerMenuItem item={subItem} key={subItem.id} level={level + 1} />
					))}
				</MuiAccordionDetails>
			)}
		</MuiAccordion>
	);
};

const DrawerDefault = ({ menu, open, onClose }: DrawerDefaultProps) => {
	const theme = useTheme();
	const { toggleTheme } = useStoreTheme();
	const router = useRouter();

	const [anchorEl, setAnchorEl] = useState(null);
	const [currentSubmenu, setCurrentSubmenu] = useState<SubItem[]>([
		{
			id: 1,
			name: 'Categorias',
			route: '/',
			subitem: null,
		},
	]);

	const [toggle, setToggle] = useState<boolean>(false);
	const handleClose = () => {
		setAnchorEl(null);
		setCurrentSubmenu([]);
	};

	const handleChangeToggle = () => {
		setToggle(!toggle);
		toggleTheme(toggle ? 'light' : 'dark');
	};
	const handleCreatedBy = () => {
		router.push('https://codecrafterrs.com.br?utm_source=codecrafterrs&utm_medium=footer&utm_campaign=codecrafterrs');
	};
	return (
		<MuiDrawer open={open} onClose={onClose} anchor="left"	>
			<MuiContainer fixed>
				<MuiIconButton onClick={onClose}>
					<Close />
				</MuiIconButton>
			</MuiContainer>
			<List component="nav" sx={{ margin: 0, width: '240px', display: 'flex', flexDirection: 'column' }}>
				{menu.item.map(menuItem => (
					<DrawerMenuItem item={menuItem} key={menuItem.id} onClose={handleClose} />
				))}
			</List>
			<MuiMenu
				id="simple-menu"
				anchorEl={anchorEl}
				keepMounted
				open={Boolean(anchorEl)}
				onClose={handleClose}
				PaperProps={{
					style: {
						maxHeight: 48 * 4.5,
						width: '20ch',
					},
				}}
			>
				{currentSubmenu &&
					currentSubmenu.map((subItem: SubItem) => (
						<MenuItem key={subItem.id} onClick={handleClose}>
							<Link onClick={handleClose} href={subItem.route ?? '/'} passHref>
								<p>{subItem.name}</p>
							</Link>
						</MenuItem>
					))}
			</MuiMenu>
			<MuiContainerFooter fixed>
				{/* <MuiContainerDarkMode fixed>
					<MuiPaper variant="outlined">
						Modo noturno
						<MaterialUISwitch checked={toggle} theme={theme} onChange={handleChangeToggle} />
					</MuiPaper>
				</MuiContainerDarkMode> */}
				<MuiTypographyFooter variant="inherit" onClick={handleCreatedBy}>
					Desenvolvido com ❤ <br /> por Codecrafterrs
				</MuiTypographyFooter>
			</MuiContainerFooter>
		</MuiDrawer>
	);
};

export default DrawerDefault;
