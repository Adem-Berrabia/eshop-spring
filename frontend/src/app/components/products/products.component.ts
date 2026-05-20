// src/app/components/products/products.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="page">
      <div class="page-header">
        <h1>🛍️ Catalogue</h1>
        <input class="search" [(ngModel)]="searchTerm" (ngModelChange)="onSearch()"
               placeholder="Rechercher un produit..." />
      </div>

      <div class="product-grid" *ngIf="products.length > 0; else empty">
        <div class="product-card" *ngFor="let p of products">
          <div class="product-img">
            <img [src]="p.imageUrl || 'https://placehold.co/300x200?text=Photo'" [alt]="p.name"
                 onerror="this.src='https://placehold.co/300x200?text=Photo'" />
            <span class="badge-category" *ngIf="p.category">{{ p.category.name }}</span>
          </div>
          <div class="product-body">
            <h3>{{ p.name }}</h3>
            <p class="desc">{{ p.description }}</p>
            <div class="product-footer">
              <span class="price">{{ p.price | number:'1.0-0' }} DT</span>
              <span class="stock" [class.low]="p.quantity < 5">
                {{ p.quantity > 0 ? p.quantity + ' en stock' : '❌ Rupture' }}
              </span>
            </div>
            <button class="btn-add" (click)="addToCart(p)"
                    [disabled]="p.quantity === 0 || !auth.isLoggedIn()">
              {{ !auth.isLoggedIn() ? '🔒 Connectez-vous' : '🛒 Ajouter au panier' }}
            </button>
            <div class="added-msg" *ngIf="addedMap[p.id!]">✅ Ajouté !</div>
          </div>
        </div>
      </div>

      <ng-template #empty>
        <div class="empty">Aucun produit trouvé.</div>
      </ng-template>
    </div>
  `,
  styles: [`
    .page { max-width:1200px; margin:0 auto; padding:32px 24px; }
    .page-header { display:flex; align-items:center; gap:16px; margin-bottom:32px; flex-wrap:wrap; }
    h1 { margin:0; font-size:28px; color:#1a1a2e; flex:1; }
    .search { padding:10px 16px; border:1.5px solid #ddd; border-radius:10px; font-size:14px;
      width:280px; outline:none; transition:border-color .2s; }
    .search:focus { border-color:#e94560; }
    .product-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:24px; }
    .product-card { background:#fff; border-radius:14px; overflow:hidden;
      box-shadow:0 2px 16px #0001; transition:transform .2s,box-shadow .2s; }
    .product-card:hover { transform:translateY(-4px); box-shadow:0 8px 32px #0002; }
    .product-img { position:relative; height:180px; overflow:hidden; background:#f5f5f5; }
    .product-img img { width:100%; height:100%; object-fit:cover; }
    .badge-category { position:absolute; top:10px; left:10px; background:#1a1a2ecc; color:#fff;
      font-size:11px; padding:3px 10px; border-radius:20px; }
    .product-body { padding:16px; }
    h3 { margin:0 0 6px; font-size:16px; color:#1a1a2e; }
    .desc { font-size:13px; color:#888; margin:0 0 12px; line-height:1.5;
      display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
    .product-footer { display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; }
    .price { font-size:20px; font-weight:700; color:#e94560; }
    .stock { font-size:12px; color:#27ae60; }
    .stock.low { color:#e67e22; }
    .btn-add { width:100%; padding:10px; background:#e94560; color:#fff; border:none;
      border-radius:8px; font-size:13px; font-weight:600; cursor:pointer; transition:opacity .2s; }
    .btn-add:hover:not(:disabled) { opacity:.88; }
    .btn-add:disabled { background:#ccc; cursor:not-allowed; }
    .added-msg { text-align:center; color:#27ae60; font-size:12px; margin-top:8px; font-weight:600; }
    .empty { text-align:center; padding:80px; color:#aaa; font-size:18px; }
  `]
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  searchTerm = '';
  addedMap: Record<number, boolean> = {};

  constructor(
    private productService: ProductService,
    public auth: AuthService,
    private cart: CartService
  ) {}

  ngOnInit() { this.load(); }

  load() { this.productService.getAll().subscribe({
    next: (p) => this.products = p,
    error: (err) => console.error('Failed to load products', err)
  }); }

  onSearch() {
    if (this.searchTerm.trim()) {
      this.productService.search(this.searchTerm).subscribe(p => this.products = p);
    } else { this.load(); }
  }

  addToCart(p: Product) {
    this.cart.add(p);
    this.addedMap[p.id!] = true;
    setTimeout(() => this.addedMap[p.id!] = false, 1500);
  }
}
