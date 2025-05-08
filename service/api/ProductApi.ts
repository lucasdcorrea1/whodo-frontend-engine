import { Product, ProductsParams } from '@/models/ProductInterface';
import { api } from './Api';
import axios from 'axios';

class ProductApi {
	static async fetchProducts(params?: ProductsParams): Promise<Product[]> {
		try {
			const {
				data: { items },
			} = await axios.get('http://localhost:8035/api/v1/products', {
				params,
			});

			return items;
		} catch (error) {
			console.error('Erro ao buscar produtos:', error);
			return [];
		}
	}

	static async fetchCategories() {
		const response = await api.get('/product/categories');
		return response.data;
	}

	static async loadProductPageData() {
		try {
			const [products] = await Promise.all([this.fetchProducts()]);
			return { products };
		} catch (error) {
			console.error('Failed to load products data:', error);
		}
	}
}

export default ProductApi;
