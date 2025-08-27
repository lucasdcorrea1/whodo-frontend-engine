import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { HomePage } from '@/models/HomeInterface';
import { Banner } from '@/models/BannerInterface';
import Loading from '@/components/themes/default/Loading';
import DynamicApi from '@/service/api/DynamicApi';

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
    root: {
      type: 'root',
      id: 'root',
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
    zones: {},
  });

  const [loading, setLoading] = useState<boolean>(true);
  const [loadingProducts, setLoadingProducts] = useState<boolean>(true);
  const [loadingBanners, setLoadingBanners] = useState<boolean>(true);

  const processComponent = (component: any) => {
    return {
      id: component.props?.id || `comp-${Math.random().toString(36).substr(2, 9)}`,
      type: component.type,
      props: component.props || {},
      theme: component.theme || 'default',
      content: component.content?.map(processComponent) || [],
      items: component.items?.map(processComponent) || []
    };
  };

  const fetchHomePageStructure = async () => {
    setLoading(true);
    try {
      const res = await DynamicApi.fetchPageBySlug('home');
      console.log({ res })
      if (res?.content) {
        setHome(prevState => ({
          ...prevState,
					...res,
          // components: res.content.map(processComponent)
        }));
      }
    } catch (error) {
      console.error('Erro ao carregar estrutura da página:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      // Implementar chamada real da API de produtos se necessário
      setLoadingProducts(false);
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
      setLoadingProducts(false);
    }
  };

  const fetchBanners = async () => {
    setLoadingBanners(true);
    try {
      // Implementar chamada real da API de banners se necessário
      setLoadingBanners(false);
      return [];
    } catch (error) {
      console.error('Erro ao carregar banners:', error);
      setLoadingBanners(false);
      return [];
    }
  };

  const fetchHomeData = () => {
    fetchHomePageStructure().then(() => {
      fetchProducts();
    });
  };

  useEffect(() => {
    fetchHomeData();
  }, []);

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