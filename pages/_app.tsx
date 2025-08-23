import { GlobalProvider, useGlobalContext } from '@/contexts/GlobalContext';
import { ThemeProvider } from '@/contexts/ThemeContexts';
import type { AppProps } from 'next/app';
import './style.css';
// Importar CSS do Puck globalmente para evitar problemas de hidratação
import '@measured/puck/puck.css';
import '@/components/Brillify/config/styles/globalFonts.css';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import LoadingScreen from '@/components/themes/default/LoadingScreen';
import Script from 'next/script';

function MyApp({ Component, pageProps }: AppProps) {
	const router = useRouter();
	const { loading, setLoading } = useGlobalContext();

	useEffect(() => {
		const handleStart = () => setLoading(true);
		const handleComplete = () => setLoading(false);

		router.events.on('routeChangeStart', handleStart);
		router.events.on('routeChangeComplete', handleComplete);
		router.events.on('routeChangeError', handleComplete);

		return () => {
			router.events.off('routeChangeStart', handleStart);
			router.events.off('routeChangeComplete', handleComplete);
			router.events.off('routeChangeError', handleComplete);
		};
	}, [router, setLoading]);

	return (
		<ThemeProvider>
			{loading && <LoadingScreen />}
			<Component {...pageProps} />
		</ThemeProvider>
	);
}

export default function AppWrapper(props: AppProps) {
	return (
		<GlobalProvider>
			
      <Script src="/runtime-env.js" strategy="beforeInteractive" />
			<MyApp {...props} />
		</GlobalProvider>
	);
}
