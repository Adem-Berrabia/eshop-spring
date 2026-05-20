// src/app/components/login/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <span class="logo">🛍️</span>
          <h2>Connexion</h2>
          <p>Bon retour sur eShop DSI</p>
        </div>
        <form (ngSubmit)="onLogin()">
          <div class="field">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email"
                   placeholder="admin@eshop.tn" required />
          </div>
          <div class="field">
            <label>Mot de passe</label>
            <input type="password" [(ngModel)]="password" name="password"
                   placeholder="••••••••" required />
          </div>
          <div class="error" *ngIf="error">{{ error }}</div>
          <button type="submit" [disabled]="loading">
            {{ loading ? 'Connexion...' : 'Se connecter' }}
          </button>
        </form>
        <div class="hint">
          <strong>Test rapide :</strong><br>
          Admin : admin@eshop.tn / admin123<br>
          User  : user@eshop.tn  / user123
        </div>
        <p class="switch">Pas encore de compte ? <a routerLink="/register">S'inscrire</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page { min-height:100vh; display:flex; align-items:center; justify-content:center;
      background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460); }
    .auth-card { background:#fff; border-radius:16px; padding:40px; width:100%; max-width:420px;
      box-shadow:0 20px 60px #0006; }
    .auth-header { text-align:center; margin-bottom:28px; }
    .logo { font-size:40px; }
    h2 { margin:8px 0 4px; font-size:24px; color:#1a1a2e; }
    p { color:#888; margin:0; font-size:14px; }
    .field { margin-bottom:16px; }
    label { display:block; margin-bottom:6px; font-size:13px; font-weight:600; color:#444; }
    input { width:100%; padding:10px 14px; border:1.5px solid #ddd; border-radius:8px;
      font-size:14px; box-sizing:border-box; transition:border-color .2s; outline:none; }
    input:focus { border-color:#e94560; }
    button { width:100%; padding:12px; background:#e94560; color:#fff; border:none;
      border-radius:8px; font-size:15px; font-weight:600; cursor:pointer;
      margin-top:8px; transition:opacity .2s; }
    button:hover:not(:disabled) { opacity:.9; }
    button:disabled { opacity:.6; cursor:not-allowed; }
    .error { color:#e94560; font-size:13px; margin-bottom:10px; text-align:center;
      background:#ffeef1; padding:8px; border-radius:6px; }
    .hint { background:#f0f4ff; border-radius:8px; padding:12px; font-size:12px;
      color:#555; margin-top:16px; line-height:1.8; }
    .switch { text-align:center; margin-top:16px; font-size:13px; color:#666; }
    .switch a { color:#e94560; font-weight:600; text-decoration:none; }
  `]
})
export class LoginComponent {
  email = ''; password = ''; error = ''; loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.loading = true; this.error = '';
    this.auth.login(this.email, this.password).subscribe({
      next: (res) => {
        this.loading = false;
        this.router.navigate([res.role === 'ADMIN' ? '/admin' : '/products']);
      },
      error: () => {
        this.loading = false;
        this.error = 'Email ou mot de passe incorrect';
      }
    });
  }
}
