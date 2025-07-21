import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { HomePage } from '@/models/HomeInterface';
import { Banner } from '@/models/BannerInterface';
import Loading from '@/components/themes/default/Loading';
import { mockPageData, mockProducts, mockBanners } from '@/service/mockData';

interface HomeContextType {
	home: HomePage;
	loadingProducts: boolean;
	loadingBanners: boolean;
	fetchHomeData: () => void;
	fetchBanners: () => Promise<Banner[]>;
}

const HomeContext = createContext<HomeContextType | undefined>(undefined);

export const HomeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
	const [home, setHome] = useState<HomePage>({
		seo: {
			title: '',
			description: '',
			keywords: [],
		},
		components: [],
		shopName: '',
		products: [],
		banners: [],
	});

	const [loading, setLoading] = useState<boolean>(true);
	const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
	const [loadingBanners, setLoadingBanners] = useState<boolean>(true);

	const fetchHomePageStructure = async () => {
		setLoading(true);
		// Simulando uma chamada de API
		await new Promise(resolve => setTimeout(resolve, 500));
		setHome(prevState => ({
			...prevState,
			components: mockPageData.home.components,
		}));
		setLoading(false);
	};

	const fetchProducts = async () => {
		setLoadingProducts(true);
		// Simulando uma chamada de API
		await new Promise(resolve => setTimeout(resolve, 500));
		setHome(prevState => ({
			...prevState,
			products: mockProducts,
		}));
		setLoadingProducts(false);
	};

	const fetchBanners = async () => {
		setLoadingBanners(true);
		// Simulando uma chamada de API
		await new Promise(resolve => setTimeout(resolve, 500));
		setLoadingBanners(false);
		return mockBanners;
	};

	const fetchHomeData = () => {
		fetchHomePageStructure().then(() => {
			fetchProducts();
		});
	};

	useEffect(() => {
		fetchHomeData();
	}, []);

	useEffect(() => {
		console.log({ home });
	}, [home]);

	if (loading) {
		return <Loading />;
	}

	return (
		<HomeContext.Provider
			value={{
				home,
				loadingProducts,
				fetchBanners,
				loadingBanners,
				fetchHomeData,
			}}
		>
			{children}
		</HomeContext.Provider>
	);
};

export const useHomeContext = () => {
	const context = useContext(HomeContext);
	if (!context) {
		throw new Error('useHomeContext must be used within a HomeProvider');
	}
	return context;
};
