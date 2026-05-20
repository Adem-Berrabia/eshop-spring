// src/app/components/orders/orders.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Order } from '../../models/order';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page">
      <h1>📦 Mes Commandes</h1>

      <div *ngIf="orders.length > 0; else noOrders">
        <div class="order-card" *ngFor="let order of orders">
          <div class="order-header">
            <div>
              <strong>Commande #{{ order.id }}</strong>
              <span class="date">{{ order.orderDate ? (order.orderDate | date:'dd/MM/yyyy HH:mm') : '-' }}</span>
            </div>
            <span class="status" [class]="statusClass(order.status)">{{ order.status }}</span>
          </div>
          <div class="order-items">
            <div class="order-item" *ngFor="let item of order.items">
              <img [src]="item.product?.imageUrl || 'https://placehold.co/48x48'" [alt]="item.product?.name || 'Produit'"
                   onerror="this.src='https://placehold.co/48x48'" />
              <span class="item-name">{{ item.product?.name || 'Produit supprimé' }}</span>
              <span class="item-qty">× {{ item.quantity }}</span>
              <span class="item-price">{{ item.unitPrice * item.quantity | number:'1.0-0' }} DT</span>
            </div>
          </div>
          <div class="order-footer">
            <span class="address">📍 {{ order.shippingAddress }}</span>
            <span class="total">Total : <strong>{{ order.totalAmount | number:'1.0-0' }} DT</strong></span>
          </div>
        </div>
      </div>

      <ng-template #noOrders>
        <div class="empty">Aucune commande pour l'instant.</div>
      </ng-template>
    </div>
  `,
  styles: [`
    .page { max-width:860px; margin:0 auto; padding:32px 24px; }
    h1 { margin-bottom:28px; color:#1a1a2e; }
    .order-card { background:#fff; border-radius:14px; padding:20px; margin-bottom:16px;
      box-shadow:0 2px 12px #0001; }
    .order-header { display:flex; justify-content:space-between; align-items:center;
      margin-bottom:16px; }
    .order-header strong { font-size:16px; color:#1a1a2e; margin-right:10px; }
    .date { font-size:13px; color:#999; }
    .status { padding:4px 12px; border-radius:20px; font-size:12px; font-weight:600; }
    .status-wait    { background:#fff3cd; color:#856404; }
    .status-ok      { background:#d4edda; color:#155724; }
    .status-shipped { background:#cce5ff; color:#004085; }
    .status-cancel  { background:#f8d7da; color:#721c24; }
    .order-items { border-top:1px solid #f0f0f0; border-bottom:1px solid #f0f0f0;
      padding:12px 0; display:flex; flex-direction:column; gap:10px; margin-bottom:12px; }
    .order-item { display:flex; align-items:center; gap:12px; }
    .order-item img { width:48px; height:48px; border-radius:6px; object-fit:cover; }
    .item-name { flex:1; font-size:14px; color:#333; }
    .item-qty  { color:#888; font-size:13px; }
    .item-price { font-weight:700; color:#e94560; min-width:80px; text-align:right; }
    .order-footer { display:flex; justify-content:space-between; align-items:center; }
    .address { font-size:13px; color:#888; }
    .total { font-size:16px; color:#1a1a2e; }
    .empty { text-align:center; padding:80px; color:#aaa; font-size:18px; }
  `]
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.orderService.getMyOrders().subscribe({
      next: (orders) => {
        console.log('Orders fetched', orders);
        this.orders = orders.reverse();
      },
      error: (err) => console.error('Failed to load orders', err)
    });
  }

  statusClass(status: string): string {
    if (status?.includes('attente'))  return 'status status-wait';
    if (status?.includes('Validée') || status?.includes('livr')) return 'status status-ok';
    if (status?.includes('expéd'))    return 'status status-shipped';
    if (status?.includes('annul'))    return 'status status-cancel';
    return 'status status-wait';
  }
}
