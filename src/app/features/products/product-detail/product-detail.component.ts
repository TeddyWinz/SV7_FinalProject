import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../../models/product.model';
import { ProductService } from '../../../services/product.service';

@Component({
	selector: 'app-product-detail',
	templateUrl: './product-detail.component.html',
	styleUrls: ['./product-detail.component.scss'],
	standalone: false
})
export class ProductDetailComponent implements OnInit {
	product?: Product;

	constructor(private readonly route: ActivatedRoute, private readonly productService: ProductService) {}

	ngOnInit(): void {
		const id = Number(this.route.snapshot.paramMap.get('id'));
		if (id) {
			this.productService.getProductById(id).subscribe({
				next: p => this.product = p,
				error: () => { this.product = undefined; }
			});
		}
	}
}


