// src/app/components/admin/admin.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { Order } from '../../models/order';
import { User } from '../../models/user';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page">
      <h1>⚙️ Dashboard Admin</h1>

      <!-- STATS -->
      <div class="stats-grid" *ngIf="stats">
        <div class="stat-card"><span class="stat-icon">👤</span>
          <div><span class="stat-value">{{ stats.totalUsers }}</span><br><span class="stat-label">Utilisateurs</span></div></div>
        <div class="stat-card"><span class="stat-icon">📦</span>
          <div><span class="stat-value">{{ stats.totalProducts }}</span><br><span class="stat-label">Produits</span></div></div>
        <div class="stat-card"><span class="stat-icon">🧾</span>
          <div><span class="stat-value">{{ stats.totalOrders }}</span><br><span class="stat-label">Commandes</span></div></div>
        <div class="stat-card accent"><span class="stat-icon">💰</span>
          <div><span class="stat-value">{{ stats.totalRevenue | number:'1.0-0' }} DT</span><br><span class="stat-label">Chiffre d'affaires</span></div></div>
      </div>

      <!-- TABS -->
      <div class="tabs">
        <button [class.active]="tab==='products'" (click)="tab='products'">📦 Produits</button>
        <button [class.active]="tab==='orders'"   (click)="tab='orders'">🧾 Commandes</button>
        <button [class.active]="tab==='users'"    (click)="tab='users'">👤 Utilisateurs</button>
      </div>

      <!-- ── PRODUCTS ── -->
      <div *ngIf="tab==='products'">
        <div class="section-header">
          <h2>Produits</h2>
          <button class="btn-primary" (click)="openProductForm()">+ Nouveau produit</button>
        </div>

        <!-- Product Form -->
        <div class="form-card" *ngIf="showProductForm">
          <h3>{{ editingProduct?.id ? 'Modifier' : 'Ajouter' }} un produit</h3>
          <div class="form-row">
            <div class="field"><label>Nom</label>
              <input [(ngModel)]="pForm.name" placeholder="Nom du produit" /></div>
            <div class="field"><label>Prix (DT)</label>
              <input type="number" [(ngModel)]="pForm.price" placeholder="0.00" /></div>
          </div>
          <div class="form-row">
            <div class="field"><label>Quantité</label>
              <input type="number" [(ngModel)]="pForm.quantity" placeholder="0" /></div>
            <div class="field"><label>Image URL</label>
              <input [(ngModel)]="pForm.imageUrl" placeholder="https://..." /></div>
          </div>
          <div class="field"><label>Description</label>
            <input [(ngModel)]="pForm.description" placeholder="Description..." /></div>
          <div class="form-actions">
            <button class="btn-primary" (click)="saveProduct()">💾 Sauvegarder</button>
            <button class="btn-secondary" (click)="showProductForm=false">Annuler</button>
          </div>
        </div>

        <!-- Products Table -->
        <table class="table">
          <thead><tr><th>ID</th><th>Image</th><th>Nom</th><th>Prix</th><th>Stock</th><th>Actions</th></tr></thead>
          <tbody>
            <tr *ngFor="let p of products">
              <td>{{ p.id }}</td>
              <td><img [src]="p.imageUrl" [alt]="p.name" style="width:48px;height:48px;object-fit:cover;border-radius:6px"
                       onerror="this.src='https://placehold.co/48x48'" /></td>
              <td><strong>{{ p.name }}</strong><br><small>{{ p.description }}</small></td>
              <td><strong class="price">{{ p.price | number:'1.0-0' }} DT</strong></td>
              <td><span [style.color]="p.quantity < 5 ? '#e67e22' : '#27ae60'">{{ p.quantity }}</span></td>
              <td>
                <button class="btn-edit" (click)="editProduct(p)">✏️</button>
                <button class="btn-del"  (click)="deleteProduct(p.id!)">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- ── ORDERS ── -->
      <div *ngIf="tab==='orders'">
        <h2>Commandes</h2>
        <table class="table">
          <thead><tr><th>ID</th><th>Client</th><th>Total</th><th>Date</th><th>Statut</th><th>Action</th></tr></thead>
          <tbody>
            <tr *ngFor="let o of orders">
              <td>#{{ o.id }}</td>
              <td>{{ o.user?.displayName }}<br><small>{{ o.user?.email }}</small></td>
              <td><strong class="price">{{ o.totalAmount | number:'1.0-0' }} DT</strong></td>
              <td>{{ o.orderDate | date:'dd/MM/yy HH:mm' }}</td>
              <td>
                <select [value]="o.status" (change)="changeStatus(o.id, $any($event.target).value)">
                  <option>En attente</option>
                  <option>Validée</option>
                  <option>Expédiée</option>
                  <option>Livrée</option>
                  <option>Annulée</option>
                </select>
              </td>
              <td><small>{{ o.items?.length || 0 }} article(s)</small></td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- ── USERS ── -->
      <div *ngIf="tab==='users'">
        <h2>Utilisateurs</h2>
        <table class="table">
          <thead><tr><th>ID</th><th>Nom</th><th>Email</th><th>Rôle</th><th>Action</th></tr></thead>
          <tbody>
            <tr *ngFor="let u of users">
              <td>{{ u.id }}</td>
              <td>{{ u.displayName }}</td>
              <td>{{ u.email }}</td>
              <td><span class="role-badge" [class.admin]="u.role==='ADMIN'">{{ u.role }}</span></td>
              <td>
                <button class="btn-del" (click)="deleteUser(u.id)" *ngIf="u.role !== 'ADMIN'">🗑️</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page { max-width:1100px; margin:0 auto; padding:32px 24px; }
    h1 { margin-bottom:28px; color:#1a1a2e; }
    h2 { color:#1a1a2e; margin:0; }
    .stats-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr));
      gap:16px; margin-bottom:32px; }
    .stat-card { background:#fff; border-radius:14px; padding:20px; display:flex;
      align-items:center; gap:16px; box-shadow:0 2px 12px #0001; }
    .stat-card.accent { background:linear-gradient(135deg,#e94560,#c23152); color:#fff; }
    .stat-icon { font-size:32px; }
    .stat-value { font-size:26px; font-weight:800; color:#1a1a2e; }
    .stat-card.accent .stat-value { color:#fff; }
    .stat-label { font-size:13px; color:#999; }
    .stat-card.accent .stat-label { color:#ffd; }
    .tabs { display:flex; gap:8px; margin-bottom:24px; border-bottom:2px solid #f0f0f0; }
    .tabs button { padding:10px 24px; background:none; border:none; cursor:pointer;
      font-size:14px; font-weight:600; color:#888; border-bottom:2px solid transparent;
      margin-bottom:-2px; transition:all .2s; }
    .tabs button.active { color:#e94560; border-bottom-color:#e94560; }
    .section-header { display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; }
    .form-card { background:#f8f9ff; border-radius:12px; padding:20px;
      margin-bottom:20px; border:1px solid #e8ecff; }
    .form-card h3 { margin:0 0 16px; color:#1a1a2e; }
    .form-row { display:flex; gap:16px; }
    .field { flex:1; margin-bottom:12px; }
    .field label { display:block; margin-bottom:5px; font-size:12px; font-weight:600; color:#555; }
    .field input { width:100%; padding:9px 12px; border:1.5px solid #ddd; border-radius:8px;
      font-size:13px; box-sizing:border-box; outline:none; }
    .field input:focus { border-color:#e94560; }
    .form-actions { display:flex; gap:10px; margin-top:8px; }
    .table { width:100%; border-collapse:collapse; background:#fff; border-radius:12px;
      overflow:hidden; box-shadow:0 2px 12px #0001; }
    .table th { background:#f8f9ff; padding:12px 14px; text-align:left; font-size:12px;
      color:#888; font-weight:600; text-transform:uppercase; letter-spacing:.5px; }
    .table td { padding:12px 14px; border-top:1px solid #f5f5f5; font-size:13px; color:#444; vertical-align:middle; }
    .table tr:hover td { background:#fafafa; }
    .price { color:#e94560; font-weight:700; }
    .btn-primary   { padding:8px 18px; background:#e94560; color:#fff; border:none;
      border-radius:8px; cursor:pointer; font-size:13px; font-weight:600; transition:opacity .2s; }
    .btn-primary:hover { opacity:.88; }
    .btn-secondary { padding:8px 18px; background:#eee; color:#444; border:none;
      border-radius:8px; cursor:pointer; font-size:13px; font-weight:600; }
    .btn-edit { padding:5px 10px; background:#eef3ff; color:#3c5abf; border:none;
      border-radius:6px; cursor:pointer; margin-right:6px; font-size:14px; }
    .btn-del  { padding:5px 10px; background:#fff0f0; color:#c0392b; border:none;
      border-radius:6px; cursor:pointer; font-size:14px; }
    select { padding:6px 10px; border:1.5px solid #ddd; border-radius:6px; font-size:12px;
      background:#fff; cursor:pointer; outline:none; }
    .role-badge { padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700;
      background:#e8f5e9; color:#2e7d32; }
    .role-badge.admin { background:#fce4ec; color:#c62828; }
  `]
})
export class AdminComponent implements OnInit {
  tab = 'products';
  stats: any = null;
  products: Product[] = [];
  orders: Order[] = [];
  users: User[] = [];

  showProductForm = false;
  editingProduct: Product | null = null;
  pForm: Partial<Product> = {};

  constructor(
    private adminService: AdminService,
    private productService: ProductService
  ) {}

  ngOnInit() {
    this.loadStats();
    this.loadProducts();
    this.loadOrders();
    this.loadUsers();
  }

  loadStats()    { this.adminService.getStats().subscribe(s => this.stats = s); }
  loadProducts() { this.productService.getAll().subscribe(p => this.products = p); }
  loadOrders()   { this.adminService.getAllOrders().subscribe(o => this.orders = o.reverse()); }
  loadUsers()    { this.adminService.getAllUsers().subscribe(u => this.users = u); }

  openProductForm() {
    this.editingProduct = null;
    this.pForm = { name:'', description:'', price:0, quantity:0, imageUrl:'' };
    this.showProductForm = true;
  }

  editProduct(p: Product) {
    this.editingProduct = p;
    this.pForm = { ...p };
    this.showProductForm = true;
  }

  saveProduct() {
    const product = this.pForm as Product;
    if (this.editingProduct?.id) {
      this.productService.update(this.editingProduct.id, product).subscribe(() => {
        this.loadProducts(); this.loadStats(); this.showProductForm = false;
      });
    } else {
      this.productService.create(product).subscribe(() => {
        this.loadProducts(); this.loadStats(); this.showProductForm = false;
      });
    }
  }

  deleteProduct(id: number) {
    if (confirm('Supprimer ce produit ?')) {
      this.productService.delete(id).subscribe(() => { this.loadProducts(); this.loadStats(); });
    }
  }

  changeStatus(orderId: number, status: string) {
    this.adminService.updateOrderStatus(orderId, status).subscribe();
  }

  deleteUser(id: number) {
    if (confirm('Supprimer cet utilisateur ?')) {
      this.adminService.deleteUser(id).subscribe(() => { this.loadUsers(); this.loadStats(); });
    }
  }
}
