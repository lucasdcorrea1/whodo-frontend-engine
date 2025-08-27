import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import HomeApi from '@/service/api/HomeApi';
import { HomePage } from '@/models/HomeInterface';
import { Banner } from '@/models/BannerInterface';
import Loading from '@/components/themes/default/Loading';

interface PreviewContextType {
	home: HomePage;
	loadingProducts: boolean;
	loadingBanners: boolean;
	fetchHomeData: () => void;
	fetchBanners: () => Promise<Banner[]>;
}

const PreviewContext = createContext<PreviewContextType | undefined>(undefined);

export const PreviewProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const company = process.env.NEXT_PUBLIC_SHOP_NAME || 'defaultCompany';
	let queryString = window.location.search;
	let objectString = queryString.split('=')[1];
	let decodedObject = decodeURIComponent(objectString);

	const [home, setHome] = useState<HomePage>({
		seo: {
			title: '',
			description: '',
			keywords: [],
		},
		root: {
			id: 'root',
			type: 'root',
			props: {
				title: '',
				backgroundColor: '#FFFFFF',
				type: 'root'
			}
		},
		content: [],
		shopName: '',
		products: [],
		banners: [],
		zones: {} // Adicionando a propriedade zones que estava faltando
	});

	useEffect(() => {
		if (decodedObject) {
			setHome(prevState => ({
				...prevState,
				components: JSON.parse(decodedObject.replace(/\//g, '')),
			}));
		}
	}, [decodedObject]);

	const [loading, setLoading] = useState<boolean>(true);
	const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
	const [loadingBanners, setLoadingBanners] = useState<boolean>(true);

	const fetchHomePageStructure = async () => {
		setLoading(true);

		setLoading(false);
	};
	const fetchProducts = async () => {
		setLoadingProducts(true);
		const products = await HomeApi.fetchProducts();

		setHome(prevState => ({
			...prevState,
			products: products,
		}));
		setLoadingProducts(false);
	};

	const fetchBanners = async () => {
		setLoadingBanners(true);
		const banners = await HomeApi.fetchBanners();
		setLoadingBanners(false);

		return banners;
	};

	const fetchHomeData = () => {
		fetchHomePageStructure().then(() => {
			fetchProducts();
			// fetchBanners();
		});
	};

	useEffect(() => {
		fetchHomeData();
	}, []);

	if (loading) {
		return <Loading />;
	}
	return (
		<PreviewContext.Provider value={{ home, loadingProducts, fetchBanners, loadingBanners, fetchHomeData }}>
			{children}
		</PreviewContext.Provider>
	);
};

export const usePreviewContext = () => {
	const context = useContext(PreviewContext);
	if (!context) {
		throw new Error('PreviewContext must be used within a PreviewProvider');
	}
	return context;
};
