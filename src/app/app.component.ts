import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { map, Observable } from 'rxjs';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'tech-store';
  cartCount$: Observable<number>;
  constructor(private readonly router: Router,
              private readonly cartService: CartService) {
    this.cartCount$ = this.cartService.cart$.pipe(map(c => c.items.reduce((n, i) => n + i.quantity, 0)));
  }

  onSearch(term: string): void {
    const q = (term || '').trim();
    if (!q) { return; }
    this.router.navigate(['/products'], { queryParams: { brand: q } });
  }
}
