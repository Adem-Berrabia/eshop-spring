// src/app/components/cart/cart.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="page">
      <h1>🛒 Mon Panier</h1>

      <div *ngIf="cart.items.length > 0; else emptyCart">
        <div class="cart-item" *ngFor="let item of cart.items">
          <img [src]="item.product.imageUrl || 'https://placehold.co/80x80'" [alt]="item.product.name"
               onerror="this.src='https://placehold.co/80x80'" />
          <div class="item-info">
            <strong>{{ item.product.name }}</strong>
            <span class="item-price">{{ item.product.price | number:'1.0-0' }} DT</span>
          </div>
          <div class="qty-controls">
            <button (click)="decrement(item)">−</button>
            <span>{{ item.quantity }}</span>
            <button (click)="cart.updateQty(item.product.id!, item.quantity + 1)">+</button>
          </div>
          <span class="subtotal">{{ item.product.price * item.quantity | number:'1.0-0' }} DT</span>
          <button class="btn-remove" (click)="cart.remove(item.product.id!)">🗑️</button>
        </div>

        <div class="checkout-section">
          <div class="total">Total : <strong>{{ cart.total | number:'1.0-0' }} DT</strong></div>
          <div class="field">
            <label>Adresse de livraison</label>
            <input [(ngModel)]="address" placeholder="12 Rue de la République, Tunis 1000" />
          </div>
          <div class="error" *ngIf="error">{{ error }}</div>
          <div class="success" *ngIf="success">{{ success }}</div>
          <button class="btn-order" (click)="placeOrder()" [disabled]="loading || !address.trim()">
            {{ loading ? 'Commande en cours...' : '✅ Passer la commande' }}
          </button>
        </div>
      </div>

      <ng-template #emptyCart>
        <div class="empty">
          <p>Votre panier est vide.</p>
          <button class="btn-shop" routerLink="/products">Voir les produits</button>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .page { max-width:800px; margin:0 auto; padding:32px 24px; }
    h1 { margin-bottom:28px; color:#1a1a2e; }
    .cart-item { display:flex; align-items:center; gap:16px; background:#fff; border-radius:12px;
      padding:16px; margin-bottom:12px; box-shadow:0 2px 8px #0001; }
    .cart-item img { width:72px; height:72px; border-radius:8px; object-fit:cover; }
    .item-info { flex:1; display:flex; flex-direction:column; gap:4px; }
    .item-info strong { font-size:15px; color:#1a1a2e; }
    .item-price { font-size:13px; color:#888; }
    .qty-controls { display:flex; align-items:center; gap:10px; }
    .qty-controls button { width:30px; height:30px; border:1.5px solid #e94560; background:#fff;
      color:#e94560; border-radius:6px; cursor:pointer; font-size:18px; font-weight:700; }
    .qty-controls span { font-weight:700; min-width:24px; text-align:center; }
    .subtotal { font-weight:700; color:#e94560; min-width:90px; text-align:right; }
    .btn-remove { background:none; border:none; cursor:pointer; font-size:20px; opacity:.7; }
    .btn-remove:hover { opacity:1; }
    .checkout-section { background:#fff; border-radius:12px; padding:24px;
      margin-top:24px; box-shadow:0 2px 8px #0001; }
    .total { font-size:22px; margin-bottom:20px; color:#1a1a2e; }
    .field label { display:block; margin-bottom:6px; font-size:13px; font-weight:600; color:#444; }
    .field input { width:100%; padding:10px 14px; border:1.5px solid #ddd; border-radius:8px;
      font-size:14px; box-sizing:border-box; outline:none; }
    .field input:focus { border-color:#e94560; }
    .btn-order { width:100%; padding:14px; background:#e94560; color:#fff; border:none;
      border-radius:8px; font-size:15px; font-weight:700; cursor:pointer; margin-top:16px; transition:opacity .2s; }
    .btn-order:hover:not(:disabled) { opacity:.88; }
    .btn-order:disabled { background:#ccc; cursor:not-allowed; }
    .error   { color:#e94560; background:#ffeef1; padding:8px; border-radius:6px; margin-top:10px; font-size:13px; }
    .success { color:#27ae60; background:#eaffea; padding:8px; border-radius:6px; margin-top:10px; font-size:13px; }
    .empty { text-align:center; padding:80px 0; color:#aaa; }
    .btn-shop { margin-top:16px; padding:12px 28px; background:#e94560; color:#fff;
      border:none; border-radius:8px; cursor:pointer; font-size:15px; font-weight:600; }
  `]
})
export class CartComponent {
  address = ''; error = ''; success = ''; loading = false;

  constructor(public cart: CartService, private orderService: OrderService, private router: Router) {}

  decrement(item: any) {
    if (item.quantity <= 1) this.cart.remove(item.product.id);
    else this.cart.updateQty(item.product.id, item.quantity - 1);
  }

  placeOrder() {
    this.loading = true; this.error = ''; this.success = '';
    const req = {
      shippingAddress: this.address,
      items: this.cart.items.map(i => ({ productId: i.product.id!, quantity: i.quantity }))
    };
    this.orderService.placeOrder(req).subscribe({
      next: () => {
        this.loading = false;
        this.success = '✅ Commande passée avec succès !';
        this.cart.clear();
        setTimeout(() => this.router.navigate(['/orders']), 1500);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.error || 'Erreur lors de la commande';
      }
    });
  }
}
