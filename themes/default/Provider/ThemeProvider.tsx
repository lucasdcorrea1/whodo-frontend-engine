import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ThemeProvider, createTheme, ThemeOptions } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Header from '../Header';
import { Public_Sans } from 'next/font/google';
import Footer from '@/components/shared/Footer';
import { CheckoutProvider } from '@/contexts/CheckoutContext';
import { SessionProvider } from 'next-auth/react';
import ThemeApi from '@/service/api/ThemeApi';
import { Banner } from '@/models/BannerInterface';
import { useThemeContext } from '@/contexts/ThemeContexts';
import MarqueeText from '@/components/themes/default/ScrollingBanner';

// Aqui a importação da fonte
const publicaSans = Public_Sans({
	weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
	style: ['normal', 'italic'],
	subsets: ['latin'],
});

type Theme = 'dark' | 'light';

type StoreThemeContextType = {
	theme: Theme;
	toggleTheme: (theme: Theme) => void;
	fetchBanners: () => Promise<Banner[]>;
};

const StoreThemeContext = createContext<StoreThemeContextType | undefined>(undefined);

interface StoreThemeProviderProps {
	children: ReactNode;
}

export const StoreThemeProvider: React.FC<StoreThemeProviderProps> = ({ children }) => {
	const [themeName, setThemeName] = useState<Theme>('dark');
	const { themeJson } = useThemeContext();

	const toggleTheme = (theme: Theme) => {
		setThemeName(theme);
	};

	function parseAndAdjustTheme(themeJsonString: string) {
		try {
			const parsed = JSON.parse(themeJsonString);

			if (parsed.typography && parsed.typography.fontFamily === 'publicaSans.style.fontFamily') {
				parsed.typography.fontFamily = publicaSans.style.fontFamily;
			}

			return parsed;
		} catch (error) {
			console.error('Erro ao fazer parse do themeJson:', error);
			return {};
		}
	}

	// const muiThemeConfig = themeJson ? parseAndAdjustTheme(themeJson) : {};
	const theme = createTheme(themeJson);

	const fetchBanners = async () => {
		const banners = await ThemeApi.fetchBanners();
		return banners;
	};

	return (
		<StoreThemeContext.Provider value={{ theme: themeName, toggleTheme, fetchBanners }}>
			<SessionProvider>
				<ThemeProvider theme={theme}>
					<CssBaseline enableColorScheme={true} />
					<CheckoutProvider>
						{/* <MarqueeText /> */}
						<Header />
						{children}
						<Footer />
					</CheckoutProvider>
				</ThemeProvider>
			</SessionProvider>
		</StoreThemeContext.Provider>
	);
};

export const useStoreTheme = () => {
	const context = useContext(StoreThemeContext);
	if (!context) {
		throw new Error('useStoreTheme must be used within a StoreThemeProvider');
	}
	return context;
};
