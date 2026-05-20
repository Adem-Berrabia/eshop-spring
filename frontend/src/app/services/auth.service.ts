// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';
import { AuthResponse } from '../models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:8081/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.api}/login`, { email, password })
      .pipe(tap(res => this.saveSession(res)));
  }

  register(username: string, email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.api}/register`, { username, email, password })
      .pipe(tap(res => this.saveSession(res)));
  }

  private saveSession(res: AuthResponse) {
    localStorage.setItem('token',    res.token);
    localStorage.setItem('role',     res.role);
    localStorage.setItem('userId',   String(res.userId));
    localStorage.setItem('username', res.username);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }

  getToken():    string | null { return localStorage.getItem('token'); }
  getRole():     string | null { return localStorage.getItem('role'); }
  getUserId():   number        { return Number(localStorage.getItem('userId')); }
  getUsername(): string        { return localStorage.getItem('username') || ''; }
  isLoggedIn():  boolean       { return !!this.getToken(); }
  isAdmin():     boolean       { return this.getRole() === 'ADMIN'; }
}
