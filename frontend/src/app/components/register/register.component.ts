// src/app/components/register/register.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <span class="logo">🛍️</span>
          <h2>Créer un compte</h2>
          <p>Rejoignez eShop DSI</p>
        </div>
        <form (ngSubmit)="onRegister()">
          <div class="field">
            <label>Nom d'utilisateur</label>
            <input type="text" [(ngModel)]="username" name="username" placeholder="Mohammed Ali" required />
          </div>
          <div class="field">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" placeholder="vous@exemple.tn" required />
          </div>
          <div class="field">
            <label>Mot de passe</label>
            <input type="password" [(ngModel)]="password" name="password" placeholder="••••••••" required />
          </div>
          <div class="error" *ngIf="error">{{ error }}</div>
          <div class="success" *ngIf="success">{{ success }}</div>
          <button type="submit" [disabled]="loading">
            {{ loading ? 'Inscription...' : 'S\'inscrire' }}
          </button>
        </form>
        <p class="switch">Déjà un compte ? <a routerLink="/login">Se connecter</a></p>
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
      border-radius:8px; font-size:15px; font-weight:600; cursor:pointer; margin-top:8px; transition:opacity .2s; }
    button:hover:not(:disabled) { opacity:.9; }
    button:disabled { opacity:.6; cursor:not-allowed; }
    .error   { color:#e94560; font-size:13px; margin-bottom:10px; background:#ffeef1; padding:8px; border-radius:6px; text-align:center; }
    .success { color:#27ae60; font-size:13px; margin-bottom:10px; background:#eaffea; padding:8px; border-radius:6px; text-align:center; }
    .switch { text-align:center; margin-top:16px; font-size:13px; color:#666; }
    .switch a { color:#e94560; font-weight:600; text-decoration:none; }
  `]
})
export class RegisterComponent {
  username = ''; email = ''; password = '';
  error = ''; success = ''; loading = false;

  constructor(private auth: AuthService, private router: Router) {}

  onRegister() {
    this.loading = true; this.error = ''; this.success = '';
    this.auth.register(this.username, this.email, this.password).subscribe({
      next: () => { this.loading = false; this.router.navigate(['/products']); },
      error: (err) => {
        this.loading = false;
        this.error = err.error || 'Erreur lors de l\'inscription';
      }
    });
  }
}
