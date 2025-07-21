import React, { useState } from 'react';

import {
	MuiButton,
	MuiContainer,
	MuiImage,
	MuiPaper,
	MuiRatting,
	PriceDiscountProduct,
	PriceProduct,
	ProductPrice,
	TitleProduct,
} from './style';
import 'react-multi-carousel/lib/styles.css';
import { toMoney } from '@/utils/mask';
import { useCheckoutContext } from '@/contexts/CheckoutContext';
import { Box, Button, Dialog, DialogContent, DialogTitle, Grid, IconButton, Rating, Typography, useMediaQuery, useTheme } from '@mui/material';
import { AddShoppingCart, Close, FavoriteBorderOutlined, HdrPlus, RemoveRedEye } from '@mui/icons-material';
import { Product } from '@/models/ProductInterface';


type ProductCardProps = {
	product: Product;
	buttonText?: string;
};

const ProductCard = ({ buttonText, product }: ProductCardProps) => {
	const { addCheckoutItem } = useCheckoutContext();

	const theme = useTheme();
	const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // telas pequenas: abaixo de 600px

	const { id, title, images, price, discount, description } = product;
	const handleAddToCart = () => {
		addCheckoutItem({ id, title, src: images.find(image => image.isMain)?.url || '', price: discount || price, quantity: 1 });
		handleCloseModal();
	};

	// Modal Details
	const [modal, setModal] = useState<boolean>(false);
	const openModal = () => setModal(true);
	const handleCloseModal = () => setModal(false);

	return (
		<>
			<Dialog fullWidth open={modal} onClose={handleCloseModal}>
				<DialogTitle display="flex" justifyContent="end">
					<IconButton onClick={handleCloseModal}>
						<Close />
					</IconButton>
				</DialogTitle>
				<DialogContent>
					<Grid container spacing={1}>
						<Grid item xs={12}>
							<Box minHeight={150}>
								<MuiContainer>
									<Box height={300} position="relative">
										<MuiImage src={images.find(image => image.isMain)?.url || ''} alt="Imagem banner" layout="fill" objectFit="contain" />
									</Box>
								</MuiContainer>
							</Box>
						</Grid>
						<Grid item xs={12}>
							<Box>
								<Typography variant="h6" fontWeight={700}>
									{title}
								</Typography>
								<Typography color="primary" variant="subtitle2" fontWeight={700}>
									{toMoney(discount || price)}
								</Typography>
								{/* <Rating value={rating} readOnly /> */}
								<Typography variant="subtitle1">{description}</Typography>
							</Box>
						</Grid>
						<Grid item xs={12}>
							<Button onClick={handleAddToCart} variant="contained" fullWidth disableElevation>
								Adicionar ao carrinho
							</Button>
						</Grid>
					</Grid>
				</DialogContent>
			</Dialog>
			<MuiPaper elevation={0}>
				{/* <Box position="absolute" right={2} display="flex" flexDirection="column">
					<IconButton sx={{ zIndex: 5 }} onClick={openModal}>
						<RemoveRedEye fontSize="small" />
					</IconButton>
					<IconButton disabled sx={{ zIndex: 5 }} onClick={openModal}>
						<FavoriteBorderOutlined fontSize="small" />
					</IconButton>
				</Box> */}
				<MuiContainer>
					<MuiImage src={images.length ? images[0].url : ''} alt="Imagem banner" layout="fill" objectFit="contain" />
				</MuiContainer>

				<TitleProduct variant="subtitle2" gutterBottom>
					{title}
				</TitleProduct>
				<ProductPrice>
					{discount && <PriceDiscountProduct>{toMoney(price)}</PriceDiscountProduct>}
					<PriceProduct fontWeight="bold" color="primary">
						{toMoney(discount || price)}
					</PriceProduct>
				</ProductPrice>
				{/* <MuiRatting value={rating} precision={0.5} /> */}
				<MuiButton variant="outlined" disableElevation onClick={handleAddToCart}>
					{isMobile ? (
						<>
							<AddShoppingCart fontSize="small"/>
							Adicionar
						</>
					) : 'Adicionar no Carrinho'}
				</MuiButton>
			</MuiPaper>
		</>
	);
};

export default ProductCard;
