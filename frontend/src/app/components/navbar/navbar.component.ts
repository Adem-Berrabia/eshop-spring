// src/app/components/navbar/navbar.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="brand">
        <span class="logo">🛍️</span>
        <span class="brand-name">eShop DSI</span>
      </div>
      <div class="nav-links">
        <a routerLink="/products" routerLinkActive="active">Produits</a>
        <a routerLink="/cart"     routerLinkActive="active" *ngIf="auth.isLoggedIn()">
          🛒 Panier <span class="badge" *ngIf="cart.count > 0">{{ cart.count }}</span>
        </a>
        <a routerLink="/orders"   routerLinkActive="active" *ngIf="auth.isLoggedIn()">Mes commandes</a>
        <a routerLink="/admin"    routerLinkActive="active" *ngIf="auth.isAdmin()">⚙️ Admin</a>
      </div>
      <div class="nav-user">
        <ng-container *ngIf="auth.isLoggedIn(); else loginLink">
          <span class="username">👤 {{ auth.getUsername() }}</span>
          <button class="btn-logout" (click)="auth.logout()">Déconnexion</button>
        </ng-container>
        <ng-template #loginLink>
          <a routerLink="/login" class="btn-login">Connexion</a>
          <a routerLink="/register" class="btn-register">S'inscrire</a>
        </ng-template>
      </div>
    </nav>
  `,
  styles: [`
    .navbar { display:flex; align-items:center; gap:24px; padding:0 32px; height:60px;
      background:#1a1a2e; color:#fff; position:sticky; top:0; z-index:100; box-shadow:0 2px 12px #0004; }
    .brand { display:flex; align-items:center; gap:8px; margin-right:16px; }
    .brand-name { font-weight:700; font-size:18px; letter-spacing:.5px; }
    .logo { font-size:22px; }
    .nav-links { display:flex; gap:8px; flex:1; }
    .nav-links a { color:#c8c8e0; text-decoration:none; padding:6px 14px; border-radius:6px;
      font-size:14px; transition:all .2s; }
    .nav-links a:hover, .nav-links a.active { background:#16213e; color:#e94560; }
    .badge { background:#e94560; color:#fff; border-radius:10px; padding:1px 6px;
      font-size:11px; margin-left:4px; font-weight:700; }
    .nav-user { display:flex; align-items:center; gap:10px; margin-left:auto; }
    .username { font-size:13px; color:#9090b0; }
    .btn-logout { background:#e94560; color:#fff; border:none; padding:6px 16px;
      border-radius:6px; cursor:pointer; font-size:13px; transition:opacity .2s; }
    .btn-logout:hover { opacity:.85; }
    .btn-login, .btn-register { text-decoration:none; padding:6px 16px; border-radius:6px;
      font-size:13px; transition:all .2s; }
    .btn-login { color:#e94560; border:1px solid #e94560; }
    .btn-register { background:#e94560; color:#fff; }
    .btn-login:hover { background:#e9456022; }
    .btn-register:hover { opacity:.85; }
  `]
})
export class NavbarComponent {
  constructor(public auth: AuthService, public cart: CartService) {}
}
