export type ProductCategory = 'laptops' | 'desktops' | 'accessories';

export interface ProductImage {
	url: string;
	alt: string;
}

export interface ProductSpec {
	brand: string;
	processor: string;
	ramGb: number;
	storage: string; // e.g., "512GB SSD", "1TB HDD"
	gpu?: string;
	display?: string;
	ports?: string[];
}

export interface Product {
	id: number;
	name: string;
	category: ProductCategory;
	description: string;
	price: number;
	salePrice?: number;
	currency: 'USD' | 'EUR' | 'GBP';
	images: ProductImage[];
	specs: ProductSpec;
	stock: number;
	popularityScore: number; // for sorting by popularity
	createdAt: string; // ISO date string for newest sorting
}


