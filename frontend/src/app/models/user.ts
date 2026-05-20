// src/app/models/user.ts
export interface User {
  id: number;
  displayName: string;
  email: string;
  role: 'ADMIN' | 'USER';
}

export interface AuthResponse {
  token: string;
  role: 'ADMIN' | 'USER';
  userId: number;
  username: string;
}
