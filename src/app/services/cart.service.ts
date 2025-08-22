import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart, CartItem } from '../models/cart.model';

const CART_STORAGE_KEY = 'tech_store_cart';

@Injectable({ providedIn: 'root' })
export class CartService {
	private readonly cartSubject = new BehaviorSubject<Cart>(this.loadCart());
	readonly cart$ = this.cartSubject.asObservable();

	private loadCart(): Cart {
		const saved = localStorage.getItem(CART_STORAGE_KEY);
		if (saved) {
			try {
				return JSON.parse(saved) as Cart;
			} catch {}
		}
		return { items: [], subtotal: 0, tax: 0, shipping: 0, total: 0 };
	}

	private persist(cart: Cart): void {
		localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
	}

	private recalc(cart: Cart): Cart {
		const subtotal = cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
		const tax = Math.round(subtotal * 0.1 * 100) / 100; // 10% tax mock
		const shipping = subtotal > 1000 || subtotal === 0 ? 0 : 19.99;
		const total = Math.round((subtotal + tax + shipping) * 100) / 100;
		return { ...cart, subtotal, tax, shipping, total };
	}

	addItem(item: CartItem): void {
		const current = { ...this.cartSubject.value };
		const existing = current.items.find(i => i.product.id === item.product.id);
		if (existing) {
			existing.quantity += item.quantity;
		} else {
			current.items = [...current.items, item];
		}
		const next = this.recalc(current);
		this.cartSubject.next(next);
		this.persist(next);
	}

	updateQuantity(productId: number, quantity: number): void {
		const current = { ...this.cartSubject.value };
		current.items = current.items.map(i => i.product.id === productId ? { ...i, quantity } : i);
		const next = this.recalc(current);
		this.cartSubject.next(next);
		this.persist(next);
	}

	removeItem(productId: number): void {
		const current = { ...this.cartSubject.value };
		current.items = current.items.filter(i => i.product.id !== productId);
		const next = this.recalc(current);
		this.cartSubject.next(next);
		this.persist(next);
	}

	clear(): void {
		const empty = { items: [], subtotal: 0, tax: 0, shipping: 0, total: 0 };
		this.cartSubject.next(empty);
		this.persist(empty);
	}
}


