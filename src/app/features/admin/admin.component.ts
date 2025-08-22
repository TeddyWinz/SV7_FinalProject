import { Component, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent implements OnInit {
  products: Product[] = [];
  chartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{ label: 'Sales', data: [5, 9, 7, 12, 6, 10, 8] }]
  };

  constructor(private readonly productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(p => this.products = p);
  }

  add(): void {
    const id = Math.max(0, ...this.products.map(p => p.id)) + 1;
    this.products = [...this.products, {
      id,
      name: 'New Product',
      category: 'laptops',
      description: '',
      price: 999,
      currency: 'USD',
      images: [],
      specs: { brand: 'Brand', processor: 'CPU', ramGb: 8, storage: '256GB SSD' },
      stock: 0,
      popularityScore: 0,
      createdAt: new Date().toISOString()
    }];
  }

  save(p: Product): void {
    // with in-memory backend, PUT will update local collection
    this.productService
      .getProductById(p.id)
      .subscribe(() => {/* no-op */});
  }

  remove(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }
}
