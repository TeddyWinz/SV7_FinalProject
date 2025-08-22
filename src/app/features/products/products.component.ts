import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService, ProductQueryParams } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  params: ProductQueryParams = {};

  constructor(private readonly productService: ProductService,
              private readonly route: ActivatedRoute,
              private readonly router: Router) {}

  ngOnInit(): void {
    this.route.queryParamMap.pipe(
      map(q => ({
        category: q.get('category') || undefined,
        brand: q.get('brand') || undefined,
        minPrice: q.get('minPrice') ? Number(q.get('minPrice')) : undefined,
        maxPrice: q.get('maxPrice') ? Number(q.get('maxPrice')) : undefined,
        processor: q.get('processor') || undefined,
        ramGb: q.get('ramGb') ? Number(q.get('ramGb')) : undefined,
        storage: q.get('storage') || undefined,
        sort: (q.get('sort') as ProductQueryParams['sort']) || undefined
      }) as ProductQueryParams)
    ).subscribe(p => {
      this.params = p;
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.productService.getProducts(this.params).subscribe(data => this.products = data);
  }
}
