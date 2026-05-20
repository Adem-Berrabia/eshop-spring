// src/app/interceptors/auth.interceptor.ts
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = localStorage.getItem('token');

  // Clean up if token was stored as a string "null" or "undefined"
  if (token === 'null' || token === 'undefined') {
    localStorage.removeItem('token');
  }

  let clone = req;
  const activeToken = localStorage.getItem('token');
  if (activeToken) {
    clone = req.clone({
      setHeaders: { Authorization: `Bearer ${activeToken}` }
    });
  }

  return next(clone).pipe(
    catchError((error: any) => {
      if (error instanceof HttpErrorResponse) {
        if (error.status === 401 || error.status === 403) {
          console.warn('Authentication error or expired session, logging out...', error);
          authService.logout();
        }
      }
      return throwError(() => error);
    })
  );
};

