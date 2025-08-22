import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

export interface ProductQueryParams {
	category?: string;
	brand?: string;
	minPrice?: number;
	maxPrice?: number;
	processor?: string;
	ramGb?: number;
	storage?: string;
	sort?: 'popularity' | 'newest' | 'priceAsc' | 'priceDesc';
}

@Injectable({ providedIn: 'root' })
export class ProductService {
	private readonly baseUrl = 'api/products';

	constructor(private readonly http: HttpClient) {}

	getProducts(params?: ProductQueryParams): Observable<Product[]> {
		let httpParams = new HttpParams();
		if (params) {
			Object.entries(params).forEach(([key, value]) => {
				if (value !== undefined && value !== null && value !== '') {
					httpParams = httpParams.set(key, String(value));
				}
			});
		}
		return this.http.get<Product[]>(this.baseUrl, { params: httpParams });
	}

	getProductById(id: number): Observable<Product> {
		return this.http.get<Product>(`${this.baseUrl}/${id}`);
	}
}


