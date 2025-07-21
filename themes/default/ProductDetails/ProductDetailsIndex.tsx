import React from 'react';

import { Box, Button, Grid, Rating, Tab, Tabs, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { MuiImage } from './ProductStyle';

import { useProductContext } from '@/contexts/ProductContext';

import MuiContainer from '@/components/shared/MuiContainer';
import { toMoney } from '@/utils/mask';

const ProductDetailsIndex = () => {
	const { products } = useProductContext();

	const product = products[0];

	const [alignment, setAlignment] = React.useState('web');

	const handleChange = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
		setAlignment(newAlignment);
	};

	const [tab, setTab] = React.useState(0);

	const handleChangeTab = (event: React.SyntheticEvent, newValue: number) => {
		setTab(newValue);
	};

	function CustomTabPanel(props: any) {
		const { children, value, index, ...other } = props;

		return (
			<div role="tabpanel" hidden={value !== index} id={`simple-tabpanel-${index}`} aria-labelledby={`simple-tab-${index}`} {...other}>
				{value === index && (
					<Box sx={{ p: 3 }}>
						<Typography>{children}</Typography>
					</Box>
				)}
			</div>
		);
	}
	return (
		<MuiContainer>
			<Grid container spacing={2} xs={12} md={12} lg={12}>
				<Grid item xs={12} md={6} lg={6}>
					<Box position="relative" width="100%" height={500}>
						<MuiImage src={product.images[0].url} alt="Imagem banner" layout="fill" objectFit="contain" />
					</Box>
				</Grid>
				<Grid item xs={12} md={6} lg={6}>
					<Typography variant="h5" fontWeight={700}>
						{product.title}
					</Typography>
					<Typography display="flex" alignItems="center" gap={1} variant="subtitle2" fontWeight={500}>
						Marca: <Typography fontWeight={800}>Nayke</Typography>
					</Typography>
					{/* <Typography display="flex" alignItems="center" gap={1} variant="subtitle2" fontWeight={500}>
						Avaliações: <Rating value={product.rating} readOnly /> (48)
					</Typography> */}

					<Box marginTop={2}>
						<Typography variant="subtitle2" fontWeight={700}>
							Cores
						</Typography>
						<ToggleButtonGroup
							sx={{
								display: 'grid',
								gridTemplateColumns: '50px 50px 50px 50px',
								gridGap: '6px',
								padding: '10px',
							}}
							color="primary"
							value={alignment}
							exclusive
							onChange={handleChange}
							aria-label="Tamanho"
						>
							{['P', 'G', 'GG', 'XGG'].map(v => (
								<ToggleButton
									sx={{
										border: '1px solid rgba(0, 0, 0, 0.12)',
										borderLeft: '1px solid rgba(0, 0, 0, 0.12)',
									}}
									value={v}
									key={v}
								>
									{v}
								</ToggleButton>
							))}
						</ToggleButtonGroup>
					</Box>

					<Box marginTop={1}>
						<Typography variant="subtitle2" fontWeight={700}>
							Tamanhos
						</Typography>
						<ToggleButtonGroup
							sx={{
								display: 'grid',
								gridTemplateColumns: '50px 50px 50px 50px',
								gridGap: '6px',

								padding: '10px',
							}}
							color="primary"
							value={alignment}
							exclusive
							onChange={handleChange}
							aria-label="Tamanho"
						>
							{['P', 'G', 'GG', 'XGG'].map(v => (
								<ToggleButton
									sx={{
										border: '1px solid rgba(0, 0, 0, 0.12)',
										borderLeft: '1px solid rgba(0, 0, 0, 0.12)',
									}}
									value={v}
									key={v}
								>
									{v}
								</ToggleButton>
							))}
						</ToggleButtonGroup>
					</Box>

					<Typography variant="h5" fontWeight={800} color="primary">
						{toMoney(product.price)}
					</Typography>
					<Typography variant="subtitle2" fontWeight={200}>
						Em estoque
					</Typography>

					<Box marginTop={2}>
						<Button variant="contained" disableElevation>
							Adicionar no carrinho
						</Button>
					</Box>
				</Grid>
			</Grid>
			<Box>
				<Tabs value={tab} onChange={handleChangeTab} textColor="secondary" indicatorColor="secondary" aria-label="secondary tabs example">
					<Tab defaultChecked label="Descrição" />
					<Tab label="Avaliações (48)" />
				</Tabs>
				<CustomTabPanel value={tab} index={0}>
					<Typography variant="subtitle1" fontWeight={700}>
						Descrição
					</Typography>
					<Typography variant="subtitle1">{product.description}</Typography>
				</CustomTabPanel>
				<CustomTabPanel value={tab} index={1}>
					Item Two
				</CustomTabPanel>
			</Box>
		</MuiContainer>
	);
};

export default ProductDetailsIndex;
