import React, { useEffect, useState } from 'react';
import { useTheme, useMediaQuery, Box, TextField, IconButton, Button } from '@mui/material';
import { TitleFilter, MuiContainerBody, MuiBoxClose, MuiTypography } from './style';
import { Close } from '@mui/icons-material';

import { useProductContext } from '@/contexts/ProductContext';
import { useGlobalContext } from '@/contexts/GlobalContext';
import { useRouter } from 'next/router';

type ProductFilterProps = {
	onClose: () => void;
};

const ProductFilter = ({ onClose }: ProductFilterProps) => {
	const theme = useTheme();
	const router = useRouter();
	const isLargeScreen = useMediaQuery(theme.breakpoints.up('md'));
	const { showAlert } = useGlobalContext();
	const { categories, fetchProducts, fetchCategories } = useProductContext();

	const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
	const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
	const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
	const [search, setSearch] = useState<string>('');

	const handleClose = () => onClose();

	const handleApplyFilters = async () => {
		try {
			await fetchProducts({
				categoryName: selectedCategory || undefined,
				minPrice,
				maxPrice,
				search,
				page: 1,
			});
			showAlert('Filtros aplicados com sucesso', 'success');
			handleClose();
		} catch (error) {
			showAlert('Erro ao aplicar filtros', 'error');
		}
	};
	const handleClear = async () => {
		setSelectedCategory(null);
		setMinPrice(undefined);
		setMaxPrice(undefined);
		setSearch('');
		await handleApplyFilters();
	};

	useEffect(() => {
		fetchCategories();
	}, [fetchCategories]);

	const handleCategoryPages = (category: string) => {
		router.push(`/categoria/${category}`);
	};
	return (
		<MuiContainerBody>
			{!isLargeScreen && (
				<MuiBoxClose>
					<IconButton onClick={handleClose}>
						<Close />
					</IconButton>
				</MuiBoxClose>
			)}

			{categories && (
				<>
					<TitleFilter>Categorias</TitleFilter>
					<Box display="flex" flexDirection="column" gap={1}>
						{categories.map(item => (
							<Button
								key={item.name}
								variant={selectedCategory === item.name ? 'contained' : 'outlined'}
								onClick={() => handleCategoryPages(item.name)}
							>
								{item.name} ({item.productCount || 0})
							</Button>
						))}
					</Box>
				</>
			)}

			<TitleFilter>Preço</TitleFilter>
			<Box display="flex" alignItems="center" gap={1} mb={2}>
				<TextField placeholder="0" size="small" type="number" value={minPrice || ''} onChange={e => setMinPrice(Number(e.target.value))} />
				<MuiTypography>-</MuiTypography>
				<TextField
					placeholder="250"
					size="small"
					type="number"
					value={maxPrice || ''}
					onChange={e => setMaxPrice(Number(e.target.value))}
				/>
			</Box>

			<Box display="flex" justifyContent="space-between" gap={2}>
				<Button fullWidth variant="contained" color="primary" onClick={handleApplyFilters}>
					Aplicar Filtros
				</Button>
				<Button variant="text" color="error" onClick={handleClear}>
					Limpar
				</Button>
			</Box>
		</MuiContainerBody>
	);
};

export default ProductFilter;
