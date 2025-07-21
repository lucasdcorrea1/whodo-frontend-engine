import React, { useState } from 'react';
import { useCheckoutContext } from '@/contexts/CheckoutContext';
import { toMoney } from '@/utils/mask';
import { Dialog, DialogContent, DialogTitle, IconButton, Grid, Typography, Button, Box } from '@mui/material';
import { Close, RemoveRedEye } from '@mui/icons-material';

import { MuiPaper, TitleProduct, ProductPrice, PriceProduct, PriceDiscountProduct, MuiButton, MuiContainer, MuiImage } from './style';

// Tipo do produto
import { Product } from '@/models/ProductInterface';

type ProductCardProps = {
	product: Product;
	buttonText?: string;
};

const ProductCard = ({ product, buttonText }: ProductCardProps) => {
	const { addCheckoutItem } = useCheckoutContext();
	const { id, name, images, price, priceDiscount, description } = product;

	// Estado para o modal
	const [modal, setModal] = useState<boolean>(false);
	const openModal = () => setModal(true);
	const handleCloseModal = () => setModal(false);

	// Função para adicionar ao carrinho
	const handleAddToCart = () => {
		addCheckoutItem({
			id,
			name,
			src: images.find(image => image.isMain)?.url || '',
			price: priceDiscount || price,
			quantity: 1,
		});
		handleCloseModal();
	};

	return (
		<>
			{/* Modal de Detalhes do Produto */}
			<Dialog fullWidth open={modal} onClose={handleCloseModal}>
				<DialogTitle display="flex" justifyContent="end">
					<IconButton onClick={handleCloseModal}>
						<Close />
					</IconButton>
				</DialogTitle>
				<DialogContent>
					<Grid container spacing={2}>
						<Grid item xs={12} sm={6}>
							<MuiContainer>
								<Box width="100%" position="relative" height={300}>
									<MuiImage src={images.find(image => image.isMain)?.url || ''} alt={name} layout="fill" objectFit="contain" />
								</Box>
							</MuiContainer>
						</Grid>
						<Grid item xs={12} sm={6}>
							<Typography variant="h5" fontWeight={700}>
								{name}
							</Typography>
							<Typography variant="subtitle1" color="primary" fontWeight={700}>
								{toMoney(priceDiscount || price)}
							</Typography>
							<Typography variant="body2" color="text.secondary">
								{description}
							</Typography>

							{/* Espaço para Rating, se necessário */}
							{/* <Rating value={3.5} readOnly /> */}

							<Box mt={2}>
								<Button onClick={handleAddToCart} variant="contained" fullWidth disableElevation>
									Adicionar ao carrinho
								</Button>
							</Box>
						</Grid>
					</Grid>
				</DialogContent>
			</Dialog>

			{/* Card principal */}
			<MuiPaper elevation={1}>
				<Grid container direction="column" spacing={2}>
					{/* Primeira Linha: Imagem e Informações */}
					<Grid item>
						<Grid container spacing={2}>
							{/* Coluna da imagem */}
							<Grid item xs={12} sm={4} display="flex" justifyContent="center" alignItems="center">
								<MuiContainer>
									<Box width="100%" position="relative" height={150}>
										<MuiImage src={images.find(image => image.isMain)?.url || ''} alt={name} layout="fill" objectFit="contain" />
									</Box>
								</MuiContainer>
							</Grid>

							{/* Coluna de informações */}
							<Grid item xs={12} sm={8}>
								<TitleProduct variant="body1" gutterBottom>
									{name}
								</TitleProduct>

								<ProductPrice>
									{priceDiscount && <PriceDiscountProduct variant="body2">{toMoney(price)}</PriceDiscountProduct>}
									<PriceProduct variant="subtitle1" fontWeight="bold" color="primary">
										{toMoney(priceDiscount || price)}
									</PriceProduct>
								</ProductPrice>

								{/* Espaço para Rating, se necessário */}
								{/* <Rating value={3.5} readOnly /> */}
							</Grid>
						</Grid>
					</Grid>

					{/* Segunda Linha: Botões */}
					<Grid item>
						<Grid container spacing={1} justifyContent="flex-end">
							{/* Botão de adicionar ao carrinho */}
							{/* <Grid item>
								<MuiButton variant="contained" disableElevation onClick={handleAddToCart}>
									Adicionar  Carrinho
								</MuiButton>
							</Grid> */}

							{/* IconButton de ver detalhes */}
							<Grid item>
								<IconButton
									onClick={openModal}
									aria-label="Ver detalhes"
									sx={{
										border: theme => `1px solid ${theme.palette.divider}`,
										borderRadius: '50%',
										padding: '8px',
										color: theme => theme.palette.primary.main,
										backgroundColor: 'transparent',
										'&:hover': {
											backgroundColor: theme => theme.palette.action.hover,
										},
									}}
								>
									<RemoveRedEye />
								</IconButton>
							</Grid>
						</Grid>
					</Grid>
				</Grid>
			</MuiPaper>
		</>
	);
};

export default ProductCard;
