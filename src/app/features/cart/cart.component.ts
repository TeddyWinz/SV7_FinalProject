import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Cart } from '../../models/cart.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  cart$!: Observable<Cart>;

  constructor(private readonly cartService: CartService) {}

  ngOnInit(): void {
    this.cart$ = this.cartService.cart$;
  }

  updateQty(productId: number, value: string | number): void {
    const qty = Math.max(1, Number(value) || 1);
    this.cartService.updateQuantity(productId, qty);
  }

  remove(productId: number): void {
    this.cartService.removeItem(productId);
  }
}
