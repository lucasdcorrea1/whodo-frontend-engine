import React, { useState } from 'react';
import { signOut, useSession } from 'next-auth/react';

import { Menu, PersonOutline, SearchOutlined, ShoppingBagOutlined } from '@mui/icons-material';
import { Box, Typography, useMediaQuery } from '@mui/material';

import { useTheme } from '@mui/material/styles';

import DrawerDefault from './components/DrawerDefault';
import MenuDefault from './components/MenuDefault';
import DrawerCart from './components/DrawerCart';
import ModalLogin from './components/ModalLogin';
import DrawerSearch from './components/DrawerSearch';

import {
	MuiBadge,
	NextImage,
	MuiAvatar,
	MuiMenuItem,
	MuiMenu,
	MuiButton,
	MuiContainer,
	MuiGrid,
	MuiGridContainer,
	MuiButtonSearch,
	BoxTitle,
} from './style';
import { useHeaderContext } from '@/contexts/HeaderContext';
import { useRouter } from 'next/router';

import { useCheckoutContext } from '@/contexts/CheckoutContext';

const Header = () => {
	// const { checkoutItems } = useCheckoutContext();
	const { headers, loginModal, handleSetLoginModal } = useHeaderContext();
	// const { data: session, status } = useSession();
	const router = useRouter();

	const { menu } = headers;

	const theme = useTheme();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));

	// Menu Pesquisa
	const [drawerSearch, setDrawerSearch] = useState<boolean>(false);
	const openDrawerSearch = () => setDrawerSearch(true);
	const handleCloseDrawerSearch = () => setDrawerSearch(false);

	// Menu Hamburguer
	const [drawer, setDrawer] = useState<boolean>(false);
	const openDrawer = () => setDrawer(true);
	const handleCloseDrawer = () => setDrawer(false);

	// Menu Carrinho
	const [drawerCart, setDrawerCart] = useState<boolean>(false);
	const openDrawerCart = () => !drawerCart && setDrawerCart(true);
	const handleCloseDrawerCart = () => setDrawerCart(false);

	// Modal Login
	const [callbackUrl, setCallbackUrl] = useState<boolean>(false);
	const openLoginModal = (event: React.MouseEvent<HTMLButtonElement>) => {
		if (status === 'authenticated') {
			setAnchorEl(event.currentTarget);
		} else {
			setAnchorEl(null);
			handleSetLoginModal(() => {}, true);
		}
	};

	const handleCloseModalLogin = () => {
		setAnchorEl(null);
		handleSetLoginModal(() => {}, false);
	};
	const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
	const open = Boolean(anchorEl);

	const handleAccount = () => router.push('/account');
	const handleSearch = () => router.push('/search');

	const handleSignOut = () => {
		signOut();
	};

	return (
		<>
			{/* <DrawerCart open={drawerCart} onClose={handleCloseDrawerCart} /> */}
			{/* <ModalLogin open={loginModal} onClose={handleCloseModalLogin} /> */}
			{/* <DrawerSearch open={drawerSearch} onClose={handleCloseDrawerSearch} /> */}

			<MuiMenu
				id="basic-menu"
				anchorEl={anchorEl}
				open={open}
				onClose={handleCloseModalLogin}
				MenuListProps={{
					'aria-labelledby': 'basic-button',
				}}
			>
				<MuiMenuItem onClick={handleAccount}>Minha Conta</MuiMenuItem>
				<MuiMenuItem onClick={handleSignOut}>
					<Typography color="error">Sair</Typography>
				</MuiMenuItem>
			</MuiMenu>
			<MuiContainer fixed>
				{isLargeScreen ? (
					<MuiGridContainer container>
						<MuiGrid item xs={3}>
							<NextImage
								sx={{
									marginTop: '10px',
								}}
								alt="banner"
								height={60}
								style={{
									transform: 'rotate(90deg)',
								}}
								width={60}
								src="https://whodo-bucket-s3.s3.amazonaws.com/images/1743202208147726719_brillify.png"
								// src="/assets/images/banners/nex/logo.png"
							/>
							{/* <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'start', justifyContent: 'start' }}>
								<Typography variant="h6" fontWeight={600}>Nexdrones</Typography>
							</Box> */}
						</MuiGrid>
						<MuiGrid item xs={6} justifyContent="center">
							<MenuDefault menu={menu} />
						</MuiGrid>
						{/* <MuiGrid item xs={5} justifyContent="end">
							<MuiButtonSearch onClick={handleSearch} aria-label="search">
								<SearchOutlined fontSize="medium" />
								<Typography variant="body1">Buscar</Typography>
							</MuiButtonSearch>
							<MuiButton onClick={openLoginModal}>
								{status === 'authenticated' ? <MuiAvatar src={''} /> : <PersonOutline fontSize="medium" />}
							</MuiButton>
							<MuiButton onClick={openDrawerCart}>
								<MuiBadge badgeContent={checkoutItems.length} color="primary">
									<ShoppingBagOutlined fontSize="medium" />
								</MuiBadge>
							</MuiButton>
						</MuiGrid> */}
					</MuiGridContainer>
				) : (
					<MuiGridContainer container>
						<MuiGrid item xs={5}>
							<MuiButton onClick={openDrawer}>
								<Menu fontSize="medium" />
							</MuiButton>
							<DrawerDefault open={drawer} onClose={handleCloseDrawer} menu={menu} />
						</MuiGrid>
						<MuiGrid item xs={2} justifyContent="center">
							<NextImage
								alt="banner"
								height={60}
								width={60}
								style={{
									transform: 'rotate(90deg)',
								}}
								src="https://whodo-bucket-s3.s3.amazonaws.com/images/1743202208147726719_brillify.png"
							/>
							<Typography variant="h6" fontWeight={500}>Whodo</Typography>
						</MuiGrid>
						<MuiGrid item xs={5} justifyContent="end">
							{/* <MuiButton onClick={handleSearch}>
								<SearchOutlined fontSize="medium" />
							</MuiButton> */}
							{/* <MuiButton onClick={openLoginModal}>
								{status === 'authenticated' ? <MuiAvatar src={''} /> : <PersonOutline fontSize="medium" />}
							</MuiButton> */}
							{/* <MuiButton onClick={openDrawerCart}>
								<MuiBadge badgeContent={checkoutItems.length} color="primary">
									<ShoppingBagOutlined fontSize="medium" />
								</MuiBadge>
							</MuiButton> */}
						</MuiGrid>
					</MuiGridContainer>
				)}
			</MuiContainer>
		</>
	);
};

export default Header;
