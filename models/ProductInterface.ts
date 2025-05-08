export interface Product {
	id: number;
	title: string;
	images: Array<ProductImages>;
	// rating: number;
	price: number;
	discount: number;
	description: string;
}

export interface ProductImages {
	isMain: boolean;
	url: string;
}

export interface Category {
	name: string;
	productCount?: number;
}

export interface ProductsParams {
	categoryName?: string;
	minPrice?: number;
	maxPrice?: number;
	search?: string;
	page?: number;
}
