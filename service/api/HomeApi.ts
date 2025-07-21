// HomeApi.ts

import { Banner } from '@/models/BannerInterface';

import { Product } from '@/models/ProductInterface';
import { api } from './Api';
import axios from 'axios';

class HomeApi {
	static async fetchHomePageStructure(companyName: string): Promise<any> {
		// Simulação de uma chamada de API para buscar dados do SEO

		const {
			data: { data },
		} = await api.get(`/company/${companyName}`);

		return data;
	}

	static async fetchProducts(): Promise<Product[]> {
		const response = await axios.get('http://localhost:8035/api/v1/products');

		console.log(response)
		return response.data;
	}

	static async fetchBanners(): Promise<Banner[]> {
		try {
			const response = await api.get('/promotional/banner/active');

			return response.data as Banner[];
		} catch (error) {
			console.error('Failed to register account:', error);
			return [];
		}
	}

	// Example function to demonstrate the loading priority
	static async loadHomePageData(companyName: string) {
		try {
			// Load SEO data first due to its priority
			const homePage = this.fetchHomePageStructure(companyName);
			alert('SEO Data Loaded:');

			// After SEO data, load products and banners in parallel since they are less critical
			const [products, banners] = await Promise.all([this.fetchProducts(), this.fetchBanners()]);

			// Return all data together (or handle as needed)
			return { homePage, products, banners };
			//return { seoData };
		} catch (error) {
			console.error('Failed to load home page data:', error);
		}
	}
}

export default HomeApi;
