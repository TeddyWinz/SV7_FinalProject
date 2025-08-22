import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { HOME_FEATURED_PRODUCTS, HOME_NEW_ARRIVALS, HOME_BENEFITS, HOME_TESTIMONIALS, HOME_BRAND_LOGOS as BRAND_LOGOS, HomeBenefit, HomeTestimonial } from './home.mocks';
import { CartService } from '../../services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featured: Product[] = [];
  arrivals: Product[] = [];
  benefits: HomeBenefit[] = [];
  testimonials: HomeTestimonial[] = [];

  // Brands infinite scroll
  allBrands: { name: string; count: number }[] = [];
  brandLogos = BRAND_LOGOS;
  private cartCountById: Record<number, number> = {};

  constructor(private readonly cart: CartService,
              private readonly router: Router) {}

  ngOnInit(): void {
    this.featured = HOME_FEATURED_PRODUCTS;
    this.arrivals = HOME_NEW_ARRIVALS;
    this.benefits = HOME_BENEFITS;
    this.testimonials = HOME_TESTIMONIALS;

    this.initializeBrands();

    this.cart.cart$.subscribe(c => {
      const next: Record<number, number> = {};
      c.items.forEach(i => { next[i.product.id] = (next[i.product.id] || 0) + i.quantity; });
      this.cartCountById = next;
    });
  }

  private initializeBrands(): void {
    const productPools = [...this.featured, ...this.arrivals];
    const brandToCount = new Map<string, number>();
    productPools.forEach(p => {
      const brand = (p.specs?.brand || 'Unknown').toUpperCase();
      brandToCount.set(brand, (brandToCount.get(brand) || 0) + 1);
    });
    const logoBrandNames = Object.keys(this.brandLogos);
    this.allBrands = logoBrandNames.map(name => ({
      name,
      count: brandToCount.get(name) || 0
    }));
  }

  addToCart(product: Product): void {
    this.cart.addItem({ product, quantity: 1 });
  }

  goToDetail(product: Product | number): void {
    const id = typeof product === 'number' ? product : product.id;
    this.router.navigate(['/products', id]);
  }

  getQty(product: Product): number {
    return this.cartCountById[product.id] || 0;
  }
}
