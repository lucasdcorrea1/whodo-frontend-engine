/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'standalone',
	compiler: {
		styledComponents: true,
	},
	// Can be safely removed in newer versions of Next.js

	webpack(config) {
		config.resolve.fallback = {
			// if you miss it, all the other options in fallback, specified
			// by next.js will be dropped.
			...config.resolve.fallback,

			fs: false, // the solution
		};

		return config;
	},
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'www.imagensempng.com.br',
				port: '',
				pathname: '/wp-content/uploads/**',
			},
			{
				protocol: 'https',
				hostname: 'bazaar.ui-lib.com',
				port: '',
				pathname: '/_next/**',
			},
			{
				protocol: 'https',
				hostname: 'static.netshoes.com.br',
				port: '',
				pathname: '/produtos/**',
			},
			{
				protocol: 'https',
				hostname: 'picsum.photos',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'cf.shopee.com.br',
				port: '',
				pathname: '/file/**',
			},
			{
				protocol: 'https',
				hostname: 'acdn.mitiendanube.com',
				port: '',
				pathname: '/stores/**',
			},
			{
				protocol: 'https',
				hostname: 'code-crafterrs-ecommerce-admin-api.nyc3.cdn.digitaloceanspaces.com',
				port: '',
				pathname: '/code-crafterrs-ecommerce-admin-api/**',
			},
			{
				protocol: 'https',
				hostname: 'whodo-bucket-s3.s3.amazonaws.com',
				port: '',
				pathname: '/**',
			},
		],
	},

	// Mapeamento de rotas
	async rewrites() {
		return [
			{
				source: '/produtos',
				destination: '/product',
			},
			{
				source: '/categoria',
				destination: '/category',
			},
			{
				source: '/categoria/:slug*',
				destination: '/category/:slug*',
			},
			// Adicione mais reescritas conforme necessário
		];
	},
};

export default nextConfig;
