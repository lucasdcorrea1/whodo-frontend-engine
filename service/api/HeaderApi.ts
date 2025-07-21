// HeaderApi.ts

import { Header } from '@/models/HeaderInterface';
import { api } from './Api';
class HeaderApi {
	static async fetchMenu(): Promise<Header> {
		// const results = await api.get('product/categories');
		// const categories = results.data;
		return {
			shopName: 'Loja Exemplo',
			menu: {
				id: 1,
				item: [
					{
						id: 1,
						name: 'Início',
						route: '/',
						subitem: null,
					},
					{
						id: 2,
						name: 'Drones',
						route: '/drones',
						subitem: [
							{
								id: 1,
								name: 'Agricolas',
								route: '/drones/agricolas',
								subitem: null,
							},
							{
								id: 1,
								name: 'Customer',
								route: '/drones/customer',
								subitem: null,
							},
						],
					},
					{
						id: 3,
						name: 'Serviços',
						route: '/services',
						subitem: [
							{
								id: 1,
								name: 'Assistência Técnica',
								route: '/services/technical-assistance',
								subitem: null,
							},
							{
								id: 2,
								name: 'Reparo de Baterias',
								route: '/services/battery-repair',
								subitem: null,
							},
						],
					},
					{
						id: 4,
						name: 'Sobre',
						route: '/about',
						subitem: null,
					},
					{
						id: 5,
						name: 'Peças',
						route: '/parts',
						subitem: null,
					},
				],
			},
		};
	}

	// Example function to demonstrate the loading priority
	static async loadMenuData() {
		try {
			// Load SEO data first due to its priority
			const menu = this.fetchMenu();

			return { menu };
		} catch (error) {
			console.error('Failed to load header menu data:', error);
		}
	}
}

export default HeaderApi;
