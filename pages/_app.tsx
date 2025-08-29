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
import Head from 'next/head';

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
		<>
			<Head>
				{/* Meta Pixel Code */}
				<script
					dangerouslySetInnerHTML={{
						__html: `
							!function(f,b,e,v,n,t,s)
							{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
							n.callMethod.apply(n,arguments):n.queue.push(arguments)};
							if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
							n.queue=[];t=b.createElement(e);t.async=!0;
							t.src=v;s=b.getElementsByTagName(e)[0];
							s.parentNode.insertBefore(t,s)}(window, document,'script',
							'https://connect.facebook.net/en_US/fbevents.js');
							fbq('init', '2249992318767091');
							fbq('track', 'PageView');
						`
					}}
				/>
				<noscript>
					<img 
						height="1" 
						width="1" 
						style={{display:'none'}}
						src="https://www.facebook.com/tr?id=2249992318767091&ev=PageView&noscript=1"
					/>
				</noscript>

				{/* Google Analytics */}
				<script
					dangerouslySetInnerHTML={{
						__html: `
							window.dataLayer = window.dataLayer || [];
							function gtag(){dataLayer.push(arguments);}
							gtag('js', new Date());
							gtag('config', 'G-SY1FJGDH9C');
						`
					}}
				/>
			</Head>
			
			{/* Google Analytics Script */}
			<Script
				src="https://www.googletagmanager.com/gtag/js?id=G-SY1FJGDH9C"
				strategy="afterInteractive"
			/>
			
			<ThemeProvider>
				{loading && <LoadingScreen />}
				<Component {...pageProps} />
			</ThemeProvider>
		</>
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
