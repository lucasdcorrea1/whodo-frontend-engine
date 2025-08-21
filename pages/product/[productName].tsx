// pages/product/index.tsx

import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@/contexts/ThemeContexts';
import { ProductProvider } from '@/contexts/ProductContext';
import { useThemeContext } from '@/contexts/ThemeContexts';
import Loading from '../../components/themes/default/Loading';

const ProductDetailsPage: React.FC = () => {
	const context = React.useContext(ThemeContext);
	const theme = context?.theme;

	const [ProductDetailsProviderComponent, setProductDetailsProviderComponent] = useState<React.ComponentType<any> | null>(null);

	useEffect(() => {
		const getProductProvider = async () => {
			try {
				const moduleProvider = await import(`@/themes/${theme}/Provider/ProductDetailsProvider.tsx`);
				setProductDetailsProviderComponent(() => moduleProvider.default);
				// setProductDetailsProviderComponent(() => ProductProvider);
			} catch (error) {
				console.error(`Failed to load ProductProvider for theme "${theme}"`, error);
				setProductDetailsProviderComponent(null); // Considerar definir um fallback aqui
			}
		};

		getProductProvider();
	}, [theme]);

	if (!ProductDetailsProviderComponent) {
		return <Loading />;
	}
	// Renderiza o componente dinâmico com suporte para children
	return <ProductProvider>{ProductDetailsProviderComponent && <ProductDetailsProviderComponent />}</ProductProvider>;
};

export default ProductDetailsPage;
