// src/app/services/cart.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private items$ = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.items$.asObservable();

  constructor() {
    try {
      const saved = localStorage.getItem('cart');
      if (saved) {
        this.items$.next(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
    }
  }

  get items(): CartItem[] { return this.items$.value; }

  private save() {
    try {
      localStorage.setItem('cart', JSON.stringify(this.items$.value));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }

  add(product: Product, qty = 1) {
    const current = this.items$.value;
    const idx = current.findIndex(i => i.product.id === product.id);
    if (idx >= 0) {
      current[idx].quantity += qty;
      this.items$.next([...current]);
    } else {
      this.items$.next([...current, { product, quantity: qty }]);
    }
    this.save();
  }

  remove(productId: number) {
    this.items$.next(this.items$.value.filter(i => i.product.id !== productId));
    this.save();
  }

  updateQty(productId: number, qty: number) {
    const updated = this.items$.value.map(i =>
      i.product.id === productId ? { ...i, quantity: qty } : i);
    this.items$.next(updated);
    this.save();
  }

  clear() {
    this.items$.next([]);
    this.save();
  }

  get total(): number {
    return this.items$.value.reduce((s, i) => s + i.product.price * i.quantity, 0);
  }

  get count(): number {
    return this.items$.value.reduce((s, i) => s + i.quantity, 0);
  }
}
