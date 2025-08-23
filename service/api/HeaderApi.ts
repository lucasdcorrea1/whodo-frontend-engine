// HeaderApi.ts

import { Header, Item, Menu, MenuType, SubItem } from '@/models/HeaderInterface';
import { api } from './Api';
import { getPublicEnv } from '@/lib/publicEnv';

type ApiMenu = {
	id: string;
	website_id: string;
	name: string;
	status: string;
};

type ApiMenuItem = {
	id: string;
	menu_id: string;
	parent_id: string | null;
	label: string;
	path: string | null;
	order: number;
	status: string;
};

class HeaderApi {

	// Usa o axios `api` já configurado com interceptors (next-auth) para Authorization
	private static async fetchActiveMenus(): Promise<(ApiMenu & { menu_items?: ApiMenuItem[] })[]> {
		const { NEXT_PUBLIC_SHOP_NAME } = getPublicEnv<{ NEXT_PUBLIC_SHOP_NAME?: string }>();

    const websiteId = NEXT_PUBLIC_SHOP_NAME;
		const { data } = await api.get<(ApiMenu & { menu_items?: ApiMenuItem[] })[]>(`/websites/${websiteId}/menus-active`);
		return Array.isArray(data) ? data : [];
	}

	private static buildMenuTree(items: ApiMenuItem[]): MenuType {
		// Considera apenas itens ativos
		const active = items.filter(i => i.status === 'active');
		// Ordena por 'order'
		active.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

		// Cria nós básicos
		const nodeMap = new Map<string, any>();
		active.forEach((i) => {
			nodeMap.set(i.id, {
				id: 0, // será preenchido após montagem
				name: i.label,
				route: i.path || '/',
				subitem: [] as SubItem[]
			});
		});

		// Monta hierarquia
		const roots: any[] = [];
		active.forEach((i) => {
			const node = nodeMap.get(i.id);
			if (!i.parent_id) {
				roots.push(node);
			} else {
				const parent = nodeMap.get(i.parent_id);
				if (parent) parent.subitem.push(node);
				else roots.push(node); // se pai ausente, promove a root
			}
		});

		// Atribui ids numéricos estáveis por nível
		let idCounter = 1;
		const assignIds = (nodes: any[]) => {
			nodes.forEach((n) => {
				n.id = idCounter++;
				if (n.subitem?.length) assignIds(n.subitem);
				else n.subitem = null;
			});
		};
		assignIds(roots);

		return { item: roots as Item[] };
	}

	static async fetchMenu(): Promise<Header> {
		try {
			const menus = await this.fetchActiveMenus();
			const principal = menus.find(m => m.name?.toLowerCase().includes('principal')) || menus[0];
			if (!principal) {
				return { shopName: 'Loja Exemplo', menu: { id: 0, item: [] } };
			}

			const menuItems = Array.isArray(principal.menu_items) ? principal.menu_items : [];
			const menuTree = this.buildMenuTree(menuItems);

			const header: Header = {
				shopName: 'Loja Exemplo',
				menu: {
					id: 1,
					item: menuTree.item,
				},
			};
			return header;
		} catch (error) {
			console.error('Failed to fetch header menu:', error);
			return { shopName: 'Loja Exemplo', menu: { id: 0, item: [] } };
		}
	}
}

export default HeaderApi;
