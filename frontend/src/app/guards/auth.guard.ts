// src/app/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const token = localStorage.getItem('token');
  if (token) return true;
  inject(Router).navigate(['/login']);
  return false;
};

// src/app/guards/admin.guard.ts  ─ paste as separate file
export const adminGuard: CanActivateFn = () => {
  const role = localStorage.getItem('role');
  if (role === 'ADMIN') return true;
  inject(Router).navigate(['/']);
  return false;
};
